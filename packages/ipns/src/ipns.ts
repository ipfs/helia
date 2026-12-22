import { CID } from 'multiformats/cid'
import { IPNSEntry } from './index.ts'
import { IPNSPublisher } from './ipns/publisher.ts'
import { IPNSRepublisher } from './ipns/republisher.ts'
import { IPNSResolver } from './ipns/resolver.ts'
import { localStore } from './local-store.ts'
import { heliaIPNSRouting } from './routing/helia.ts'
import { localStoreIPNSRouting } from './routing/local-store.ts'
import { ipnsSelector } from './selector.ts'
import { normalizeKey, normalizeKeyName, normalizeValue } from './utils.ts'
import { ipnsValidator } from './validator.ts'
import type { IPNSComponents, IPNS as IPNSInterface, IPNSOptions, IPNSPublishResult, PublishOptions, RepublishOptions, RepublishResult, IPNSResolveOptions, IPNSResolveResult, UnpublishOptions } from './index.ts'
import type { LocalStore } from './local-store.ts'
import type { IPNSRouting } from './routing/index.ts'
import type { PublicKey } from '@helia/interface'
import type { AbortOptions, Libp2p, Startable } from '@libp2p/interface'
import type { ValidateFn, SelectFn } from '@libp2p/kad-dht'
import type { MultihashDigest } from 'multiformats/hashes/interface'

export class IPNS implements IPNSInterface, Startable {
  public readonly routers: IPNSRouting[]
  private readonly publisher: IPNSPublisher
  private readonly republisher: IPNSRepublisher
  private readonly resolver: IPNSResolver
  private readonly localStore: LocalStore
  private readonly components: IPNSComponents
  private started: boolean

  constructor (components: IPNSComponents, init: IPNSOptions = {}) {
    this.localStore = localStore(components.datastore, components.logger.forComponent('helia:ipns:local-store'))
    this.components = components
    this.started = false

    this.routers = [
      localStoreIPNSRouting(this.localStore),
      heliaIPNSRouting(components.routing),
      ...(init.routers ?? [])
    ]

    this.publisher = new IPNSPublisher(components, {
      ...init,
      routers: this.routers,
      localStore: this.localStore
    })
    this.resolver = new IPNSResolver(components, {
      ...init,
      routers: this.routers,
      localStore: this.localStore
    })
    this.republisher = new IPNSRepublisher(components, {
      ...init,
      routers: this.routers,
      localStore: this.localStore
    })

    // configure the DHT and start republishing on Helia start
    components.events.addEventListener('start', () => {
      this.configureDHT()
      this.start()
    })
    // stop republishing on Helia stop
    components.events.addEventListener('stop', this.stop.bind(this))

    // Helia nodes built with @helia/libp2p only create libp2p when they start,
    // so reading it earlier throws. Configure the DHT now only if the node has
    // started. Components without a status are assumed to have libp2p ready
    // (or none at all) and are configured immediately
    if (components.status == null || components.status === 'started') {
      this.configureDHT()
    }

    // the 'start' event has already fired if Helia started before this was
    // created
    if (components.status === 'started') {
      this.start()
    }
  }

  start (): void {
    if (this.started) {
      return
    }

    this.started = true
    this.republisher.start()
  }

  stop (): void {
    if (!this.started) {
      return
    }

    this.started = false
    this.republisher.stop()
  }

  /**
   * Add the IPNS selector and validator to any kad-dht services so DHT
   * queries for IPNS records can select and validate them. Ones that are
   * already set, by an earlier start or by the kad-dht config, are kept
   */
  private configureDHT (): void {
    for (const component of Object.values(this.components)) {
      if (isLibp2p(component)) {
        for (const service of Object.values(component.services)) {
          if (isKadDHT(service)) {
            service.selectors.ipns ??= async (key: Uint8Array, values: Uint8Array[]): Promise<number> => {
              const records = values.map(buf => IPNSEntry.decode(buf))

              return ipnsSelector(key, records)
            }

            service.validators.ipns ??= async (key: Uint8Array, value: Uint8Array): Promise<void> => {
              await ipnsValidator(key, value, this.components.keychain)
            }
          }
        }
      }
    }
  }

  async publish (keyName: string, value: PublicKey | CID | MultihashDigest | string, options: PublishOptions = {}): Promise<IPNSPublishResult> {
    return this.publisher.publish(keyName, normalizeValue(value), options)
  }

  async * resolve (key: CID<unknown, 0x72> | PublicKey | MultihashDigest | string, options: IPNSResolveOptions = {}): AsyncGenerator<IPNSResolveResult> {
    const { digest } = normalizeKey(key)

    yield * this.resolver.resolve(digest, options)
  }

  async unpublish (keyName: CID<unknown, 0x72> | PublicKey | MultihashDigest | string, options?: UnpublishOptions): Promise<void> {
    keyName = normalizeKeyName(keyName)

    return this.publisher.unpublish(keyName, options)
  }

  async republish (keyName: CID<unknown, 0x72> | PublicKey | MultihashDigest | string, options: RepublishOptions = {}): Promise<RepublishResult> {
    const { digest } = normalizeKey(keyName)

    return this.republisher.republish(digest, options)
  }

  async import (key: CID<unknown, 0x72> | PublicKey | MultihashDigest | string, record: IPNSEntry | Uint8Array, options?: AbortOptions): Promise<void> {
    const { digest } = normalizeKey(key)

    return this.republisher.import(digest, record, options)
  }
}

function isLibp2p (obj?: any): obj is Libp2p {
  return obj?.services != null
}

function isKadDHT (obj?: any): obj is { validators: Record<string, ValidateFn>, selectors: Record<string, SelectFn> } {
  return obj?.validators != null && obj?.selectors != null
}
