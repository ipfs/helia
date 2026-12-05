import { generateKeyPair } from '@libp2p/crypto/keys'
import { start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { expect } from 'aegir/chai'
import { CID } from 'multiformats/cid'
import * as raw from 'multiformats/codecs/raw'
import { sha256 } from 'multiformats/hashes/sha2'
import pDefer from 'p-defer'
import Sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { WantType } from '../src/pb/message.ts'
import { cidToPrefix } from '../src/utils/cid-prefix.ts'
import { WantList } from '../src/want-list.ts'
import type { BitswapMessageEventDetail, Network } from '../src/network.ts'
import type { HasherLoader } from '@helia/interface'
import type { Connection, Libp2p } from '@libp2p/interface'
import type { StubbedInstance } from 'sinon-ts'

interface StubbedWantListComponents {
  network: StubbedInstance<Network>
  libp2p: StubbedInstance<Libp2p>
  getHasher: HasherLoader
}

describe('wantlist', () => {
  let wantList: WantList
  let components: StubbedWantListComponents

  beforeEach(async () => {
    components = {
      network: stubInterface<Network>(),
      libp2p: stubInterface<Libp2p>({
        metrics: undefined
      }),
      getHasher: Sinon.stub()
    }

    wantList = new WantList({
      ...components,
      logger: defaultLogger()
    })

    await start(wantList)
  })

  afterEach(async () => {
    await stop(wantList)
  })

  it('should add peers to peer list on connect', async () => {
    const peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    await wantList.peerConnected(peerId)

    expect(wantList.peers.has(peerId)).to.be.true()
  })

  it('should remove peers to peer list on disconnect', async () => {
    const peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    await wantList.peerConnected(peerId)

    expect(wantList.peers.has(peerId)).to.be.true()

    wantList.peerDisconnected(peerId)

    expect(wantList.peers.has(peerId)).to.be.false()
  })

  it('should want blocks', async () => {
    const cid = CID.parse('QmaQwYWpchozXhFv8nvxprECWBSCEppN9dfd2VQiJfRo3F')
    const peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    await wantList.peerConnected(peerId)

    components.network.sendMessage.withArgs(peerId)

    await expect(wantList.wantBlock(cid, {
      signal: AbortSignal.timeout(500)
    })).to.eventually.be.rejected
      .with.property('name', 'AbortError')

    const sentToPeer = components.network.sendMessage.getCall(0).args[0]
    expect(sentToPeer.toString()).equal(peerId.toString())

    const sentMessage = components.network.sendMessage.getCall(0).args[1]
    expect(sentMessage).to.have.property('full', false)
    expect([...sentMessage.wantlist.values()]).to.have.deep.nested.property('[0].cid', cid.bytes)
    expect([...sentMessage.wantlist.values()]).to.have.nested.property('[0].wantType', WantType.WantBlock)
    expect([...sentMessage.wantlist.values()]).to.have.nested.property('[0].cancel', false)
  })

  it('should resolve a want when a newly connected peer responds while an earlier send is in flight', async () => {
    const block = Uint8Array.from([0, 1, 2, 3, 4])
    const cid = CID.createV1(raw.code, await sha256.digest(block))
    const otherCid = CID.parse('QmaQwYWpchozXhFv8nvxprECWBSCEppN9dfd2VQiJfRo3F')
    const slowPeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    const newPeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    await wantList.peerConnected(slowPeer)

    // the send to the first peer does not finish until we say so
    const sendStarted = pDefer()
    const sendFinished = pDefer()
    components.network.sendMessage.withArgs(slowPeer).callsFake(async () => {
      sendStarted.resolve()
      await sendFinished.promise
    })

    // a want whose message is being sent
    const otherController = new AbortController()
    const otherWant = wantList.wantBlock(otherCid, {
      signal: otherController.signal
    })
    await sendStarted.promise

    // a second want, added while that send is in flight
    const want = wantList.wantBlock(cid, {
      signal: AbortSignal.timeout(500)
    })

    // a new peer connects and is sent the full wantlist, the second want included
    await wantList.peerConnected(newPeer)

    const fullWantlist = components.network.sendMessage.withArgs(newPeer).getCall(0).args[1]
    expect(fullWantlist).to.have.property('full', true)
    expect([...fullWantlist.wantlist.values()].map(entry => entry.cid)).to.deep.include(cid.bytes)

    // the new peer responds with the block before the first send has finished
    const blockReceived = pDefer()
    wantList.addEventListener('block', () => { blockReceived.resolve() }, { once: true })

    const onMessage = components.network.addEventListener.getCalls()
      .find(call => call.args[0] === 'bitswap:message')?.args[1] as (evt: CustomEvent<BitswapMessageEventDetail>) => void

    onMessage(new CustomEvent<BitswapMessageEventDetail>('bitswap:message', {
      detail: {
        peer: newPeer,
        connection: stubInterface<Connection>({
          remotePeer: newPeer
        }),
        message: {
          blocks: [{
            prefix: cidToPrefix(cid),
            data: block
          }],
          blockPresences: [],
          pendingBytes: 0
        }
      }
    }))
    await blockReceived.promise

    sendFinished.resolve()

    const result = await want
    expect(result.block).to.equalBytes(block)

    otherController.abort()
    await expect(otherWant).to.eventually.be.rejected
      .with.property('name', 'AbortError')
  })

  it('should not send session block wants to non-session peers', async () => {
    const cid = CID.parse('QmaQwYWpchozXhFv8nvxprECWBSCEppN9dfd2VQiJfRo3F')
    const sessionPeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    const nonSessionPeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    await wantList.peerConnected(sessionPeer)
    await wantList.peerConnected(nonSessionPeer)

    await expect(wantList.wantSessionBlock(cid, sessionPeer, {
      signal: AbortSignal.timeout(500)
    })).to.eventually.be.rejected
      .with.property('name', 'AbortError')

    expect(components.network.sendMessage.callCount).to.equal(1)

    const sentToPeer = components.network.sendMessage.getCall(0).args[0]
    expect(sentToPeer.toString()).equal(sessionPeer.toString())

    const sentMessage = components.network.sendMessage.getCall(0).args[1]
    expect(sentMessage).to.have.property('full', false)
    expect([...sentMessage.wantlist.values()]).to.have.deep.nested.property('[0].cid', cid.bytes)
    expect([...sentMessage.wantlist.values()]).to.have.nested.property('[0].wantType', WantType.WantBlock)
  })
})
