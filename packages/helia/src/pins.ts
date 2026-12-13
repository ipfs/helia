import { AlreadyPinnedError, depthFirstWalker } from '@helia/utils'
import * as dagPb from '@ipld/dag-pb'
import { InvalidParametersError } from '@libp2p/interface'
import * as cborg from 'cborg'
import { Key } from 'interface-datastore'
import { base36 } from 'multiformats/bases/base36'
import { CID } from 'multiformats/cid'
import { CustomProgressEvent } from 'progress-events'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import type { CodecLoader } from '@helia/interface'
import type { AddOptions, IsPinnedOptions, LsOptions, Pin, Pins, RmOptions } from '@helia/interface'
import type { AbortOptions } from '@libp2p/interface'
import type { Blockstore } from 'interface-blockstore'
import type { Datastore } from 'interface-datastore'
import type { Version } from 'multiformats/cid'

interface DatastorePin {
  /**
   * 0 for a direct pin or an arbitrary (+ve, whole) number or Infinity
   */
  depth: number

  /**
   * User-specific metadata for the pin
   */
  metadata: Record<string, string | number | boolean>
}

interface DatastorePinnedBlock {
  pinCount: number
  pinnedBy: Uint8Array[]
}

/**
 * Callback for updating a {@link DatastorePinnedBlock}'s properties when
 * calling `#updatePinnedBlock`
 *
 * The callback should return `false` to prevent any pinning modifications to
 * the block, and true in all other cases.
 */
interface WithPinnedBlockCallback {
  (pinnedBlock: DatastorePinnedBlock): boolean
}

const DATASTORE_PIN_PREFIX = '/pin/'
const DATASTORE_BLOCK_PREFIX = '/pinned-block/'
const DATASTORE_ENCODING = base36

function toDSKey (cid: CID): Key {
  if (cid.version === 0) {
    cid = cid.toV1()
  }

  return new Key(`${DATASTORE_PIN_PREFIX}${cid.toString(DATASTORE_ENCODING)}`)
}

/**
 * Returns a function that tests whether a `pinnedBy` entry refers to the passed
 * pin root.
 *
 * Pins are stored under the v1 form of the root CID so a pin can be added with
 * one CID version and removed with the other, but `pinnedBy` holds the bytes of
 * whichever version was passed to `add`. A dag-pb root may have been passed as
 * a v0 CID, whose bytes are its multihash, so that form matches too.
 */
function isPinRoot (cid: CID): (pinnedBy: Uint8Array) => boolean {
  const v1 = cid.toV1()
  const forms = [v1.bytes]

  if (v1.code === dagPb.code) {
    forms.push(v1.multihash.bytes)
  }

  return (pinnedBy) => forms.some(bytes => uint8ArrayEquals(pinnedBy, bytes))
}

export class PinsImpl implements Pins {
  private readonly datastore: Datastore
  private readonly blockstore: Blockstore
  private readonly getCodec: CodecLoader

  /**
   * Updating a pinned block record reads it, changes it and writes it back, so
   * updates to the same record are run one at a time
   */
  readonly #blockLocks = new Map<string, Promise<void>>()

  constructor (datastore: Datastore, blockstore: Blockstore, getCodec: CodecLoader) {
    this.datastore = datastore
    this.blockstore = blockstore
    this.getCodec = getCodec
  }

  async * add (cid: CID<unknown, number, number, Version>, options: AddOptions = {}): AsyncGenerator<CID, void, undefined> {
    const pinKey = toDSKey(cid)

    if (await this.datastore.has(pinKey)) {
      throw new AlreadyPinnedError('Already pinned')
    }

    const depth = Math.round(options.depth ?? Infinity)

    if (depth < 0) {
      throw new InvalidParametersError('Depth must be greater than or equal to 0')
    }

    const walker = (options.walker ?? depthFirstWalker())({
      blockstore: this.blockstore,
      getCodec: this.getCodec
    })

    const isThisPin = isPinRoot(cid)

    for await (const node of walker.walk(cid, { ...options, depth })) {
      const childCid = node.block.cid
      await this.#updatePinnedBlock(childCid, (pinnedBlock: DatastorePinnedBlock) => {
        // do not update pinned block if this block is already pinned by this CID
        if (pinnedBlock.pinnedBy.some(isThisPin)) {
          return false
        }

        pinnedBlock.pinCount++
        pinnedBlock.pinnedBy.push(cid.bytes)
        return true
      }, options)

      yield childCid
    }

    const pin: DatastorePin = {
      depth,
      metadata: options.metadata ?? {}
    }

    await this.datastore.put(pinKey, cborg.encode(pin), options)
  }

  /**
   * Update the pin count for the CID
   */
  async #updatePinnedBlock (cid: CID, withPinnedBlock: WithPinnedBlockCallback, options: AddOptions): Promise<void> {
    const blockKey = new Key(`${DATASTORE_BLOCK_PREFIX}${DATASTORE_ENCODING.encode(cid.multihash.bytes)}`)
    const lockKey = blockKey.toString()
    const previous = this.#blockLocks.get(lockKey) ?? Promise.resolve()
    let release!: () => void
    const released = new Promise<void>(resolve => { release = resolve })
    const current = previous.then(async () => released)
    this.#blockLocks.set(lockKey, current)

    await previous

    try {
      await this.#updatePinnedBlockRecord(cid, blockKey, withPinnedBlock, options)
    } finally {
      release()

      if (this.#blockLocks.get(lockKey) === current) {
        this.#blockLocks.delete(lockKey)
      }
    }
  }

  async #updatePinnedBlockRecord (cid: CID, blockKey: Key, withPinnedBlock: WithPinnedBlockCallback, options: AddOptions): Promise<void> {
    let pinnedBlock: DatastorePinnedBlock = {
      pinCount: 0,
      pinnedBy: []
    }

    try {
      pinnedBlock = cborg.decode(await this.datastore.get(blockKey, options))
    } catch (err: any) {
      if (err.name !== 'NotFoundError') {
        throw err
      }
    }

    const shouldContinue = withPinnedBlock(pinnedBlock)

    if (!shouldContinue) {
      return
    }

    if (pinnedBlock.pinCount <= 0) {
      if (await this.datastore.has(blockKey)) {
        await this.datastore.delete(blockKey)
      }

      return
    }

    await this.datastore.put(blockKey, cborg.encode(pinnedBlock), options)
    options.onProgress?.(new CustomProgressEvent<CID>('helia:pin:add', cid))
  }

  async * rm (cid: CID<unknown, number, number, Version>, options: RmOptions = {}): AsyncGenerator<CID, void, undefined> {
    const pinKey = toDSKey(cid)
    const buf = await this.datastore.get(pinKey, options)
    const pin = cborg.decode(buf)

    const walker = (options.walker ?? depthFirstWalker())({
      blockstore: this.blockstore,
      getCodec: this.getCodec
    })

    const isThisPin = isPinRoot(cid)

    for await (const node of walker.walk(cid, { ...options, depth: pin.depth })) {
      const childCid = node.block.cid
      await this.#updatePinnedBlock(childCid, (pinnedBlock): boolean => {
        // do not update pinned block if this block is not pinned by this CID
        if (!pinnedBlock.pinnedBy.some(isThisPin)) {
          return false
        }

        pinnedBlock.pinCount--
        pinnedBlock.pinnedBy = pinnedBlock.pinnedBy.filter(c => !isThisPin(c))
        return true
      }, {
        ...options,
        depth: pin.depth
      })

      yield childCid
    }

    // only delete the pin once every block is released, so an unpin that stops
    // partway through can be retried
    await this.datastore.delete(pinKey, options)
  }

  async * ls (options: LsOptions = {}): AsyncGenerator<Pin, void, undefined> {
    for await (const { key, value } of this.datastore.query({
      prefix: DATASTORE_PIN_PREFIX + (options.cid != null ? `${options.cid.toString(base36)}` : '')
    }, options)) {
      const cid = CID.parse(key.toString().substring(5), base36)
      const pin = cborg.decode(value)

      yield {
        cid,
        ...pin
      }
    }
  }

  async isPinned (cid: CID, options: IsPinnedOptions = {}): Promise<boolean> {
    const blockKey = new Key(`${DATASTORE_BLOCK_PREFIX}${DATASTORE_ENCODING.encode(cid.multihash.bytes)}`)

    return this.datastore.has(blockKey, options)
  }

  async get (cid: CID, options?: AbortOptions): Promise<Pin> {
    const pinKey = toDSKey(cid)
    const buf = await this.datastore.get(pinKey, options)

    return cborg.decode(buf)
  }

  async setMetadata (cid: CID, metadata: Record<string, string | number | boolean> | undefined, options?: AbortOptions): Promise<void> {
    const pinKey = toDSKey(cid)
    const buf = await this.datastore.get(pinKey, options)
    const pin: DatastorePin = cborg.decode(buf)

    pin.metadata = metadata ?? {}

    await this.datastore.put(pinKey, cborg.encode(pin), options)
  }
}
