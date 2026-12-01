<p align="center">
  <a href="https://github.com/ipfs/helia" title="Helia">
    <img src="https://raw.githubusercontent.com/ipfs/helia/main/assets/helia.png" alt="Helia logo" width="300" />
  </a>
</p>

# helia

[![ipfs.tech](https://img.shields.io/badge/project-IPFS-blue.svg?style=flat-square)](https://ipfs.tech)
[![Discuss](https://img.shields.io/discourse/https/discuss.ipfs.tech/posts.svg?style=flat-square)](https://discuss.ipfs.tech)
[![codecov](https://img.shields.io/codecov/c/github/ipfs/helia.svg?style=flat-square)](https://codecov.io/gh/ipfs/helia)
[![CI](https://img.shields.io/github/actions/workflow/status/ipfs/helia/main.yml?branch=main\&style=flat-square)](https://github.com/ipfs/helia/actions/workflows/main.yml?query=branch%3Amain)

> An implementation of IPFS in JavaScript

# About

<!--

!IMPORTANT!

Everything in this README between "# About" and "# Install" is automatically
generated and will be overwritten the next time the doc generator is run.

To make changes to this section, please update the @packageDocumentation section
of src/index.js or src/index.ts

To experiment with formatting, please run "npm run docs" from the root of this
repo and examine the changes made.

-->

Exports a `createHelia` function that returns an object that implements the Helia API.

Pass it to other modules like @helia/unixfs to make files available on the distributed web.

To create a node without `@helia/libp2p` or `@helia/bitswap`, and without
loading them, import `createHeliaLight` from `helia/light` instead. To add
your own libp2p node to it, use `withLibp2pLight` from `@helia/libp2p/light`.

## Example

```typescript
import { createHelia } from 'helia'
import { unixfs } from '@helia/unixfs'
import { CID } from 'multiformats/cid'

const helia = await createHelia()

const fs = unixfs(helia)
fs.cat(CID.parse('bafyFoo'))
```

## Example - Providing content

Adding blocks to a Helia node does not announce them to the network. To let
other peers discover that this node can supply a CID, provide it explicitly.

Provided CIDs are re-announced periodically for as long as the node is
running, until `helia.routing.cancelReprovide(cid)` is called or the block is
deleted from the blockstore.

```typescript
import { createHelia } from 'helia'
import { unixfs } from '@helia/unixfs'

const helia = await createHelia().start()
const fs = unixfs(helia)

const cid = await fs.addBytes(Uint8Array.from([0, 1, 2, 3]))

// announce the CID to the network so other peers can find this node as a
// provider, it will be re-provided periodically while the node is running
await helia.routing.provide(cid)

// stop re-providing the CID, existing provider records will expire from
// the network over time
await helia.routing.cancelReprovide(cid)
```

Other peers also need to be able to dial this node to fetch the blocks,
which is not always possible for nodes running in web browsers.

# Install

```console
$ npm i helia
```

## Browser `<script>` tag

Loading this module through a script tag will make its exports available as `Helia` in the global namespace.

```html
<script src="https://unpkg.com/helia/dist/index.min.js"></script>
```

# API Docs

- <https://ipfs.github.io/helia/modules/helia.html>

# License

Licensed under either of

- Apache 2.0, ([LICENSE-APACHE](https://github.com/ipfs/helia/blob/main/packages/helia/LICENSE-APACHE) / <http://www.apache.org/licenses/LICENSE-2.0>)
- MIT ([LICENSE-MIT](https://github.com/ipfs/helia/blob/main/packages/helia/LICENSE-MIT) / <http://opensource.org/licenses/MIT>)

# Contribute

Contributions welcome! Please check out [the issues](https://github.com/ipfs/helia/issues).

Also see our [contributing document](https://github.com/ipfs/community/blob/master/CONTRIBUTING_JS.md) for more information on how we work, and about contributing in general.

Please be aware that all interactions related to this repo are subject to the IPFS [Code of Conduct](https://github.com/ipfs/community/blob/master/code-of-conduct.md).

Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in the work by you, as defined in the Apache-2.0 license, shall be dual licensed as above, without any additional terms or conditions.

[![](https://cdn.rawgit.com/jbenet/contribute-ipfs-gif/master/img/contribute.gif)](https://github.com/ipfs/community/blob/master/CONTRIBUTING.md)
