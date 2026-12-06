import * as dagCbor from '@ipld/dag-cbor'
import { expect } from 'aegir/chai'
import { BaseBlockstore, MemoryBlockstore } from 'blockstore-core'
import delay from 'delay'
import all from 'it-all'
import map from 'it-map'
import { CID } from 'multiformats/cid'
import { sha256 } from 'multiformats/hashes/sha2'
import { breadthFirstWalker, depthFirstWalker, naturalOrderWalker } from '../src/graph-walker.ts'
import { trackUnhandledRejections, waitForUnhandledRejections } from './fixtures/unhandled-rejections.ts'
import type { UnhandledRejections } from './fixtures/unhandled-rejections.ts'
import type { CodecLoader, GraphWalker, GraphWalkerComponents } from '@helia/interface'
import type { Blockstore } from 'interface-blockstore'

interface Node {
  name: string
  children?: CID[]
}

interface Child {
  cid: CID,
  buf: Uint8Array
  obj: any
}

/**
 * Takes a while to return each block and ignores abort signals, so a fetch that
 * is in progress when a walk stops will still complete and the job will go on
 * to try to queue the block's children. `fetched` records each CID when it is
 * requested.
 */
class SlowBlockstore extends BaseBlockstore {
  public readonly fetched: CID[]
  private readonly blockstore: Blockstore

  constructor (blockstore: Blockstore) {
    super()

    this.fetched = []
    this.blockstore = blockstore
  }

  async * get (cid: CID): AsyncGenerator<Uint8Array> {
    this.fetched.push(cid)
    await delay(10)
    // do not pass the abort signal on, the wrapped blockstore would check it
    yield * this.blockstore.get(cid)
  }
}

/**
 * Returns the children of `parents` that appear in `fetched`
 */
function fetchedChildren (fetched: CID[], ...parents: Child[]): CID[] {
  const children = parents.flatMap(parent => parent.obj.children as CID[])

  return fetched.filter(cid => children.some(child => child.equals(cid)))
}

async function createNode (obj: any, blockstore: Blockstore, store = true): Promise<Child> {
  const buf = dagCbor.encode(obj)
  const hash = await sha256.digest(buf)
  const cid = CID.createV1(dagCbor.code, hash)

  if (store) {
    await blockstore.put(cid, buf)
  }

  return {
    cid,
    buf,
    obj
  }
}

describe('graph-walker', () => {
  let blockstore: Blockstore
  let nodes: Record<string, Child>
  let getCodec: CodecLoader

  beforeEach(async () => {
    blockstore = new MemoryBlockstore()
    getCodec = (): any => dagCbor

    // create a graph:
    // root
    //   -> a
    //      -> d
    //      -> e
    //      -> f
    //   -> b
    //      -> g
    //      -> h
    //      -> i
    //   -> c
    //      -> j
    //      -> k
    //      -> l

    nodes = {}

    for (const name of ['d', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l']) {
      nodes[name] = await createNode({
        name
      }, blockstore)
    }

    nodes.a = await createNode({
      name: 'a',
      children: [
        nodes.d.cid,
        nodes.e.cid,
        nodes.f.cid
      ]
    }, blockstore)

    nodes.b = await createNode({
      name: 'b',
      children: [
        nodes.g.cid,
        nodes.h.cid,
        nodes.i.cid
      ]
    }, blockstore)

    nodes.c = await createNode({
      name: 'c',
      children: [
        nodes.j.cid,
        nodes.k.cid,
        nodes.l.cid
      ]
    }, blockstore)

    nodes.root = await createNode({
      name: 'root',
      children: [
        nodes.a.cid,
        nodes.b.cid,
        nodes.c.cid
      ]
    }, blockstore)
  })

  describe('depth-first', () => {
    it('should walk depth-first', async () => {
      const walker = depthFirstWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'd', 'e', 'f', 'b', 'g', 'h', 'i', 'c', 'j', 'k', 'l'
      ])
    })

    it('should filter children', async () => {
      const walker = depthFirstWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        includeChild (child, parent) {
          return parent.value.name === 'root' || parent.value.name === 'a'
        }
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'd', 'e', 'f', 'b', 'c'
      ])
    })

    it('should stop at the configured depth', async () => {
      const walker = depthFirstWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        depth: 1
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'b', 'c'
      ])
    })

    it('should yield only the root when depth is 0', async () => {
      const walker = depthFirstWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        depth: 0
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal(['root'])
    })
  })

  describe('breadth-first', () => {
    it('should walk breadth-first', async () => {
      const walker = breadthFirstWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'
      ])
    })

    it('should filter children', async () => {
      const walker = breadthFirstWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        includeChild (child, parent) {
          return parent.value.name === 'root' || parent.value.name === 'a'
        }
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'b', 'c', 'd', 'e', 'f'
      ])
    })

    it('should stop at the configured depth', async () => {
      const walker = breadthFirstWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        depth: 1
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'b', 'c'
      ])
    })

    it('should yield only the root when depth is 0', async () => {
      const walker = breadthFirstWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        depth: 0
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal(['root'])
    })
  })

  describe('natural-order', () => {
    it('should walk depth-first', async () => {
      const walker = naturalOrderWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'
      ])
    })

    it('should filter children', async () => {
      const walker = naturalOrderWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        includeChild (child, parent) {
          return parent.value.name === 'root' || parent.value.name === 'a'
        }
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'b', 'c', 'd', 'e', 'f'
      ])
    })

    it('should stop at the configured depth', async () => {
      const walker = naturalOrderWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        depth: 1
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal([
        'root', 'a', 'b', 'c'
      ])
    })

    it('should yield only the root when depth is 0', async () => {
      const walker = naturalOrderWalker()({
        blockstore,
        getCodec
      })

      const result = await all(map(walker.walk(nodes.root.cid, {
        depth: 0
      }), (node) => {
        const obj = dagCbor.decode<Node>(node.block.bytes)

        return obj.name
      }))

      expect(result).to.deep.equal(['root'])
    })
  })

  describe('missing blocks', () => {
    const walkers: Record<string, () => (components: GraphWalkerComponents) => GraphWalker> = {
      'depth-first': depthFirstWalker,
      'breadth-first': breadthFirstWalker,
      'natural-order': naturalOrderWalker
    }

    let unhandled: UnhandledRejections

    beforeEach(() => {
      unhandled = trackUnhandledRejections()
    })

    afterEach(() => {
      unhandled.stop()
    })

    /**
     * Walks the graph from `root` and asserts that the consumer receives a
     * NotFoundError and that no unhandled rejection is reported.
     *
     * A slow consumer is suspended between pulls while the walker runs ahead,
     * which is how a CAR export consumes the walk
     */
    async function expectWalkToFail (createWalker: () => (components: GraphWalkerComponents) => GraphWalker, root: CID, options: { slowConsumer?: boolean } = {}): Promise<void> {
      const walker = createWalker()({
        blockstore,
        getCodec
      })

      let err: unknown

      try {
        await all(map(walker.walk(root), async (node) => {
          if (options.slowConsumer === true) {
            await delay(10)
          }

          return node
        }))
      } catch (e) {
        err = e
      }

      await waitForUnhandledRejections()

      expect(err, 'walk completed without an error').to.have.property('name', 'NotFoundError')
      expect(unhandled.reasons.map(String)).to.deep.equal([], 'walking the graph caused unhandled promise rejections')
    }

    Object.entries(walkers).forEach(([name, createWalker]) => {
      describe(name, () => {
        it('should reject without an unhandled rejection when the root block is missing', async () => {
          const missing = await createNode({ name: 'missing' }, blockstore, false)

          await expectWalkToFail(createWalker, missing.cid)
        })

        it('should reject without an unhandled rejection when a child block is missing', async () => {
          const missing = await createNode({ name: 'missing' }, blockstore, false)
          const root = await createNode({
            name: 'root',
            children: [
              missing.cid
            ]
          }, blockstore)

          await expectWalkToFail(createWalker, root.cid)
        })

        it('should reject without an unhandled rejection when a block deeper than depth 1 is missing', async () => {
          const missing = await createNode({ name: 'missing' }, blockstore, false)
          const parent = await createNode({
            name: 'parent',
            children: [
              nodes.d.cid,
              missing.cid,
              nodes.e.cid
            ]
          }, blockstore)
          const root = await createNode({
            name: 'root',
            children: [
              nodes.a.cid,
              parent.cid,
              nodes.b.cid
            ]
          }, blockstore)

          await expectWalkToFail(createWalker, root.cid)
        })

        it('should reject without an unhandled rejection when several sibling blocks are missing', async () => {
          const missing = [
            (await createNode({ name: 'm1' }, blockstore, false)).cid,
            (await createNode({ name: 'm2' }, blockstore, false)).cid,
            (await createNode({ name: 'm3' }, blockstore, false)).cid
          ]
          const parent = await createNode({
            name: 'parent',
            children: missing
          }, blockstore)
          const root = await createNode({
            name: 'root',
            children: [
              ...missing,
              parent.cid
            ]
          }, blockstore)

          await expectWalkToFail(createWalker, root.cid)
        })

        it('should reject without an unhandled rejection when a block is missing and the consumer is slow', async () => {
          const missing = await createNode({ name: 'missing' }, blockstore, false)
          const parent = await createNode({
            name: 'parent',
            children: [
              nodes.d.cid,
              missing.cid,
              nodes.e.cid
            ]
          }, blockstore)
          const root = await createNode({
            name: 'root',
            children: [
              nodes.a.cid,
              parent.cid,
              nodes.b.cid
            ]
          }, blockstore)

          await expectWalkToFail(createWalker, root.cid, {
            slowConsumer: true
          })
        })
      })
    })
  })

  describe('stopping', () => {
    const walkers: Record<string, () => (components: GraphWalkerComponents) => GraphWalker> = {
      'depth-first': depthFirstWalker,
      'breadth-first': breadthFirstWalker,
      'natural-order': naturalOrderWalker
    }

    let slowBlockstore: SlowBlockstore
    let unhandled: UnhandledRejections

    beforeEach(() => {
      slowBlockstore = new SlowBlockstore(blockstore)
      unhandled = trackUnhandledRejections()
    })

    afterEach(() => {
      unhandled.stop()
    })

    async function expectNoUnhandledRejections (): Promise<void> {
      await waitForUnhandledRejections()

      expect(unhandled.reasons.map(String)).to.deep.equal([], 'walking the graph caused unhandled promise rejections')
    }

    Object.entries(walkers).forEach(([name, createWalker]) => {
      describe(name, () => {
        it('should stop fetching blocks when the consumer stops early', async () => {
          const walker = createWalker()({
            blockstore: slowBlockstore,
            getCodec
          })

          const walk = walker.walk(nodes.root.cid)
          const first = await walk.next()
          expect(first.value?.block.cid).to.deep.equal(nodes.root.cid)

          // the consumer stops after the first node
          await walk.return(undefined)

          const fetchedWhenStopped = slowBlockstore.fetched.length

          // long enough to walk the rest of the graph
          await delay(500)

          // the fetch in progress when the consumer stopped was counted when it
          // started, no new fetches should start
          expect(slowBlockstore.fetched).to.have.lengthOf(fetchedWhenStopped)
          await expectNoUnhandledRejections()
        })

        it('should not fetch blocks when the signal is already aborted', async () => {
          const walker = createWalker()({
            blockstore: slowBlockstore,
            getCodec
          })

          await expect(all(walker.walk(nodes.root.cid, {
            signal: AbortSignal.abort()
          }))).to.eventually.be.rejected
            .with.property('name', 'AbortError')

          await delay(100)

          expect(slowBlockstore.fetched).to.be.empty()
          await expectNoUnhandledRejections()
        })

        it('should stop fetching blocks when the caller aborts the walk while the consumer is busy', async () => {
          const walker = createWalker()({
            blockstore: slowBlockstore,
            getCodec
          })
          const controller = new AbortController()

          const walk = walker.walk(nodes.root.cid, {
            signal: controller.signal
          })
          const first = await walk.next()
          expect(first.value?.block.cid).to.deep.equal(nodes.root.cid)

          controller.abort()

          const fetchedWhenAborted = slowBlockstore.fetched.length

          // the consumer does not pull again for long enough to walk the rest
          // of the graph
          await delay(500)

          expect(slowBlockstore.fetched).to.have.lengthOf(fetchedWhenAborted)

          await expect(walk.next()).to.eventually.be.rejected
            .with.property('name', 'AbortError')
          await expectNoUnhandledRejections()
        })

        it('should stop fetching blocks when the walk fails', async () => {
          const missing = await createNode({ name: 'missing' }, blockstore, false)
          const root = await createNode({
            name: 'root',
            children: [
              nodes.a.cid,
              missing.cid,
              nodes.b.cid,
              nodes.c.cid
            ]
          }, blockstore)

          const walker = createWalker()({
            blockstore: slowBlockstore,
            getCodec
          })

          await expect(all(walker.walk(root.cid))).to.eventually.be.rejected
            .with.property('name', 'NotFoundError')

          const fetchedWhenFailed = slowBlockstore.fetched.length

          // long enough to walk the rest of the graph
          await delay(500)

          expect(slowBlockstore.fetched).to.have.lengthOf(fetchedWhenFailed)
          await expectNoUnhandledRejections()
        })

        it('should stop fetching blocks when the walk fails while the consumer is busy', async () => {
          const missing = await createNode({ name: 'missing' }, blockstore, false)
          const root = await createNode({
            name: 'root',
            children: [
              missing.cid,
              nodes.a.cid,
              nodes.b.cid,
              nodes.c.cid
            ]
          }, blockstore)

          const walker = createWalker()({
            blockstore: slowBlockstore,
            getCodec
          })

          const walk = walker.walk(root.cid)
          const first = await walk.next()
          expect(first.value?.block.cid).to.deep.equal(root.cid)

          // the consumer does not pull again for long enough to walk the rest
          // of the graph, the missing child fails meanwhile
          await delay(500)

          // a sibling of the missing block can start before the walk fails,
          // none of the blocks below them should be fetched
          expect(fetchedChildren(slowBlockstore.fetched, nodes.a, nodes.b, nodes.c)).to.be.empty()

          await expect(walk.next()).to.eventually.be.rejected
            .with.property('name', 'NotFoundError')
          await expectNoUnhandledRejections()
        })
      })
    })
  })
})
