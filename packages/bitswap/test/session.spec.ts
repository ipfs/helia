import { DEFAULT_SESSION_MAX_PROVIDERS } from '@helia/interface'
import { generateKeyPair } from '@libp2p/crypto/keys'
import { UnsupportedProtocolError } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { PeerMap } from '@libp2p/peer-collections'
import { peerIdFromCID, peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import delay from 'delay'
import { CID } from 'multiformats/cid'
import pWaitFor from 'p-wait-for'
import { stubInterface } from 'sinon-ts'
import { createBitswapSession } from '../src/session.ts'
import type { Network } from '../src/network.ts'
import type { WantList } from '../src/want-list.ts'
import type { ComponentLogger, Libp2p } from '@libp2p/interface'
import type { StubbedInstance } from 'sinon-ts'

interface StubbedBitswapSessionComponents {
  network: StubbedInstance<Network>
  wantList: StubbedInstance<WantList>
  logger: ComponentLogger
  libp2p: StubbedInstance<Libp2p>
}

describe('session', () => {
  let components: StubbedBitswapSessionComponents
  let cid: CID
  let block: Uint8Array

  beforeEach(() => {
    cid = CID.parse('QmaQwYWpchozXhFv8nvxprECWBSCEppN9dfd2VQiJfRo3F')
    block = new Uint8Array([0, 1, 2, 3, 4])

    components = {
      network: stubInterface<Network>(),
      wantList: stubInterface<WantList>({
        peers: new PeerMap()
      }),
      logger: defaultLogger(),
      libp2p: stubInterface<Libp2p>()
    }
  })

  it('should create a session', async () => {
    const session = createBitswapSession(components, {})

    // providers found via routing
    const providers = await Promise.all(
      new Array(10).fill(0).map(async (_, i) => {
        return {
          id: peerIdFromPrivateKey(await generateKeyPair('Ed25519')).toCID(),
          multiaddrs: [
            multiaddr(`/ip4/4${i}.4${i}.4${i}.4${i}/tcp/${1234 + i}`)
          ],
          router: 'test-routing',
          fallback: false
        }
      })
    )

    components.network.findProviders.withArgs(cid).returns((async function * () {
      for (const prov of providers) {
        yield prov
        await delay(100)
      }
    })())

    // stub first three provider responses, all but #3 have the block, second
    // provider sends the block in the response
    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[0].id)).resolves({
      sender: peerIdFromCID(providers[0].id),
      has: true,
      cid,
      block
    })
    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[1].id)).resolves({
      sender: peerIdFromCID(providers[1].id),
      has: true,
      cid,
      block
    })
    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[2].id)).resolves({
      sender: peerIdFromCID(providers[2].id),
      has: true,
      cid,
      block
    })
    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[3].id)).resolves({
      sender: peerIdFromCID(providers[3].id),
      has: false,
      cid
    })
    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[4].id)).resolves({
      sender: peerIdFromCID(providers[4].id),
      has: true,
      cid,
      block
    })
    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[5].id)).resolves({
      sender: peerIdFromCID(providers[5].id),
      has: true,
      cid,
      block
    })

    await expect(session.retrieve?.(cid)).to.eventually.deep.equal(block)

    expect(session.providers.length).to.be.lessThan(DEFAULT_SESSION_MAX_PROVIDERS)
    expect([...session.providers].map(p => p.peerId.toString())).to.include(providers[0].id.toString())

    // the query continues after the session is ready
    await pWaitFor(() => {
      return session.providers.length === DEFAULT_SESSION_MAX_PROVIDERS
    })

    // should have stopped at DEFAULT_SESSION_MAX_PROVIDERS
    expect(session.providers.length).to.equal(DEFAULT_SESSION_MAX_PROVIDERS)
  })

  it('should find initial providers for the session root', async () => {
    const root = CID.parse('bafybeifaymukvfkyw6xgh4th7tsctiifr4ea2btoznf46y6b2fnvikdczi')
    const session = createBitswapSession(components, { root })
    const provider = {
      id: peerIdFromPrivateKey(await generateKeyPair('Ed25519')).toCID(),
      multiaddrs: [
        multiaddr('/ip4/41.41.41.41/tcp/1234')
      ],
      router: 'test-routing',
      fallback: false
    }

    // simulate a session whose root block is already local: only the root has
    // providers and the first retrieval is a different CID
    components.network.findProviders.callsFake(async function * (key) {
      if (key.equals(root)) {
        yield provider
      }
    })
    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(provider.id)).resolves({
      sender: peerIdFromCID(provider.id),
      has: true,
      cid,
      block
    })

    await expect(session.retrieve(cid)).to.eventually.deep.equal(block)
    expect(components.network.findProviders.getCall(0).args[0].equals(root)).to.be.true()
  })

  it('should error when creating a session when no peers or providers have the block', async () => {
    const session = createBitswapSession(components, {})

    // no providers found via routing
    components.network.findProviders.withArgs(cid).returns((async function * () {
      yield * []
    })())

    await expect(session.retrieve(cid)).to.eventually.be.rejected
      .with.property('name', 'InsufficientProvidersError')
  })

  it('should error when creating a session when no providers have the block', async () => {
    // providers found via routing
    const providers = [{
      id: peerIdFromPrivateKey(await generateKeyPair('Ed25519')).toCID(),
      multiaddrs: [
        multiaddr('/ip4/41.41.41.41/tcp/1234')
      ],
      router: 'test-routing',
      fallback: false
    }]

    components.network.findProviders.withArgs(cid).returns((async function * () {
      yield * providers
    })())

    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[0].id)).resolves({
      sender: peerIdFromCID(providers[0].id),
      has: false,
      cid
    })

    const session = createBitswapSession(components, {})

    await expect(session.retrieve(cid)).to.eventually.be.rejected
      .with.property('name', 'InsufficientProvidersError')
  })

  it('should exclude non-bitswap providers from the session', async () => {
    // providers found via routing
    const providers = [{
      id: peerIdFromPrivateKey(await generateKeyPair('Ed25519')).toCID(),
      multiaddrs: [
        multiaddr('/ip4/41.41.41.41/tcp/1234')
      ],
      router: 'test-routing',
      fallback: false
    }, {
      id: peerIdFromPrivateKey(await generateKeyPair('Ed25519')).toCID(),
      multiaddrs: [
        multiaddr('/ip4/41.41.41.41/tcp/1235')
      ],
      router: 'test-routing',
      fallback: false
    }]

    components.network.findProviders.withArgs(cid).returns((async function * () {
      yield * providers
    })())

    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[0].id)).rejects(new UnsupportedProtocolError('Protocol negotiation failed'))
    components.wantList.wantSessionBlock.withArgs(cid, peerIdFromCID(providers[1].id)).resolves({
      sender: peerIdFromCID(providers[1].id),
      has: true,
      cid,
      block
    })

    const session = createBitswapSession(components, {})

    await expect(session.retrieve(cid)).to.eventually.deep.equal(block)
    await expect(session.retrieve(cid)).to.eventually.deep.equal(block)

    // called twice during first query, once during second query
    expect(components.wantList.wantSessionBlock.callCount).to.equal(3)
  })
})
