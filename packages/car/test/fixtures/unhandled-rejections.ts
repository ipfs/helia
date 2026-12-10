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
 * Records unhandled promise rejections until `stop` is called. Listens on both
 * `process` and `globalThis`, since browser bundles can shim `process`.
 *
 * Keep in sync with `packages/utils/test/fixtures/unhandled-rejections.ts`.
 */
export function trackUnhandledRejections (): UnhandledRejections {
  const reasons: unknown[] = []
  const seen = new WeakSet<Promise<unknown>>()
  const cleanup: Array<() => void> = []

  // mocha re-emits rejections, so the same promise can be reported twice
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
 * Gives the runtime time to report unhandled rejections
 */
export async function waitForUnhandledRejections (ms = 100): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, ms))
}
