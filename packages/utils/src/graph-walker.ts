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
    // the root job listens to the walk signal, not the caller's, so check the
    // caller's signal before the root job starts fetching
    options?.signal?.throwIfAborted()

    const queue = this.getQueue()
    const gen = filter(queue.toGenerator(options), (node) => node != null) as AsyncGenerator<GraphNode<T>>
    const maxDepth = options?.depth ?? Infinity

    // Aborted when the walk's generator finishes, throws or is returned. When
    // the consumer stops early, `queue.toGenerator` clears the queue without
    // aborting the job that is running, so every job joins the queue with
    // this signal: aborting it aborts each job, and so the signal the job
    // passes to `blockstore.get`, and makes `queue.add` reject any child that
    // a job still running tries to queue. The caller's `options.signal` is
    // honored by `queue.toGenerator(options)`.
    const walkController = new AbortController()
    setMaxListeners(Infinity, walkController.signal)

    // `queue.toGenerator` listens for the queue's `failure` event, ends the
    // generator with the failed job's error and aborts the remaining jobs, so
    // that is how the error reaches the consumer. The promise returned by
    // `queue.add` rejects with the same error, or with an `AbortError` once the
    // walk is stopping, so it is only caught to stop it being reported as an
    // unhandled rejection. This relies on the queue having no `maxSize`:
    // `queue.add` rejects with a `QueueFullError` without a `failure` event,
    // and that error would be lost here.
    const ignoreJobFailure = (): void => {}

    const job = async (opts: JobOptions): Promise<GraphNode<T> | undefined> => {
      const cid = opts.cid
      const bytes = await toBuffer(this.components.blockstore.get(cid, opts))
      const block = createUnsafe<T, number, number, 0 | 1>({
        cid,
        bytes,
        codec: await this.components.getCodec(cid.code)
      })

      // When a job fails or the caller aborts, `queue.toGenerator` aborts the
      // running job straight away, but the walk signal is only aborted once
      // the consumer pulls again. A blockstore or codec loader that ignores the
      // abort signal can still return, so do not queue the children of a job
      // that has been aborted.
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
      // stop jobs that are still running, see above
      walkController.abort()
      // a backstop, `queue.toGenerator` has normally cleared the queue already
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
