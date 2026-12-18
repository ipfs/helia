import * as dagCbor from '@ipld/dag-cbor'
import * as dagJson from '@ipld/dag-json'
import * as dagPb from '@ipld/dag-pb'
import { expect } from 'aegir/chai'
import drain from 'it-drain'
import * as raw from 'multiformats/codecs/raw'
import { createAndPutBlock } from './fixtures/create-block.ts'
import { createHelia } from './fixtures/create-helia.ts'
import type { GcEvents, Helia } from '@helia/interface'
import type { CID } from 'multiformats/cid'

describe('gc', () => {
  let helia: Helia

  beforeEach(async () => {
    helia = await createHelia({
      codecs: [
        dagCbor,
        dagJson
      ]
    })
  })

  afterEach(async () => {
    if (helia != null) {
      await helia.stop()
    }
  })

  it('does not garbage collect a block of a DAG that was unpinned and pinned again, after another DAG sharing the block is unpinned', async () => {
    const shared = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const createRoot = async (name: string): Promise<CID> => createAndPutBlock(dagPb.code, dagPb.encode({
      Data: new TextEncoder().encode(name),
      Links: [{
        Hash: shared,
        Name: 'shared'
      }]
    }), helia.blockstore)
    const root1 = await createRoot('root1')
    const root2 = await createRoot('root2')

    await drain(helia.pins.add(root1))
    await drain(helia.pins.add(root2))
    await drain(helia.pins.rm(root1))
    await drain(helia.pins.add(root1))
    await drain(helia.pins.rm(root2))

    await expect(helia.pins.isPinned(shared)).to.eventually.be.true('shared block is not pinned, but root1 links to it')

    await helia.gc()

    await expect(helia.blockstore.has(root1)).to.eventually.be.true()
    await expect(helia.blockstore.has(shared)).to.eventually.be.true()

    // and nothing is left behind once no pin needs it
    await drain(helia.pins.rm(root1))
    await helia.gc()

    await expect(helia.blockstore.has(shared)).to.eventually.be.false()
  })

  it('pins a dag-pb node and does not garbage collect it or its children', async () => {
    const child1 = await createAndPutBlock(dagPb.code, dagPb.encode({
      Data: Uint8Array.from([0, 1, 2, 3]),
      Links: []
    }), helia.blockstore)

    const child2 = await createAndPutBlock(dagPb.code, dagPb.encode({
      Data: Uint8Array.from([4, 5, 6, 7]),
      Links: []
    }), helia.blockstore)

    const root = await createAndPutBlock(dagPb.code, dagPb.encode({
      Links: [{
        Hash: child1,
        Name: 'child1'
      }, {
        Hash: child2,
        Name: 'child2'
      }]
    }), helia.blockstore)

    await drain(helia.pins.add(root))

    // this block will be garbage collected
    const doomed = await createAndPutBlock(dagPb.code, dagPb.encode({
      Data: Uint8Array.from([8, 9, 0, 1]),
      Links: []
    }), helia.blockstore)

    await expect(helia.blockstore.has(child1)).to.eventually.be.true()
    await expect(helia.blockstore.has(child2)).to.eventually.be.true()
    await expect(helia.blockstore.has(root)).to.eventually.be.true()
    await expect(helia.blockstore.has(doomed)).to.eventually.be.true()

    await helia.gc()

    await expect(helia.blockstore.has(child1)).to.eventually.be.true()
    await expect(helia.blockstore.has(child2)).to.eventually.be.true()
    await expect(helia.blockstore.has(root)).to.eventually.be.true()
    await expect(helia.blockstore.has(doomed)).to.eventually.be.false()
  })

  it('pins a dag-cbor node and does not garbage collect it or its children', async () => {
    const child1 = await createAndPutBlock(dagCbor.code, dagCbor.encode({
      foo: 'bar'
    }), helia.blockstore)
    const child2 = await createAndPutBlock(dagCbor.code, dagCbor.encode({
      baz: 'qux'
    }), helia.blockstore)

    const root = await createAndPutBlock(dagCbor.code, dagCbor.encode({
      children: [
        child1,
        child2
      ]
    }), helia.blockstore)

    await drain(helia.pins.add(root))

    // this block will be garbage collected
    const doomed = await createAndPutBlock(dagCbor.code, dagJson.encode({
      quux: 'garply'
    }), helia.blockstore)

    await expect(helia.blockstore.has(child1)).to.eventually.be.true()
    await expect(helia.blockstore.has(child2)).to.eventually.be.true()
    await expect(helia.blockstore.has(root)).to.eventually.be.true()
    await expect(helia.blockstore.has(doomed)).to.eventually.be.true()

    await helia.gc()

    await expect(helia.blockstore.has(child1)).to.eventually.be.true()
    await expect(helia.blockstore.has(child2)).to.eventually.be.true()
    await expect(helia.blockstore.has(root)).to.eventually.be.true()
    await expect(helia.blockstore.has(doomed)).to.eventually.be.false()
  })

  it('pins a dag-json node and does not garbage collect it or its children', async () => {
    const child1 = await createAndPutBlock(dagJson.code, dagJson.encode({
      foo: 'bar'
    }), helia.blockstore)
    const child2 = await createAndPutBlock(dagJson.code, dagJson.encode({
      baz: 'qux'
    }), helia.blockstore)

    const root = await createAndPutBlock(dagJson.code, dagJson.encode({
      children: [
        child1,
        child2
      ]
    }), helia.blockstore)

    await drain(helia.pins.add(root))

    // this block will be garbage collected
    const doomed = await createAndPutBlock(dagJson.code, dagJson.encode({
      quux: 'garply'
    }), helia.blockstore)

    await expect(helia.blockstore.has(child1)).to.eventually.be.true()
    await expect(helia.blockstore.has(child2)).to.eventually.be.true()
    await expect(helia.blockstore.has(root)).to.eventually.be.true()
    await expect(helia.blockstore.has(doomed)).to.eventually.be.true()

    await helia.gc()

    await expect(helia.blockstore.has(child1)).to.eventually.be.true()
    await expect(helia.blockstore.has(child2)).to.eventually.be.true()
    await expect(helia.blockstore.has(root)).to.eventually.be.true()
    await expect(helia.blockstore.has(doomed)).to.eventually.be.false()
  })

  it('pins a raw node and does not garbage collect it', async () => {
    const cid = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)

    await drain(helia.pins.add(cid))

    // this block will be garbage collected
    const doomed = await createAndPutBlock(raw.code, Uint8Array.from([4, 5, 6, 7]), helia.blockstore)

    await expect(helia.blockstore.has(cid)).to.eventually.be.true()
    await expect(helia.blockstore.has(doomed)).to.eventually.be.true()

    await helia.gc()

    await expect(helia.blockstore.has(cid)).to.eventually.be.true()
    await expect(helia.blockstore.has(doomed)).to.eventually.be.false()
  })

  it('can garbage collect around a CID that causes an error', async () => {
    const cid = await createAndPutBlock(0x10, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)

    await expect(helia.blockstore.has(cid)).to.eventually.be.true('did not have cid')

    const events: GcEvents[] = []

    // make the datastore break in some way
    helia.datastore.has = async () => {
      throw new Error('Urk!')
    }

    await helia.gc({
      onProgress: (evt) => {
        events.push(evt)
      }
    })

    await expect(helia.blockstore.has(cid)).to.eventually.be.true('did not keep cid')

    const errorEvents = events.filter(e => e.type === 'helia:gc:error')
    expect(errorEvents).to.have.lengthOf(1)
    expect(errorEvents[0].detail.toString()).to.include('Urk!')
  })
})
