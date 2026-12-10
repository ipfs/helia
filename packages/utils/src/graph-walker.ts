import { setMaxListeners } from '@libp2p/interface'
import { Queue } from '@libp2p/utils'
import filter from 'it-filter'
import toBuffer from 'it-to-buffer'
import { createUnsafe } from 'multiformats/block'
import type {
  GraphWalker,
  GraphWalkerComponents,
  GraphWalkerInit,
  GraphNode,
  WalkOptions
} from '@helia/interface'
import type { AbortOptions } from '@libp2p/interface'
import type { CID } from 'multiformats'

export type { GraphWalker, GraphWalkerComponents, GraphWalkerInit, GraphNode, WalkOptions }

/**
 * A depth-first walker descends into child blocks before processing successor
 * sibling blocks
 */
export function depthFirstWalker (init?: GraphWalkerInit): (components: GraphWalkerComponents) => GraphWalker {
  return (components) => new DepthFirstGraphWalker(components, init)
}

/**
 * A breadth-first walker processes sibling blocks before child blocks
 */
export function breadthFirstWalker (init?: GraphWalkerInit): (components: GraphWalkerComponents) => GraphWalker {
  return (components) => new BreadthFirstGraphWalker(components, init)
}

/**
 * A natural order walker processes blocks in the order defined by the codec and
 * does not try to sort them
 */
export function naturalOrderWalker (init?: GraphWalkerInit): (components: GraphWalkerComponents) => GraphWalker {
  return (components) => new NaturalOrderGraphWalker(components, init)
}

interface JobOptions extends AbortOptions {
  cid: CID
  depth: number
  path: CID[]
}

abstract class AbstractGraphWalker {
  private readonly components: GraphWalkerComponents

  constructor (components: GraphWalkerComponents, init: GraphWalkerInit = {}) {
    this.components = components
  }

  async * walk <T = any> (cid: CID, options?: WalkOptions<T>): AsyncGenerator<GraphNode<T>> {
    // jobs use the walk signal, so check the caller's before queuing the root
    options?.signal?.throwIfAborted()

    const queue = this.getQueue()
    const gen = filter(queue.toGenerator(options), (node) => node != null) as AsyncGenerator<GraphNode<T>>
    const maxDepth = options?.depth ?? Infinity

    // aborted when the walk ends: `queue.toGenerator` does not abort the
    // running job when the consumer stops early, so this stops it and makes
    // `queue.add` refuse its children
    const walkController = new AbortController()
    setMaxListeners(Infinity, walkController.signal)

    // job errors reach the consumer through `queue.toGenerator`, so the
    // `queue.add` promise is only caught to avoid an unhandled rejection. This
    // relies on the queue having no `maxSize`, a `QueueFullError` would be lost
    const ignoreJobFailure = (): void => {}

    const job = async (opts: JobOptions): Promise<GraphNode<T> | undefined> => {
      const cid = opts.cid
      const bytes = await toBuffer(this.components.blockstore.get(cid, opts))
      const block = createUnsafe<T, number, number, 0 | 1>({
        cid,
        bytes,
        codec: await this.components.getCodec(cid.code)
      })

      // `queue.toGenerator` aborts this job's own signal on a failure or caller
      // abort, but the walk signal only once the consumer pulls again, so check
      // it in case the fetch ignored the abort
      opts.signal?.throwIfAborted()

      if (opts.depth < maxDepth) {
        for (const [, linkedCid] of block.links()) {
          if (options?.includeChild?.(linkedCid, block) === false) {
            continue
          }

          queue.add(job, {
            ...opts,
            cid: linkedCid,
            depth: opts.depth + 1,
            path: [...opts.path, linkedCid],
            signal: walkController.signal
          })
            .catch(ignoreJobFailure)
        }
      }

      return {
        block,
        depth: opts.depth,
        path: opts.path
      }
    }

    queue.add(job, {
      ...options,
      cid,
      depth: 0,
      path: [cid],
      signal: walkController.signal
    })
      .catch(ignoreJobFailure)

    try {
      yield * gen
    } finally {
      walkController.abort()
      queue.abort()
    }
  }

  abstract getQueue <T> (): Queue<GraphNode<T> | undefined, JobOptions>
}

class DepthFirstGraphWalker extends AbstractGraphWalker {
  getQueue<T>(): Queue<GraphNode<T> | undefined, JobOptions> {
    return new Queue<GraphNode<T> | undefined, JobOptions>({
      concurrency: 1,
      sort: (a, b) => {
        if (a.options.depth === b.options.depth) {
          return 0
        }

        if (a.options.depth < b.options.depth) {
          return 1
        }

        return -1
      }
    })
  }
}

class BreadthFirstGraphWalker extends AbstractGraphWalker {
  getQueue<T>(): Queue<GraphNode<T> | undefined, JobOptions> {
    return new Queue<GraphNode<T> | undefined, JobOptions>({
      concurrency: 1,
      sort: (a, b) => {
        if (a.options.depth === b.options.depth) {
          return 0
        }

        if (a.options.depth < b.options.depth) {
          return -1
        }

        return 1
      }
    })
  }
}

export class NaturalOrderGraphWalker extends AbstractGraphWalker {
  getQueue<T>(): Queue<GraphNode<T> | undefined, JobOptions> {
    return new Queue<GraphNode<T> | undefined, JobOptions>({
      concurrency: 1
    })
  }
}
