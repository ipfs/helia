import { breadthFirstWalker } from '@helia/utils'
import * as dagCbor from '@ipld/dag-cbor'
import * as dagJson from '@ipld/dag-json'
import * as dagPb from '@ipld/dag-pb'
import { expect } from 'aegir/chai'
import * as cborg from 'cborg'
import delay from 'delay'
import { Key } from 'interface-datastore'
import all from 'it-all'
import drain from 'it-drain'
import { base36 } from 'multiformats/bases/base36'
import { CID } from 'multiformats/cid'
import * as json from 'multiformats/codecs/json'
import * as raw from 'multiformats/codecs/raw'
import { createAndPutBlock } from './fixtures/create-block.ts'
import { createHelia } from './fixtures/create-helia.ts'
import type { Helia } from '@helia/interface'
import type { Datastore } from 'interface-datastore'
import type { ProgressEvent } from 'progress-events'

/**
 * Delays returning the first read of each key, after the read has happened, so
 * a concurrent operation reads the same record before the first one has
 * written it back
 */
function delayFirstReads (datastore: Datastore): void {
  const get = datastore.get.bind(datastore)
  const read = new Set<string>()

  datastore.get = async (key, options) => {
    const result = (async () => get(key, options))()

    if (!read.has(key.toString())) {
      read.add(key.toString())
      result.catch(() => {})
      await delay(10)
    }

    return result
  }
}

describe('pins', () => {
  let helia: Helia

  beforeEach(async () => {
    helia = await createHelia({
      codecs: [
        dagCbor,
        dagJson,
        json
      ]
    })
  })

  afterEach(async () => {
    if (helia != null) {
      await helia.stop()
    }
  })

  it('pins a block', async () => {
    const cidV1 = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const cidV0 = CID.createV0(cidV1.multihash)

    await drain(helia.pins.add(cidV1))

    await expect(helia.pins.isPinned(cidV1)).to.eventually.be.true('did not pin v1 CID')
    await expect(helia.pins.isPinned(cidV0)).to.eventually.be.true('did not pin v0 CID')
  })

  it('gets a pin', async () => {
    const cid = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)

    await drain(helia.pins.add(cid))

    const pin = await helia.pins.get(cid)

    expect(pin).to.have.property('depth', Infinity)
    expect(pin).to.have.deep.property('metadata', {})
  })

  it('updates metadata for a pin', async () => {
    const cid = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)

    await drain(helia.pins.add(cid))

    const pin = await helia.pins.get(cid)

    expect(pin).to.have.deep.property('metadata', {})

    const newMetadata = {
      foo: 'bar',
      baz: true,
      qux: 5
    }

    await helia.pins.setMetadata(cid, newMetadata)

    const updatedPin = await helia.pins.get(cid)

    expect(updatedPin).to.have.deep.property('metadata', newMetadata)
  })

  it('pins a block with progress events', async () => {
    const cidV1 = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)

    const events: ProgressEvent[] = []

    await drain(helia.pins.add(cidV1, {
      onProgress: (evt) => {
        events.push(evt)
      }
    }))

    expect(events.map(e => e.type)).to.include.members([
      'blocks:get:blockstore:get',
      'helia:pin:add'
    ])
  })

  it('unpins a block', async () => {
    const cidV1 = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const cidV0 = CID.createV0(cidV1.multihash)

    await drain(helia.pins.add(cidV1))

    await expect(helia.pins.isPinned(cidV1)).to.eventually.be.true('did not pin v1 CID')
    await expect(helia.pins.isPinned(cidV0)).to.eventually.be.true('did not pin v0 CID')

    await drain(helia.pins.rm(cidV1))

    await expect(helia.pins.isPinned(cidV1)).to.eventually.be.false('did not unpin v1 CID')
    await expect(helia.pins.isPinned(cidV0)).to.eventually.be.false('did not unpin v0 CID')
  })

  it('does not delete a pinned block', async () => {
    const cid = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)

    await drain(helia.pins.add(cid))

    await expect(helia.blockstore.delete(cid)).to.eventually.be.rejected
      .with.property('name', 'BlockPinnedError')
  })

  it('lists pins created with default args', async () => {
    const cidV1 = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)

    await drain(helia.pins.add(cidV1))

    const pins = await all(helia.pins.ls())

    expect(pins).to.have.lengthOf(1)
    expect(pins).to.have.nested.property('[0].cid').that.eql(cidV1)
    expect(pins).to.have.nested.property('[0].depth', Infinity)
    expect(pins).to.have.nested.property('[0].metadata').that.eql({})
  })

  it('lists pins with depth', async () => {
    const cidV1 = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)

    await drain(helia.pins.add(cidV1, {
      depth: 5
    }))

    const pins = await all(helia.pins.ls())

    expect(pins).to.have.lengthOf(1)
    expect(pins).to.have.nested.property('[0].cid').that.eql(cidV1)
    expect(pins).to.have.nested.property('[0].depth', 5)
  })

  it('lists pins with metadata', async () => {
    const cidV1 = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const metadata = {
      foo: 'bar',
      baz: 5,
      qux: false
    }

    await drain(helia.pins.add(cidV1, {
      metadata
    }))

    const pins = await all(helia.pins.ls())

    expect(pins).to.have.lengthOf(1)
    expect(pins).to.have.nested.property('[0].cid').that.eql(cidV1)
    expect(pins).to.have.nested.property('[0].metadata').that.eql(metadata)
  })

  it('lists pins directly', async () => {
    const cid1 = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const cid2 = await createAndPutBlock(raw.code, Uint8Array.from([4, 5, 6, 7]), helia.blockstore)

    await drain(helia.pins.add(cid1))
    await drain(helia.pins.add(cid2))

    const pins = await all(helia.pins.ls({
      cid: cid1
    }))

    expect(pins).to.have.lengthOf(1)
    expect(pins).to.have.nested.property('[0].cid').that.eql(cid1)
    expect(pins).to.have.nested.property('[0].depth', Infinity)
    expect(pins).to.have.nested.property('[0].metadata').that.eql({})
  })

  it('pins a json block', async () => {
    const cid1 = await createAndPutBlock(json.code, json.encode({ hello: 'world' }), helia.blockstore)

    await drain(helia.pins.add(cid1))

    const pins = await all(helia.pins.ls())

    expect(pins).to.have.lengthOf(1)
    expect(pins).to.have.nested.property('[0].cid').that.eql(cid1)
    expect(pins).to.have.nested.property('[0].depth', Infinity)
    expect(pins).to.have.nested.property('[0].metadata').that.eql({})
  })

  it('pins a dag-json block', async () => {
    const cid1 = await createAndPutBlock(dagJson.code, dagJson.encode({ hello: 'world' }), helia.blockstore)
    const cid2 = await createAndPutBlock(dagJson.code, dagJson.encode({ hello: 'world', linked: cid1 }), helia.blockstore)

    await drain(helia.pins.add(cid2))

    const pins = await all(helia.pins.ls())

    expect(pins).to.have.lengthOf(1)
    expect(pins).to.have.nested.property('[0].cid').that.eql(cid2)
    expect(pins).to.have.nested.property('[0].depth', Infinity)
    expect(pins).to.have.nested.property('[0].metadata').that.eql({})

    await expect(helia.pins.isPinned(cid1)).to.eventually.be.true()
    await expect(helia.pins.isPinned(cid2)).to.eventually.be.true()
  })

  it('pins a dag-cbor block', async () => {
    const cid1 = await createAndPutBlock(dagCbor.code, dagCbor.encode({ hello: 'world' }), helia.blockstore)
    const cid2 = await createAndPutBlock(dagCbor.code, dagCbor.encode({ hello: 'world', linked: cid1 }), helia.blockstore)

    await drain(helia.pins.add(cid2))

    const pins = await all(helia.pins.ls())

    expect(pins).to.have.lengthOf(1)
    expect(pins).to.have.nested.property('[0].cid').that.eql(cid2)
    expect(pins).to.have.nested.property('[0].depth', Infinity)
    expect(pins).to.have.nested.property('[0].metadata').that.eql({})

    await expect(helia.pins.isPinned(cid1)).to.eventually.be.true()
    await expect(helia.pins.isPinned(cid2)).to.eventually.be.true()
  })

  it('pins a dag-pb block', async () => {
    const cid1 = await createAndPutBlock(dagPb.code, dagPb.encode({ Data: Uint8Array.from([0, 1, 2, 3, 4]), Links: [] }), helia.blockstore)
    const cid2 = await createAndPutBlock(dagPb.code, dagPb.encode({ Links: [{ Name: '', Hash: cid1, Tsize: 100 }] }), helia.blockstore)

    await drain(helia.pins.add(cid2))

    const pins = await all(helia.pins.ls())

    expect(pins).to.have.lengthOf(1)
    expect(pins).to.have.nested.property('[0].cid').that.eql(cid2)
    expect(pins).to.have.nested.property('[0].depth', Infinity)
    expect(pins).to.have.nested.property('[0].metadata').that.eql({})

    await expect(helia.pins.isPinned(cid1)).to.eventually.be.true()
    await expect(helia.pins.isPinned(cid2)).to.eventually.be.true()
  })

  it('pins in walker-defined order', async () => {
    // root -> a, b
    // a -> c
    // b -> d
    const c = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'c' }), helia.blockstore)
    const d = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'd' }), helia.blockstore)
    const a = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'a', children: [c] }), helia.blockstore)
    const b = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'b', children: [d] }), helia.blockstore)
    const root = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'root', children: [a, b] }), helia.blockstore)

    const order = await all(helia.pins.add(root, {
      walker: breadthFirstWalker()
    }))

    expect(order.map((c: any) => c.toString())).to.deep.equal([root, a, b, c, d].map(c => c.toString()))
  })

  it('unpins in walker-defined order', async () => {
    const c = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'c' }), helia.blockstore)
    const d = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'd' }), helia.blockstore)
    const a = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'a', children: [c] }), helia.blockstore)
    const b = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'b', children: [d] }), helia.blockstore)
    const root = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'root', children: [a, b] }), helia.blockstore)

    await drain(helia.pins.add(root))
    const order = await all(helia.pins.rm(root, {
      walker: breadthFirstWalker()
    }))

    expect(order.map((c: any) => c.toString())).to.deep.equal([root, a, b, c, d].map(c => c.toString()))
  })

  it('keeps a block pinned by another root when unpinning a DAG that links to it more than once', async () => {
    // rootA -> dir1, dir2
    // rootB -> dir1, dir2
    // dir1 -> file
    // dir2 -> file
    const file = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const dir1 = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'dir1', file }), helia.blockstore)
    const dir2 = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'dir2', file }), helia.blockstore)
    const rootA = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootA', children: [dir1, dir2] }), helia.blockstore)
    const rootB = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootB', children: [dir1, dir2] }), helia.blockstore)

    await drain(helia.pins.add(rootA))
    await drain(helia.pins.add(rootB))
    await drain(helia.pins.rm(rootA))

    for (const [name, cid] of Object.entries({ rootB, dir1, dir2, file })) {
      await expect(helia.pins.isPinned(cid)).to.eventually.be.true(`unpinned ${name} while rootB was pinned`)
    }

    await helia.gc()

    for (const [name, cid] of Object.entries({ rootB, dir1, dir2, file })) {
      await expect(helia.blockstore.has(cid)).to.eventually.be.true(`garbage collected ${name} while rootB was pinned`)
    }

    await expect(helia.blockstore.has(rootA)).to.eventually.be.false('did not garbage collect rootA')

    // removing the last pin releases everything
    await drain(helia.pins.rm(rootB))

    for (const [name, cid] of Object.entries({ rootB, dir1, dir2, file })) {
      await expect(helia.pins.isPinned(cid)).to.eventually.be.false(`did not unpin ${name}`)
    }
  })

  it('unpins a block the unpinned DAG links to more than once', async () => {
    // root -> dir1, dir2
    // dir1 -> file
    // dir2 -> file
    const file = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const dir1 = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'dir1', file }), helia.blockstore)
    const dir2 = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'dir2', file }), helia.blockstore)
    const root = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'root', children: [dir1, dir2] }), helia.blockstore)

    await drain(helia.pins.add(root))
    await drain(helia.pins.rm(root))

    await expect(helia.pins.isPinned(file)).to.eventually.be.false('did not unpin file')

    // no pinned block record should be left behind, e.g. one with a negative
    // pin count
    expect(await all(helia.datastore.query({ prefix: '/pinned-block/' }))).to.be.empty()

    // the block can be pinned and unpinned again
    await drain(helia.pins.add(root))
    await expect(helia.pins.isPinned(file)).to.eventually.be.true('did not re-pin file')

    await drain(helia.pins.rm(root))
    await expect(helia.pins.isPinned(file)).to.eventually.be.false('did not unpin file again')
  })

  it('keeps a shared block pinned when a root is unpinned, re-pinned and another root is unpinned', async () => {
    // rootA -> shared
    // rootB -> shared
    const shared = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const rootA = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootA', shared }), helia.blockstore)
    const rootB = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootB', shared }), helia.blockstore)

    await drain(helia.pins.add(rootA))
    await drain(helia.pins.add(rootB))
    await drain(helia.pins.rm(rootA))
    await drain(helia.pins.add(rootA))
    await drain(helia.pins.rm(rootB))

    await expect(helia.pins.isPinned(shared)).to.eventually.be.true('unpinned shared block while rootA was pinned')

    await helia.gc()

    await expect(helia.blockstore.has(rootA)).to.eventually.be.true('garbage collected rootA while it was pinned')
    await expect(helia.blockstore.has(shared)).to.eventually.be.true('garbage collected shared block while rootA was pinned')
    await expect(helia.blockstore.has(rootB)).to.eventually.be.false('did not garbage collect rootB')

    // removing the last pin releases the shared block
    await drain(helia.pins.rm(rootA))

    await expect(helia.pins.isPinned(shared)).to.eventually.be.false('did not unpin shared block')
  })

  it('unpins a shared block once every root that pinned it is unpinned', async () => {
    // rootA -> shared
    // rootB -> shared
    const shared = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const rootA = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootA', shared }), helia.blockstore)
    const rootB = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootB', shared }), helia.blockstore)

    await drain(helia.pins.add(rootA))
    await drain(helia.pins.add(rootB))

    await drain(helia.pins.rm(rootA))
    await expect(helia.pins.isPinned(shared)).to.eventually.be.true('unpinned shared block while rootB was pinned')

    await drain(helia.pins.rm(rootB))
    await expect(helia.pins.isPinned(shared)).to.eventually.be.false('did not unpin shared block')
  })

  it('unpins a block pinned with a v0 CID using a v1 CID', async () => {
    const child = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const cidV1 = await createAndPutBlock(dagPb.code, dagPb.encode({
      Links: [{
        Name: 'child',
        Hash: child
      }]
    }), helia.blockstore)
    const cidV0 = CID.createV0(cidV1.multihash)

    await drain(helia.pins.add(cidV0))
    await drain(helia.pins.rm(cidV1))

    await expect(helia.pins.isPinned(cidV1)).to.eventually.be.false('did not unpin root')
    await expect(helia.pins.isPinned(child)).to.eventually.be.false('did not unpin child')
  })

  it('unpins a block pinned with a v1 CID using a v0 CID', async () => {
    const child = await createAndPutBlock(raw.code, Uint8Array.from([0, 1, 2, 3]), helia.blockstore)
    const cidV1 = await createAndPutBlock(dagPb.code, dagPb.encode({
      Links: [{
        Name: 'child',
        Hash: child
      }]
    }), helia.blockstore)
    const cidV0 = CID.createV0(cidV1.multihash)

    await drain(helia.pins.add(cidV1))
    await drain(helia.pins.rm(cidV0))

    await expect(helia.pins.isPinned(cidV1)).to.eventually.be.false('did not unpin root')
    await expect(helia.pins.isPinned(child)).to.eventually.be.false('did not unpin child')
  })

  it('keeps pin counts correct when pinning roots that share blocks concurrently', async () => {
    const shared = await Promise.all([0, 1, 2, 3].map(async i => createAndPutBlock(raw.code, Uint8Array.from([i]), helia.blockstore)))
    const rootA = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootA', shared }), helia.blockstore)
    const rootB = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootB', shared }), helia.blockstore)

    delayFirstReads(helia.datastore)

    await Promise.all([
      drain(helia.pins.add(rootA)),
      drain(helia.pins.add(rootB))
    ])

    for (const cid of shared) {
      const record = cborg.decode(await helia.datastore.get(new Key(`/pinned-block/${base36.encode(cid.multihash.bytes)}`)))

      expect(record).to.have.property('pinCount', 2)
      expect(record.pinnedBy.map((bytes: Uint8Array) => CID.decode(bytes).toString())).to.have.members([rootA.toString(), rootB.toString()])
    }
  })

  it('releases shared blocks when unpinning roots that share them concurrently', async () => {
    const shared = await Promise.all([0, 1, 2, 3].map(async i => createAndPutBlock(raw.code, Uint8Array.from([i]), helia.blockstore)))
    const rootA = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootA', shared }), helia.blockstore)
    const rootB = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'rootB', shared }), helia.blockstore)

    await drain(helia.pins.add(rootA))
    await drain(helia.pins.add(rootB))

    delayFirstReads(helia.datastore)

    await Promise.all([
      drain(helia.pins.rm(rootA)),
      drain(helia.pins.rm(rootB))
    ])

    expect(await all(helia.datastore.query({ prefix: '/pinned-block/' }))).to.be.empty()
  })

  it('releases every block when the same root is unpinned concurrently', async () => {
    const children = await Promise.all([0, 1, 2, 3].map(async i => createAndPutBlock(raw.code, Uint8Array.from([i]), helia.blockstore)))
    const root = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'root', children }), helia.blockstore)

    await drain(helia.pins.add(root))

    const results = await Promise.allSettled([
      drain(helia.pins.rm(root)),
      drain(helia.pins.rm(root))
    ])

    // both unpins usually find the pin, but one that starts after the other
    // has finished fails because the pin is gone
    for (const result of results) {
      if (result.status === 'rejected') {
        expect(result.reason).to.have.property('name', 'NotFoundError')
      }
    }

    expect(await all(helia.datastore.query({ prefix: '/pinned-block/' }))).to.be.empty()
    await expect(all(helia.pins.ls())).to.eventually.be.empty()
  })

  it('can retry unpinning after an unpin stops partway through', async () => {
    const children = await Promise.all([0, 1, 2, 3].map(async i => createAndPutBlock(raw.code, Uint8Array.from([i]), helia.blockstore)))
    const root = await createAndPutBlock(dagCbor.code, dagCbor.encode({ name: 'root', children }), helia.blockstore)

    await drain(helia.pins.add(root))

    // stop consuming the unpin partway through the DAG
    let unpinned = 0

    for await (const cid of helia.pins.rm(root)) { // eslint-disable-line @typescript-eslint/no-unused-vars
      unpinned++

      if (unpinned === 2) {
        break
      }
    }

    // the pin is still listed so the unpin can be retried
    await expect(all(helia.pins.ls())).to.eventually.have.lengthOf(1)

    await drain(helia.pins.rm(root))

    await expect(all(helia.pins.ls())).to.eventually.be.empty()
    expect(await all(helia.datastore.query({ prefix: '/pinned-block/' }))).to.be.empty()
  })
})
