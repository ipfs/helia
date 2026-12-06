export interface UnhandledRejections {
  /**
   * The reasons of any unhandled promise rejections seen since tracking began
   */
  reasons: unknown[]

  /**
   * Stop tracking unhandled promise rejections
   */
  stop(): void
}

/**
 * Records unhandled promise rejections until `stop` is called.
 *
 * Listens on `process` (Node.js, Electron) and on `globalThis` (browsers and
 * web workers). Both are tried because browser bundles can shim `process` with
 * an object whose `on` accepts listeners but never calls them.
 *
 * A copy of this file lives at `packages/utils/test/fixtures/unhandled-rejections.ts`, keep them in sync.
 */
export function trackUnhandledRejections (): UnhandledRejections {
  const reasons: unknown[] = []
  const seen = new WeakSet<Promise<unknown>>()
  const cleanup: Array<() => void> = []

  // mocha re-emits unhandled rejections from user code on `process`, and a
  // runtime with both `process` and `addEventListener` can report a rejection
  // on each, so the same rejected promise can be reported more than once
  const record = (reason: unknown, promise: Promise<unknown>): void => {
    if (seen.has(promise)) {
      return
    }

    seen.add(promise)
    reasons.push(reason)
  }

  if (typeof globalThis.process?.on === 'function' && typeof globalThis.process?.off === 'function') {
    const listener = (reason: unknown, promise: Promise<unknown>): void => {
      record(reason, promise)
    }

    globalThis.process.on('unhandledRejection', listener)
    cleanup.push(() => { globalThis.process.off('unhandledRejection', listener) })
  }

  if (typeof globalThis.addEventListener === 'function') {
    const listener = (evt: PromiseRejectionEvent): void => {
      // stop the browser logging it as an uncaught error
      evt.preventDefault()
      record(evt.reason, evt.promise)
    }

    globalThis.addEventListener('unhandledrejection', listener)
    cleanup.push(() => { globalThis.removeEventListener('unhandledrejection', listener) })
  }

  return {
    reasons,
    stop: () => {
      cleanup.forEach(fn => { fn() })
    }
  }
}

/**
 * Unhandled rejections are only reported once the microtask queue has drained,
 * so give the runtime a chance to report any, and give work still running after
 * a walk has ended time to settle, before asserting there were none
 */
export async function waitForUnhandledRejections (ms = 100): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, ms))
}
