import { keychain } from '@ipshipyard/keychain'
import { NotStartedError, TypedEventEmitter } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core'
import delay from 'delay'
import { stubInterface } from 'sinon-ts'
import { IPNS } from '../src/ipns.ts'
import { getCrypto } from './fixtures/get-crypto.ts'
import type { IPNSComponents } from '../src/index.ts'
import type { HeliaEvents, Routing } from '@helia/interface'

interface FakeDHT {
  validators: Record<string, unknown>
  selectors: Record<string, unknown>
}

interface FakeHelia {
  components: IPNSComponents
  dht: FakeDHT
  start(): void
  stop(): void
}

/**
 * Mimics a Helia node built with `@helia/libp2p`: the `libp2p` property is an
 * enumerable getter that throws until the node has started, and `status` is
 * set before the `start`/`stop` events are dispatched
 */
function createFakeHelia (): FakeHelia {
  const datastore = new MemoryDatastore()
  const events = new TypedEventEmitter<HeliaEvents>()
  const dht: FakeDHT = { validators: {}, selectors: {} }
  let libp2p: { services: { dht: FakeDHT } } | undefined

  const components: IPNSComponents = {
    datastore,
    routing: stubInterface<Routing>(),
    logger: defaultLogger(),
    keychain: keychain()({ datastore, getCrypto }),
    events,
    status: 'stopped'
  }

  Object.defineProperty(components, 'libp2p', {
    enumerable: true,
    get () {
      if (libp2p == null) {
        throw new NotStartedError()
      }

      return libp2p
    }
  })

  return {
    components,
    dht,
    start () {
      libp2p ??= { services: { dht } }
      components.status = 'started'
      events.dispatchEvent(new CustomEvent('start'))
    },
    stop () {
      components.status = 'stopped'
      events.dispatchEvent(new CustomEvent('stop'))
    }
  }
}

function isRepublishing (name: IPNS): boolean {
  return name['republisher']['started']
}

describe('lifecycle', () => {
  let name: IPNS | undefined

  afterEach(() => {
    name?.stop()
    name = undefined
  })

  it('can be created before helia starts', () => {
    const helia = createFakeHelia()

    name = new IPNS(helia.components)

    expect(isRepublishing(name)).to.be.false()
    expect(helia.dht.validators).to.not.have.property('ipns')
    expect(helia.dht.selectors).to.not.have.property('ipns')

    helia.start()

    expect(isRepublishing(name)).to.be.true()
    expect(helia.dht.validators).to.have.property('ipns').that.is.a('function')
    expect(helia.dht.selectors).to.have.property('ipns').that.is.a('function')
  })

  it('starts republishing when created after helia starts', () => {
    const helia = createFakeHelia()
    helia.start()

    name = new IPNS(helia.components)

    expect(isRepublishing(name)).to.be.true()
    expect(helia.dht.validators).to.have.property('ipns').that.is.a('function')
    expect(helia.dht.selectors).to.have.property('ipns').that.is.a('function')
  })

  it('waits for the start event when created while helia is starting', () => {
    const helia = createFakeHelia()
    helia.components.status = 'starting'

    name = new IPNS(helia.components)

    expect(isRepublishing(name)).to.be.false()
    expect(helia.dht.validators).to.not.have.property('ipns')

    helia.start()

    expect(isRepublishing(name)).to.be.true()
    expect(helia.dht.validators).to.have.property('ipns').that.is.a('function')
  })

  it('stops and restarts republishing with helia', async () => {
    const helia = createFakeHelia()
    helia.start()

    name = new IPNS(helia.components)
    expect(isRepublishing(name)).to.be.true()

    // Helia's start and stop are async and never happen in the same tick.
    // Doing so here would let repeatingTask queue two immediate runs and leak
    // a timer
    await delay(0)
    helia.stop()
    expect(isRepublishing(name)).to.be.false()

    await delay(0)
    helia.start()
    expect(isRepublishing(name)).to.be.true()
  })

  it('keeps its DHT selector and validator when helia restarts', async () => {
    const helia = createFakeHelia()
    helia.start()

    name = new IPNS(helia.components)

    const { ipns: validator } = helia.dht.validators
    const { ipns: selector } = helia.dht.selectors

    await delay(0)
    helia.stop()
    await delay(0)
    helia.start()

    expect(helia.dht.validators.ipns).to.equal(validator)
    expect(helia.dht.selectors.ipns).to.equal(selector)
  })

  it('does not replace an IPNS selector or validator from the kad-dht config', async () => {
    const helia = createFakeHelia()
    const validator = async (): Promise<void> => {}
    const selector = (): number => 0
    helia.dht.validators.ipns = validator
    helia.dht.selectors.ipns = selector
    helia.start()

    name = new IPNS(helia.components)

    expect(helia.dht.validators.ipns).to.equal(validator)
    expect(helia.dht.selectors.ipns).to.equal(selector)

    await delay(0)
    helia.stop()
    await delay(0)
    helia.start()

    expect(helia.dht.validators.ipns).to.equal(validator)
    expect(helia.dht.selectors.ipns).to.equal(selector)
  })

  it('configures the DHT when started manually before helia starts', () => {
    const helia = createFakeHelia()

    name = new IPNS(helia.components)
    name.start()

    expect(isRepublishing(name)).to.be.true()
    expect(helia.dht.validators).to.not.have.property('ipns')

    helia.start()

    expect(isRepublishing(name)).to.be.true()
    expect(helia.dht.validators).to.have.property('ipns').that.is.a('function')
    expect(helia.dht.selectors).to.have.property('ipns').that.is.a('function')
  })

  it('configures the DHT immediately when components have no status', () => {
    const helia = createFakeHelia()
    helia.start()

    // no `status`: still type checks as IPNSComponents
    const components: IPNSComponents & { libp2p: unknown } = {
      datastore: helia.components.datastore,
      routing: helia.components.routing,
      logger: helia.components.logger,
      keychain: helia.components.keychain,
      events: helia.components.events,
      libp2p: { services: { dht: helia.dht } }
    }

    name = new IPNS(components)

    expect(helia.dht.validators).to.have.property('ipns').that.is.a('function')
    expect(helia.dht.selectors).to.have.property('ipns').that.is.a('function')
    expect(isRepublishing(name)).to.be.false()
  })
})
