import { ipns } from '@helia/ipns'
import { expect } from 'aegir/chai'
import { createHeliaNode, createUnstartedHeliaNode } from './fixtures/create-helia.ts'
import type { Libp2pTestServices } from './fixtures/create-helia.ts'
import type { IPNS } from '@helia/ipns'
import type { HeliaWithLibp2p } from '@helia/libp2p'

function isRepublishing (name: IPNS): boolean {
  return (name as unknown as { republisher: { started: boolean } }).republisher.started
}

describe('@helia/ipns - lifecycle', () => {
  let helia: HeliaWithLibp2p<Libp2pTestServices> | undefined

  afterEach(async () => {
    await helia?.stop()
  })

  it('can be created before helia starts', async () => {
    helia = createUnstartedHeliaNode()

    const name = ipns(helia)
    expect(isRepublishing(name)).to.be.false()

    await helia.start()

    expect(isRepublishing(name)).to.be.true()
    expect(helia.libp2p.services.dht.validators).to.have.property('ipns')
    expect(helia.libp2p.services.dht.selectors).to.have.property('ipns')
  })

  it('can be created after helia starts', async () => {
    helia = await createHeliaNode()

    const name = ipns(helia)

    expect(isRepublishing(name)).to.be.true()
    expect(helia.libp2p.services.dht.validators).to.have.property('ipns')
    expect(helia.libp2p.services.dht.selectors).to.have.property('ipns')
  })

  it('stops and restarts republishing with helia', async () => {
    helia = await createHeliaNode()

    const name = ipns(helia)
    expect(isRepublishing(name)).to.be.true()

    await helia.stop()
    expect(isRepublishing(name)).to.be.false()

    await helia.start()
    expect(isRepublishing(name)).to.be.true()
  })
})
