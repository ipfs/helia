# Changelog

## [7.2.2](https://github.com/ipfs/helia/compare/helia-v7.2.1...helia-v7.2.2) (2026-12-20)


### Bug Fixes

* pins.rm unpins blocks that other pins still need ([#1193](https://github.com/ipfs/helia/issues/1193)) ([8e8b075](https://github.com/ipfs/helia/commit/8e8b0752625203992794e741abde5a7cec7b019f))
* search for session providers using the session root ([#1186](https://github.com/ipfs/helia/issues/1186)) ([51a2ad9](https://github.com/ipfs/helia/commit/51a2ad9ff62323b39edc20386f3610c9de3afde1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.22 to ^4.0.23
    * @helia/http bumped from ^4.1.1 to ^4.1.2
    * @helia/interface bumped from ^7.1.2 to ^7.1.3
    * @helia/libp2p bumped from ^2.2.0 to ^2.2.1
    * @helia/utils bumped from ^3.0.8 to ^3.0.9

## [7.2.1](https://github.com/ipfs/helia/compare/helia-v7.2.0...helia-v7.2.1) (2026-12-10)


### Bug Fixes

* graph walkers leak unhandled rejections on missing blocks ([#1183](https://github.com/ipfs/helia/issues/1183)) ([a9b883c](https://github.com/ipfs/helia/commit/a9b883c177280b9c18ed4c1bec93b4751980431a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.21 to ^4.0.22
    * @helia/http bumped from ^4.1.0 to ^4.1.1
    * @helia/utils bumped from ^3.0.7 to ^3.0.8

## [7.2.0](https://github.com/ipfs/helia/compare/helia-v7.1.16...helia-v7.2.0) (2026-12-01)


### Features

* add helia/light and @helia/libp2p/light entry points ([#1155](https://github.com/ipfs/helia/issues/1155)) ([05d3e4c](https://github.com/ipfs/helia/commit/05d3e4cc71afad3b002adb36e5145dfb4ef079c0))


### Documentation

* explain providing content and persisting pins ([#1156](https://github.com/ipfs/helia/issues/1156)) ([4198860](https://github.com/ipfs/helia/commit/41988600d3328fdc61d7886718dcd177df0c142d))


### Dependencies

* bump @ipld/*, cborg, protons, @libp2p/webrtc and other majors ([#1164](https://github.com/ipfs/helia/issues/1164)) ([87a42bd](https://github.com/ipfs/helia/commit/87a42bd5ed705f356f74a45de3a3fcc6465c68bb))
* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.20 to ^4.0.21
    * @helia/http bumped from ^4.0.8 to ^4.1.0
    * @helia/libp2p bumped from ^2.1.5 to ^2.2.0
    * @helia/utils bumped from ^3.0.6 to ^3.0.7

## [7.1.16](https://github.com/ipfs/helia/compare/helia-v7.1.15...helia-v7.1.16) (2026-09-29)


### Bug Fixes

* filter blocks previously confirmed as not in the blockstore ([#1145](https://github.com/ipfs/helia/issues/1145)) ([bdbda7a](https://github.com/ipfs/helia/commit/bdbda7ae8c9755b039d595c481310c5fc6b890ef)), closes [#1144](https://github.com/ipfs/helia/issues/1144)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.19 to ^4.0.20
    * @helia/http bumped from ^4.0.7 to ^4.0.8
    * @helia/interface bumped from ^7.1.1 to ^7.1.2
    * @helia/libp2p bumped from ^2.1.4 to ^2.1.5
    * @helia/utils bumped from ^3.0.5 to ^3.0.6

## [7.1.15](https://github.com/ipfs/helia/compare/helia-v7.1.14...helia-v7.1.15) (2026-09-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.18 to ^4.0.19

## [7.1.14](https://github.com/ipfs/helia/compare/helia-v7.1.13...helia-v7.1.14) (2026-09-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.17 to ^4.0.18
    * @helia/http bumped from ^4.0.6 to ^4.0.7
    * @helia/libp2p bumped from ^2.1.3 to ^2.1.4

## [7.1.13](https://github.com/ipfs/helia/compare/helia-v7.1.12...helia-v7.1.13) (2026-09-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.16 to ^4.0.17

## [7.1.12](https://github.com/ipfs/helia/compare/helia-v7.1.11...helia-v7.1.12) (2026-09-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.15 to ^4.0.16

## [7.1.11](https://github.com/ipfs/helia/compare/helia-v7.1.10...helia-v7.1.11) (2026-09-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.14 to ^4.0.15

## [7.1.10](https://github.com/ipfs/helia/compare/helia-v7.1.9...helia-v7.1.10) (2026-08-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.13 to ^4.0.14
    * @helia/libp2p bumped from ^2.1.2 to ^2.1.3

## [7.1.9](https://github.com/ipfs/helia/compare/helia-v7.1.8...helia-v7.1.9) (2026-08-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.12 to ^4.0.13
    * @helia/libp2p bumped from ^2.1.1 to ^2.1.2

## [7.1.8](https://github.com/ipfs/helia/compare/helia-v7.1.7...helia-v7.1.8) (2026-08-21)


### Bug Fixes

* detect libp2p option type ([#1117](https://github.com/ipfs/helia/issues/1117)) ([dc9e15b](https://github.com/ipfs/helia/commit/dc9e15bc228bbfbc563fc2fd25dbb84224642455))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.11 to ^4.0.12
    * @helia/libp2p bumped from ^2.1.0 to ^2.1.1

## [7.1.7](https://github.com/ipfs/helia/compare/helia-v7.1.6...helia-v7.1.7) (2026-08-20)


### Bug Fixes

* allow passing libp2p, http, and bitswap options ([#1112](https://github.com/ipfs/helia/issues/1112)) ([cd1c4a7](https://github.com/ipfs/helia/commit/cd1c4a76d8ce790dcbcb494e32c37794723bbe69))

## [7.1.6](https://github.com/ipfs/helia/compare/helia-v7.1.5...helia-v7.1.6) (2026-08-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.10 to ^4.0.11
    * @helia/libp2p bumped from ^2.0.0 to ^2.1.0

## [7.1.5](https://github.com/ipfs/helia/compare/helia-v7.1.4...helia-v7.1.5) (2026-08-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.9 to ^4.0.10
    * @helia/libp2p bumped from ^1.0.8 to ^2.0.0

## [7.1.4](https://github.com/ipfs/helia/compare/helia-v7.1.3...helia-v7.1.4) (2026-08-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.8 to ^4.0.9

## [7.1.3](https://github.com/ipfs/helia/compare/helia-v7.1.2...helia-v7.1.3) (2026-07-31)


### Dependencies

* bump cborg from 5.1.11 to 6.1.1 ([#1095](https://github.com/ipfs/helia/issues/1095)) ([81d9624](https://github.com/ipfs/helia/commit/81d96244c432fa5ad8e121d2462f40c0dcd61531))
* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.7 to ^4.0.8
    * @helia/libp2p bumped from ^1.0.7 to ^1.0.8

## [7.1.2](https://github.com/ipfs/helia/compare/helia-v7.1.1...helia-v7.1.2) (2026-07-28)


### Bug Fixes

* do not evict fallback providers from session ([#1092](https://github.com/ipfs/helia/issues/1092)) ([f713369](https://github.com/ipfs/helia/commit/f713369d232dc9a09b1fbac5672e9053649a6579))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.6 to ^4.0.7
    * @helia/http bumped from ^4.0.5 to ^4.0.6
    * @helia/interface bumped from ^7.1.0 to ^7.1.1
    * @helia/libp2p bumped from ^1.0.6 to ^1.0.7
    * @helia/utils bumped from ^3.0.4 to ^3.0.5

## [7.1.1](https://github.com/ipfs/helia/compare/helia-v7.1.0...helia-v7.1.1) (2026-07-24)


### Bug Fixes

* always use fallback routers ([#1089](https://github.com/ipfs/helia/issues/1089)) ([f3e5d98](https://github.com/ipfs/helia/commit/f3e5d98d365c581b2eb62808932d93c38dc44008))

## [7.1.0](https://github.com/ipfs/helia/compare/helia-v7.0.5...helia-v7.1.0) (2026-07-10)


### Features

* add router capabilities for fallback routers ([#1084](https://github.com/ipfs/helia/issues/1084)) ([aea1416](https://github.com/ipfs/helia/commit/aea1416dda67a0d76e31efb9e75d0ec287fa63ea))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.5 to ^4.0.6
    * @helia/http bumped from ^4.0.4 to ^4.0.5
    * @helia/interface bumped from ^7.0.3 to ^7.1.0
    * @helia/libp2p bumped from ^1.0.5 to ^1.0.6
    * @helia/utils bumped from ^3.0.3 to ^3.0.4

## [7.0.5](https://github.com/ipfs/helia/compare/helia-v7.0.4...helia-v7.0.5) (2026-07-04)


### Bug Fixes

* abort routing operations ([#1079](https://github.com/ipfs/helia/issues/1079)) ([f4c49cc](https://github.com/ipfs/helia/commit/f4c49cc82ac5b6864df1d31977056e9639aa81fe))
* the routing is made up of routers ([da4aa40](https://github.com/ipfs/helia/commit/da4aa40a30b8958e7fd9dcb1a82f7133443cb9fb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.4 to ^4.0.5
    * @helia/http bumped from ^4.0.3 to ^4.0.4
    * @helia/interface bumped from ^7.0.2 to ^7.0.3
    * @helia/libp2p bumped from ^1.0.4 to ^1.0.5
    * @helia/utils bumped from ^3.0.2 to ^3.0.3

## [7.0.4](https://github.com/ipfs/helia/compare/helia-v7.0.3...helia-v7.0.4) (2026-07-03)


### Bug Fixes

* fall through to other routings ([#1075](https://github.com/ipfs/helia/issues/1075)) ([05d3bc8](https://github.com/ipfs/helia/commit/05d3bc8e8653dd032a8ec78761b53748b2fa0d88))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.3 to ^4.0.4
    * @helia/http bumped from ^4.0.2 to ^4.0.3
    * @helia/libp2p bumped from ^1.0.3 to ^1.0.4

## [7.0.3](https://github.com/ipfs/helia/compare/helia-v7.0.2...helia-v7.0.3) (2026-07-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.2 to ^4.0.3
    * @helia/libp2p bumped from ^1.0.2 to ^1.0.3

## [7.0.2](https://github.com/ipfs/helia/compare/helia-v7.0.1...helia-v7.0.2) (2026-07-02)


### Bug Fixes

* init added block brokers and routers ([#1068](https://github.com/ipfs/helia/issues/1068)) ([e488bd1](https://github.com/ipfs/helia/commit/e488bd17d755d108378d00ecbc6b6725490ff183))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.1 to ^4.0.2
    * @helia/http bumped from ^4.0.1 to ^4.0.2
    * @helia/interface bumped from ^7.0.1 to ^7.0.2
    * @helia/libp2p bumped from ^1.0.1 to ^1.0.2
    * @helia/utils bumped from ^3.0.1 to ^3.0.2

## [7.0.1](https://github.com/ipfs/helia/compare/helia-v7.0.0...helia-v7.0.1) (2026-07-02)


### Bug Fixes

* add value to ipns result and export util to create records ([#1065](https://github.com/ipfs/helia/issues/1065)) ([883ff05](https://github.com/ipfs/helia/commit/883ff053cefc4b9f7cf7fd6759bc79f68def9297))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^4.0.0 to ^4.0.1
    * @helia/http bumped from ^4.0.0 to ^4.0.1
    * @helia/interface bumped from ^7.0.0 to ^7.0.1
    * @helia/libp2p bumped from ^1.0.0 to ^1.0.1
    * @helia/utils bumped from ^3.0.0 to ^3.0.1

## [7.0.0](https://github.com/ipfs/helia/compare/helia-v6.1.4...helia-v7.0.0) (2026-06-29)


### ⚠ BREAKING CHANGES

* make libp2p optional ([#1049](https://github.com/ipfs/helia/issues/1049))
* `secp256k1` support has been removed from the default config, it must now be configured separately
* returned instances of `CID` and `MultihashDigest` come from the `multiformats@14.x.x` module

### Features

* add light constructor ([#1058](https://github.com/ipfs/helia/issues/1058)) ([16d805e](https://github.com/ipfs/helia/commit/16d805e18f8ebbe4f3c7b255c274e8b82f4d520b))
* keychain and configurable crypto ([#1041](https://github.com/ipfs/helia/issues/1041)) ([73a28ed](https://github.com/ipfs/helia/commit/73a28edaab2b1dcf056bfc9333cbebc811aa28db))
* make libp2p optional ([#1049](https://github.com/ipfs/helia/issues/1049)) ([4b2aea6](https://github.com/ipfs/helia/commit/4b2aea6f6111ba12590384f80c1bc18650ea5d8e))


### Bug Fixes

* update to multiformats@14.x.x ([#1039](https://github.com/ipfs/helia/issues/1039)) ([f6cc764](https://github.com/ipfs/helia/commit/f6cc7640840b77757c09d9463539b41e6ea33099))


### Dependencies

* bump aegir from 47.2.0 to 48.0.1 ([#1015](https://github.com/ipfs/helia/issues/1015)) ([ae98a4f](https://github.com/ipfs/helia/commit/ae98a4f4940310383c2a384cde64f99264326583))
* The following workspace dependencies were updated
  * dependencies
    * @helia/bitswap bumped from ^3.2.3 to ^4.0.0
    * @helia/http bumped from ^3.1.4 to ^4.0.0
    * @helia/interface bumped from ^6.2.1 to ^7.0.0
    * @helia/libp2p bumped from ^0.0.0 to ^1.0.0
    * @helia/utils bumped from ^2.5.2 to ^3.0.0

## [6.1.4](https://github.com/ipfs/helia/compare/helia-v6.1.3...helia-v6.1.4) (2026-04-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.2.3 to ^5.2.4
    * @helia/utils bumped from ^2.5.1 to ^2.5.2

## [6.1.3](https://github.com/ipfs/helia/compare/helia-v6.1.2...helia-v6.1.3) (2026-04-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.2.2 to ^5.2.3

## [6.1.2](https://github.com/ipfs/helia/compare/helia-v6.1.1...helia-v6.1.2) (2026-04-10)


### Bug Fixes

* add module-sync ([#1001](https://github.com/ipfs/helia/issues/1001)) ([ef5363e](https://github.com/ipfs/helia/commit/ef5363e834439ba1838a408639cb2d05d3ba6867))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.2.1 to ^5.2.2
    * @helia/interface bumped from ^6.2.0 to ^6.2.1
    * @helia/routers bumped from ^5.1.0 to ^5.1.1
    * @helia/utils bumped from ^2.5.0 to ^2.5.1

## [6.1.1](https://github.com/ipfs/helia/compare/helia-v6.1.0...helia-v6.1.1) (2026-04-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.2.0 to ^5.2.1

## [6.1.0](https://github.com/ipfs/helia/compare/helia-v6.0.22...helia-v6.1.0) (2026-04-08)


### Features

* emit standardized block broker events ([#995](https://github.com/ipfs/helia/issues/995)) ([397f2d8](https://github.com/ipfs/helia/commit/397f2d86cefd425178a67e70e8f338093d666fe9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.4 to ^5.2.0
    * @helia/interface bumped from ^6.1.1 to ^6.2.0
    * @helia/routers bumped from ^5.0.3 to ^5.1.0
    * @helia/utils bumped from ^2.4.2 to ^2.5.0

## [6.0.22](https://github.com/ipfs/helia/compare/helia-v6.0.21...helia-v6.0.22) (2026-03-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.3 to ^5.1.4

## [6.0.21](https://github.com/ipfs/helia/compare/helia-v6.0.20...helia-v6.0.21) (2026-03-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.2 to ^5.1.3

## [6.0.20](https://github.com/ipfs/helia/compare/helia-v6.0.19...helia-v6.0.20) (2026-02-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.1 to ^5.1.2
    * @helia/interface bumped from ^6.1.0 to ^6.1.1
    * @helia/routers bumped from ^5.0.2 to ^5.0.3
    * @helia/utils bumped from ^2.4.1 to ^2.4.2

## [6.0.19](https://github.com/ipfs/helia/compare/helia-v6.0.18...helia-v6.0.19) (2026-02-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.0 to ^5.1.1
    * @helia/utils bumped from ^2.4.0 to ^2.4.1

## [6.0.18](https://github.com/ipfs/helia/compare/helia-v6.0.17...helia-v6.0.18) (2026-02-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.15 to ^5.1.0
    * @helia/interface bumped from ^6.0.3 to ^6.1.0
    * @helia/routers bumped from ^5.0.1 to ^5.0.2
    * @helia/utils bumped from ^2.3.5 to ^2.4.0

## [6.0.17](https://github.com/ipfs/helia/compare/helia-v6.0.16...helia-v6.0.17) (2026-02-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.14 to ^5.0.15
    * @helia/interface bumped from ^6.0.2 to ^6.0.3
    * @helia/routers bumped from ^5.0.0 to ^5.0.1
    * @helia/utils bumped from ^2.3.4 to ^2.3.5

## [6.0.16](https://github.com/ipfs/helia/compare/helia-v6.0.15...helia-v6.0.16) (2026-01-16)


### Dependencies

* update delegated routing client to v6 ([#936](https://github.com/ipfs/helia/issues/936)) ([ec26650](https://github.com/ipfs/helia/commit/ec2665082163f3c87ff0f9d3b491295f5cdf49b0))
* The following workspace dependencies were updated
  * dependencies
    * @helia/routers bumped from ^4.0.6 to ^5.0.0

## [6.0.15](https://github.com/ipfs/helia/compare/helia-v6.0.14...helia-v6.0.15) (2026-01-15)


### Bug Fixes

* use non-deprecated factory function to create delegated client ([#934](https://github.com/ipfs/helia/issues/934)) ([20ba9cf](https://github.com/ipfs/helia/commit/20ba9cf6256961d2b664af0e8f48b5e9d009d834))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.13 to ^5.0.14
    * @helia/routers bumped from ^4.0.5 to ^4.0.6
    * @helia/utils bumped from ^2.3.3 to ^2.3.4

## [6.0.14](https://github.com/ipfs/helia/compare/helia-v6.0.13...helia-v6.0.14) (2025-12-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.12 to ^5.0.13
    * @helia/utils bumped from ^2.3.2 to ^2.3.3

## [6.0.13](https://github.com/ipfs/helia/compare/helia-v6.0.12...helia-v6.0.13) (2025-12-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.11 to ^5.0.12
    * @helia/utils bumped from ^2.3.1 to ^2.3.2

## [6.0.12](https://github.com/ipfs/helia/compare/helia-v6.0.11...helia-v6.0.12) (2025-12-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.10 to ^5.0.11
    * @helia/routers bumped from ^4.0.4 to ^4.0.5
    * @helia/utils bumped from ^2.3.0 to ^2.3.1

## [6.0.11](https://github.com/ipfs/helia/compare/helia-v6.0.10...helia-v6.0.11) (2025-11-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.9 to ^5.0.10
    * @helia/utils bumped from ^2.2.5 to ^2.3.0

## [6.0.10](https://github.com/ipfs/helia/compare/helia-v6.0.9...helia-v6.0.10) (2025-11-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.8 to ^5.0.9
    * @helia/utils bumped from ^2.2.4 to ^2.2.5

## [6.0.9](https://github.com/ipfs/helia/compare/helia-v6.0.8...helia-v6.0.9) (2025-11-13)


### Bug Fixes

* allow routings to use helia components ([#900](https://github.com/ipfs/helia/issues/900)) ([cc90a4d](https://github.com/ipfs/helia/commit/cc90a4db91a44c0fedc2cb8a49da9b3349418815))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.7 to ^5.0.8
    * @helia/routers bumped from ^4.0.3 to ^4.0.4
    * @helia/utils bumped from ^2.2.3 to ^2.2.4

## [6.0.8](https://github.com/ipfs/helia/compare/helia-v6.0.7...helia-v6.0.8) (2025-10-29)


### Bug Fixes

* use libp2p provider routing field ([#889](https://github.com/ipfs/helia/issues/889)) ([d4d97b8](https://github.com/ipfs/helia/commit/d4d97b83f76be7e3b480052467408839f808e230))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.6 to ^5.0.7
    * @helia/interface bumped from ^6.0.1 to ^6.0.2
    * @helia/routers bumped from ^4.0.2 to ^4.0.3
    * @helia/utils bumped from ^2.2.2 to ^2.2.3

## [6.0.7](https://github.com/ipfs/helia/compare/helia-v6.0.6...helia-v6.0.7) (2025-10-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.5 to ^5.0.6
    * @helia/interface bumped from ^6.0.0 to ^6.0.1
    * @helia/routers bumped from ^4.0.1 to ^4.0.2
    * @helia/utils bumped from ^2.2.1 to ^2.2.2

## [6.0.6](https://github.com/ipfs/helia/compare/helia-v6.0.5...helia-v6.0.6) (2025-10-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.4 to ^5.0.5
    * @helia/utils bumped from ^2.2.0 to ^2.2.1

## [6.0.5](https://github.com/ipfs/helia/compare/helia-v6.0.4...helia-v6.0.5) (2025-10-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.3 to ^5.0.4
    * @helia/utils bumped from ^2.1.1 to ^2.2.0

## [6.0.4](https://github.com/ipfs/helia/compare/helia-v6.0.3...helia-v6.0.4) (2025-10-17)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.2 to ^5.0.3
    * @helia/utils bumped from ^2.1.0 to ^2.1.1

## [6.0.3](https://github.com/ipfs/helia/compare/helia-v6.0.2...helia-v6.0.3) (2025-10-17)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.1 to ^5.0.2
    * @helia/utils bumped from ^2.0.1 to ^2.1.0

## [6.0.2](https://github.com/ipfs/helia/compare/helia-v6.0.1...helia-v6.0.2) (2025-10-14)


### Dependencies

* bump @helia/delegated-routing-v1-http-api-client to 5.0.0 ([#866](https://github.com/ipfs/helia/issues/866)) ([354db66](https://github.com/ipfs/helia/commit/354db660fe7bd571308b2d3bfe52fc9361ea34b0))
* The following workspace dependencies were updated
  * dependencies
    * @helia/routers bumped from ^4.0.0 to ^4.0.1

## [6.0.1](https://github.com/ipfs/helia/compare/helia-v6.0.0...helia-v6.0.1) (2025-10-09)


### Bug Fixes

* enforce maximum identity hash size ([#865](https://github.com/ipfs/helia/issues/865)) ([d9051cd](https://github.com/ipfs/helia/commit/d9051cdc2fd19ab7def32d195b5798b27d85a078)), closes [#846](https://github.com/ipfs/helia/issues/846)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.0 to ^5.0.1
    * @helia/utils bumped from ^2.0.0 to ^2.0.1

## [6.0.0](https://github.com/ipfs/helia/compare/helia-v5.5.1...helia-v6.0.0) (2025-10-09)


### ⚠ BREAKING CHANGES

* use `Helia` interface instead of `HeliaLibp2p`
* uses libp2p v3 and updated block/data stores

### Features

* update to libp2p@v3 and latest data/block stores ([#856](https://github.com/ipfs/helia/issues/856)) ([34d3ecd](https://github.com/ipfs/helia/commit/34d3ecd76c8424387c57221000e226f08ccd1d1e))


### Bug Fixes

* remove deprecated HeliaLibp2p interace ([#862](https://github.com/ipfs/helia/issues/862)) ([061f3cd](https://github.com/ipfs/helia/commit/061f3cdb6d47b2962617da2a3f83857000c58f80))


### Documentation

* update jsdocs ([e502d45](https://github.com/ipfs/helia/commit/e502d45fe328580c3b4f1033a5893db95088d27c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.4 to ^5.0.0
    * @helia/interface bumped from ^5.4.0 to ^6.0.0
    * @helia/routers bumped from ^3.1.3 to ^4.0.0
    * @helia/utils bumped from ^1.4.0 to ^2.0.0

## [5.5.1](https://github.com/ipfs/helia/compare/helia-v5.5.0...helia-v5.5.1) (2025-07-31)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.3 to ^4.2.4

## [5.5.0](https://github.com/ipfs/helia/compare/helia-v5.4.2...helia-v5.5.0) (2025-07-22)


### Features

* add libp2p to @helia/http ([#826](https://github.com/ipfs/helia/issues/826)) ([235e5c4](https://github.com/ipfs/helia/commit/235e5c4093a51bda1e0331f9dd26754f601b582c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.2 to ^4.2.3
    * @helia/interface bumped from ^5.3.2 to ^5.4.0
    * @helia/routers bumped from ^3.1.2 to ^3.1.3
    * @helia/utils bumped from ^1.3.2 to ^1.4.0

## [5.4.2](https://github.com/ipfs/helia/compare/helia-v5.4.1...helia-v5.4.2) (2025-05-20)


### Dependencies

* update aegir to 47.x.x ([#804](https://github.com/ipfs/helia/issues/804)) ([60fbbc2](https://github.com/ipfs/helia/commit/60fbbc2eb08e023e2eac02ae0e89ed143d715084))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.1 to ^4.2.2
    * @helia/interface bumped from ^5.3.1 to ^5.3.2
    * @helia/routers bumped from ^3.1.1 to ^3.1.2
    * @helia/utils bumped from ^1.3.1 to ^1.3.2

## [5.4.1](https://github.com/ipfs/helia/compare/helia-v5.4.0...helia-v5.4.1) (2025-05-13)


### Dependencies

* update all deps ([#792](https://github.com/ipfs/helia/issues/792)) ([d43efc7](https://github.com/ipfs/helia/commit/d43efc7bdfff34071a8e4e22e01f659fbac0b78e))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.0 to ^4.2.1
    * @helia/interface bumped from ^5.3.0 to ^5.3.1
    * @helia/routers bumped from ^3.1.0 to ^3.1.1
    * @helia/utils bumped from ^1.3.0 to ^1.3.1

## [5.4.0](https://github.com/ipfs/helia/compare/helia-v5.3.0...helia-v5.4.0) (2025-05-13)


### Features

* export default helia config ([#783](https://github.com/ipfs/helia/issues/783)) ([ae67092](https://github.com/ipfs/helia/commit/ae670928a7aeb023d7f3d6aa41bcf9f23a413cdf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.1.0 to ^4.2.0
    * @helia/interface bumped from ^5.2.1 to ^5.3.0
    * @helia/routers bumped from ^3.0.1 to ^3.1.0
    * @helia/utils bumped from ^1.2.2 to ^1.3.0

## [5.3.0](https://github.com/ipfs/helia/compare/helia-v5.2.1...helia-v5.3.0) (2025-03-13)


### Features

* add WebRTC-Direct listener ([#741](https://github.com/ipfs/helia/issues/741)) ([deb9165](https://github.com/ipfs/helia/commit/deb9165efe92ce9590c400955c073625eb358bb6))


### Documentation

* add spell checker to ci ([#743](https://github.com/ipfs/helia/issues/743)) ([45ca6bc](https://github.com/ipfs/helia/commit/45ca6bc70b1644028500101044595fa0e2199b07))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.4 to ^4.1.0
    * @helia/interface bumped from ^5.2.0 to ^5.2.1
    * @helia/routers bumped from ^3.0.0 to ^3.0.1
    * @helia/utils bumped from ^1.2.1 to ^1.2.2

## [5.2.1](https://github.com/ipfs/helia/compare/helia-v5.2.0...helia-v5.2.1) (2025-02-10)


### Bug Fixes

* update libp2p deps, send user agent with auto-tls ([#736](https://github.com/ipfs/helia/issues/736)) ([c015793](https://github.com/ipfs/helia/commit/c01579393ddd622352d0d0179c67adaf5ccc4c8f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.3 to ^4.0.4
    * @helia/utils bumped from ^1.2.0 to ^1.2.1

## [5.2.0](https://github.com/ipfs/helia/compare/helia-v5.1.1...helia-v5.2.0) (2025-01-14)


### Features

* add auto-tls support ([#716](https://github.com/ipfs/helia/issues/716)) ([e45e1de](https://github.com/ipfs/helia/commit/e45e1dea40120b993f009f8fbb81a9737742196c))


### Bug Fixes

* use @libp2p/config to load private key from keystore ([#714](https://github.com/ipfs/helia/issues/714)) ([b4f9d4f](https://github.com/ipfs/helia/commit/b4f9d4fc234cc66e9cdf444900e365b1c63b9920))


### Dependencies

* bump the helia-deps group across 2 directories with 1 update ([#717](https://github.com/ipfs/helia/issues/717)) ([1c8583c](https://github.com/ipfs/helia/commit/1c8583c89bbf47bfbe10636a9e226aabb61e20da))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.2 to ^4.0.3
    * @helia/interface bumped from ^5.1.0 to ^5.2.0
    * @helia/routers bumped from ^2.2.0 to ^3.0.0
    * @helia/utils bumped from ^1.1.0 to ^1.2.0

## [5.1.1](https://github.com/ipfs/helia/compare/helia-v5.1.0...helia-v5.1.1) (2024-11-18)


### Bug Fixes

* add tls to default delegated routing filters ([#670](https://github.com/ipfs/helia/issues/670)) ([aecac3d](https://github.com/ipfs/helia/commit/aecac3d92cbd22a7331afee8e6f87ef31a9f7d95))
* remove webtransport from default transports ([#674](https://github.com/ipfs/helia/issues/674)) ([1aa6c8d](https://github.com/ipfs/helia/commit/1aa6c8d93edb779d2e5668081fb847314b2e2c79))


### Dependencies

* bump aegir from 44.1.4 to 45.0.1 ([#669](https://github.com/ipfs/helia/issues/669)) ([e58e49c](https://github.com/ipfs/helia/commit/e58e49c6aed8ea9d1e9851435a25e33fdbee3781))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.1 to ^4.0.2
    * @helia/interface bumped from ^5.0.0 to ^5.1.0
    * @helia/routers bumped from ^2.1.0 to ^2.2.0
    * @helia/utils bumped from ^1.0.1 to ^1.1.0

## [5.1.0](https://github.com/ipfs/helia/compare/helia-v5.0.1...helia-v5.1.0) (2024-10-23)


### Features

* enable filtering in delegated routing client ([#651](https://github.com/ipfs/helia/issues/651)) ([23ebae1](https://github.com/ipfs/helia/commit/23ebae1072fbbda371ee1d68efb5ecd25d6e339e))


### Bug Fixes

* add va1 bootstrapper ([#649](https://github.com/ipfs/helia/issues/649)) ([460853f](https://github.com/ipfs/helia/commit/460853f915661c794e52299529bda41a893f7b5b))


### Dependencies

* update @libp2p/circuit-relay-v2 to 3.x.x ([#661](https://github.com/ipfs/helia/issues/661)) ([0238ed4](https://github.com/ipfs/helia/commit/0238ed47a63a4f51f66010c50659e6f892b212b5))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.0 to ^4.0.1
    * @helia/routers bumped from ^2.0.0 to ^2.1.0
    * @helia/utils bumped from ^1.0.0 to ^1.0.1

## [5.0.1](https://github.com/ipfs/helia/compare/helia-v5.0.0...helia-v5.0.1) (2024-10-16)


### Bug Fixes

* respect routers config in helia constructor ([#652](https://github.com/ipfs/helia/issues/652)) ([1b2934b](https://github.com/ipfs/helia/commit/1b2934b313800fdb0c9684fe203f44471769eb17))

## [5.0.0](https://github.com/ipfs/helia/compare/helia-v4.2.6...helia-v5.0.0) (2024-10-07)


### ⚠ BREAKING CHANGES

* helia now uses libp2p@2.x.x

### Bug Fixes

* add doc-check script and export types used by functions ([#637](https://github.com/ipfs/helia/issues/637)) ([4f14996](https://github.com/ipfs/helia/commit/4f14996a9b976f2b60f4c8fe52a4fd1632420749))
* remove delegated routing api client patch ([#632](https://github.com/ipfs/helia/issues/632)) ([9de08ef](https://github.com/ipfs/helia/commit/9de08ef9c1cbdb723f524672f67574bf1dbed937))
* update to libp2p@2.x.x ([#630](https://github.com/ipfs/helia/issues/630)) ([ec8bf66](https://github.com/ipfs/helia/commit/ec8bf66dd870b42d6e5ef2b41706102397e0d39a))


### Dependencies

* update kad-dht to 14.0.0 ([#648](https://github.com/ipfs/helia/issues/648)) ([60d8c8a](https://github.com/ipfs/helia/commit/60d8c8a9ff2104302d1c87bcf39258f1da33cd45))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.4 to ^4.0.0
    * @helia/interface bumped from ^4.3.1 to ^5.0.0
    * @helia/routers bumped from ^1.1.1 to ^2.0.0
    * @helia/utils bumped from ^0.3.3 to ^1.0.0

## [4.2.6](https://github.com/ipfs/helia/compare/helia-v4.2.5...helia-v4.2.6) (2024-09-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.3 to ^3.0.4

## [4.2.5](https://github.com/ipfs/helia/compare/helia-v4.2.4...helia-v4.2.5) (2024-07-31)


### Bug Fixes

* update js-libp2p types ([#570](https://github.com/ipfs/helia/issues/570)) ([b4877b5](https://github.com/ipfs/helia/commit/b4877b5b768895684be90a26f4303ae65fc209e7))


### Documentation

* fix grammar - it's -&gt; its ([#565](https://github.com/ipfs/helia/issues/565)) ([155e24d](https://github.com/ipfs/helia/commit/155e24db8c06c33972895d702a656e0c2996f3d9))


### Dependencies

* bump aegir from 42.2.11 to 43.0.1 ([#552](https://github.com/ipfs/helia/issues/552)) ([74ccc92](https://github.com/ipfs/helia/commit/74ccc92793a6d0bb4bee714d9fe4fa4183aa4ee8))
* bump aegir from 43.0.3 to 44.0.1 ([#569](https://github.com/ipfs/helia/issues/569)) ([6952f05](https://github.com/ipfs/helia/commit/6952f05357844e5aa3dffb2afaf261df06b9b7c1))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.2 to ^3.0.3
    * @helia/interface bumped from ^4.3.0 to ^4.3.1
    * @helia/routers bumped from ^1.1.0 to ^1.1.1
    * @helia/utils bumped from ^0.3.2 to ^0.3.3

## [4.2.4](https://github.com/ipfs/helia/compare/helia-v4.2.3...helia-v4.2.4) (2024-06-18)


### Bug Fixes

* update circuit relay server args ([#561](https://github.com/ipfs/helia/issues/561)) ([3577d3d](https://github.com/ipfs/helia/commit/3577d3d106e255ff0d2a1d47a197f04632b903ec))

## [4.2.3](https://github.com/ipfs/helia/compare/helia-v4.2.2...helia-v4.2.3) (2024-05-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.1 to ^3.0.2
    * @helia/utils bumped from ^0.3.1 to ^0.3.2

## [4.2.2](https://github.com/ipfs/helia/compare/helia-v4.2.1...helia-v4.2.2) (2024-05-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.0 to ^3.0.1
    * @helia/utils bumped from ^0.3.0 to ^0.3.1

## [4.2.1](https://github.com/ipfs/helia/compare/helia-v4.2.0...helia-v4.2.1) (2024-05-02)


### Dependencies

* bump @libp2p/identify from 1.0.21 to 2.0.0 ([#528](https://github.com/ipfs/helia/issues/528)) ([9fa2427](https://github.com/ipfs/helia/commit/9fa2427fece28a4b4dc0980ae65480ff002a2bc6))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.1.2 to ^3.0.0

## [4.2.0](https://github.com/ipfs/helia/compare/helia-v4.1.2...helia-v4.2.0) (2024-05-01)


### Features

* add metrics property to helia interface ([#512](https://github.com/ipfs/helia/issues/512)) ([f7f71bb](https://github.com/ipfs/helia/commit/f7f71bb20ab0b4efbe802be5af1189e76153b826))


### Bug Fixes

* http blockbroker loads gateways from routing ([#519](https://github.com/ipfs/helia/issues/519)) ([6a62d1c](https://github.com/ipfs/helia/commit/6a62d1c8dcfadead0498d0bb59958837dc204c91))
* remove rust bootstrapper ([#523](https://github.com/ipfs/helia/issues/523)) ([fa9bd4b](https://github.com/ipfs/helia/commit/fa9bd4b53702f3ae71b76a46549535b63629d820))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.1.1 to ^2.1.2
    * @helia/interface bumped from ^4.2.0 to ^4.3.0
    * @helia/routers bumped from ^1.0.3 to ^1.1.0
    * @helia/utils bumped from ^0.2.0 to ^0.3.0

## [4.1.2](https://github.com/ipfs/helia/compare/helia-v4.1.1...helia-v4.1.2) (2024-04-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.1.0 to ^2.1.1

## [4.1.1](https://github.com/ipfs/helia/compare/helia-v4.1.0...helia-v4.1.1) (2024-04-15)


### Bug Fixes

* add sideEffects: false to package.json ([#485](https://github.com/ipfs/helia/issues/485)) ([8c45267](https://github.com/ipfs/helia/commit/8c45267a474ab10b2faadfebdab33cfe446e8c03))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.0.3 to ^2.1.0
    * @helia/interface bumped from ^4.1.0 to ^4.2.0
    * @helia/routers bumped from ^1.0.2 to ^1.0.3
    * @helia/utils bumped from ^0.1.0 to ^0.2.0

## [4.1.0](https://github.com/ipfs/helia/compare/helia-v4.0.2...helia-v4.1.0) (2024-03-14)


### Features

* expose .dns property on @helia/interface ([#465](https://github.com/ipfs/helia/issues/465)) ([8c9bb7d](https://github.com/ipfs/helia/commit/8c9bb7d224a1b786cba1fba18bffe07001a3b95d))


### Bug Fixes

* helia init should extend base helia init ([#464](https://github.com/ipfs/helia/issues/464)) ([a64e5de](https://github.com/ipfs/helia/commit/a64e5de937fbbade035657a18e07bcad4de0a53f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.0.2 to ^2.0.3
    * @helia/interface bumped from ^4.0.1 to ^4.1.0
    * @helia/routers bumped from ^1.0.1 to ^1.0.2
    * @helia/utils bumped from ^0.0.2 to ^0.1.0

## [4.0.2](https://github.com/ipfs/helia/compare/helia-v4.0.1...helia-v4.0.2) (2024-02-28)


### Bug Fixes

* support reading identity cids ([#429](https://github.com/ipfs/helia/issues/429)) ([98308f7](https://github.com/ipfs/helia/commit/98308f77488b8196b2d18f78f05ecd2d37456834))
* update project deps and docs ([77e34fc](https://github.com/ipfs/helia/commit/77e34fc115cbfb82585fd954bcf389ecebf655bc))


### Dependencies

* update libp2p patch versions ([917a1bc](https://github.com/ipfs/helia/commit/917a1bceb9e9b56428a15dc3377a963f06affd12))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.0.1 to ^2.0.2
    * @helia/interface bumped from ^4.0.0 to ^4.0.1
    * @helia/routers bumped from ^1.0.0 to ^1.0.1
    * @helia/utils bumped from ^0.0.1 to ^0.0.2

## [4.0.0](https://github.com/ipfs/helia/compare/helia-v3.0.1...helia-v4.0.0) (2024-01-24)


### ⚠ BREAKING CHANGES

* remove gossipsub from default libp2p services ([#401](https://github.com/ipfs/helia/issues/401))
* the `libp2p` property has been removed from the `Helia` interface in `@helia/interface` - it is still present on the return type of `createHelia` from the `helia` module

### Features

* add @helia/http to monorepo ([#372](https://github.com/ipfs/helia/issues/372)) ([76220cd](https://github.com/ipfs/helia/commit/76220cd5adf45af7fa61fd0a1321de4722b744d6))


### Bug Fixes

* add a test for reading the peer id from the datastore ([#397](https://github.com/ipfs/helia/issues/397)) ([4836d52](https://github.com/ipfs/helia/commit/4836d52bf721bc0c3e5920ebd0a05186fb19c6c6))
* ignore libp2p start param in helia factory ([#382](https://github.com/ipfs/helia/issues/382)) ([c8d2fac](https://github.com/ipfs/helia/commit/c8d2fac002ef73fc3eba83914de12d2e73074c64)), closes [#344](https://github.com/ipfs/helia/issues/344)
* remove gossipsub from default libp2p services ([#401](https://github.com/ipfs/helia/issues/401)) ([99c94f4](https://github.com/ipfs/helia/commit/99c94f4b85c4ed826a6195207e3545cbbc87a6d1))
* update ipns module to v9 and fix double verification of records ([#396](https://github.com/ipfs/helia/issues/396)) ([f2853f8](https://github.com/ipfs/helia/commit/f2853f8bd5bdcee8ab7a685355b0be47f29620e0))


### Dependencies

* bump @chainsafe/libp2p-noise from 14.1.0 to 15.0.0 ([#393](https://github.com/ipfs/helia/issues/393)) ([4943c5b](https://github.com/ipfs/helia/commit/4943c5b7e8779bc326ee156b1d80152225189343))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^1.0.0 to ^2.0.0
    * @helia/interface bumped from ^3.0.1 to ^4.0.0
    * @helia/routers bumped from ^0.0.0 to ^1.0.0
    * @helia/utils bumped from ^0.0.0 to ^0.0.1

## [3.0.1](https://github.com/ipfs/helia/compare/helia-v3.0.0...helia-v3.0.1) (2024-01-09)


### Bug Fixes

* create @helia/block-brokers package ([#341](https://github.com/ipfs/helia/issues/341)) ([#342](https://github.com/ipfs/helia/issues/342)) ([2979147](https://github.com/ipfs/helia/commit/297914756fa06dc0c28890a2654d1159d16689c2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ~0.0.0 to ~1.0.0
    * @helia/interface bumped from ^3.0.0 to ^3.0.1

## [3.0.0](https://github.com/ipfs/helia/compare/helia-v2.1.0...helia-v3.0.0) (2024-01-07)


### ⚠ BREAKING CHANGES

* `helia.pin.add` and `helia.pin.rm` now return `AsyncGenerator<CID>`
* The libp2p API has changed in a couple of places - please see the [upgrade guide](https://github.com/libp2p/js-libp2p/blob/main/doc/migrations/v0.46-v1.0.0.md)

### deps

* updates to libp2p v1 ([#320](https://github.com/ipfs/helia/issues/320)) ([635d7a2](https://github.com/ipfs/helia/commit/635d7a2938111ccc53f8defbd9b8f8f8ea3e8e6a))


### Features

* iterable pinning ([#231](https://github.com/ipfs/helia/issues/231)) ([c15c774](https://github.com/ipfs/helia/commit/c15c7749294d3d4aea5aef70544d088250336798))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/interface bumped from ^2.1.0 to ^3.0.0

## [2.1.0](https://www.github.com/ipfs/helia/compare/helia-v2.0.3...helia-v2.1.0) (2023-11-06)


### Features

* configurable block brokers ([#280](https://www.github.com/ipfs/helia/issues/280)) ([0749cbf](https://www.github.com/ipfs/helia/commit/0749cbf99745ea6ab4363f1b5d635634ca0ddcfa))
* GatewayBlockBroker prioritizes & tries all gateways ([#281](https://www.github.com/ipfs/helia/issues/281)) ([9bad21b](https://www.github.com/ipfs/helia/commit/9bad21bd59fe6d1ba4a137db5a46bd2ead5238c3))
* use trustless-gateway.link by default ([#299](https://www.github.com/ipfs/helia/issues/299)) ([bf11efa](https://www.github.com/ipfs/helia/commit/bf11efa4875f3b8f844511d70122983fc46b4f88))


### Bug Fixes

* listen on ip6 addresses ([#271](https://www.github.com/ipfs/helia/issues/271)) ([7ef5e79](https://www.github.com/ipfs/helia/commit/7ef5e79620f043522ff0dacc260af1fe83e5d77e))
* remove trustless-gateway.link ([#301](https://www.github.com/ipfs/helia/issues/301)) ([0343725](https://www.github.com/ipfs/helia/commit/03437255213b14f5931aed91e8555d7fb7f92926))
* replace IPNI gateway with delegated routing client ([#297](https://www.github.com/ipfs/helia/issues/297)) ([57d580d](https://www.github.com/ipfs/helia/commit/57d580da26c5e28852cc9fe4d0d80adb36699ece))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/interface bumped from ^2.0.0 to ^2.1.0

### [2.0.3](https://www.github.com/ipfs/helia/compare/helia-v2.0.2...helia-v2.0.3) (2023-09-18)


### Bug Fixes

* export libp2p service return type ([#263](https://www.github.com/ipfs/helia/issues/263)) ([76769cf](https://www.github.com/ipfs/helia/commit/76769cf33e06746f998b4f16b52d3e2a6a7a20a8))
* try circuit relay transport first ([#267](https://www.github.com/ipfs/helia/issues/267)) ([d5e9c3c](https://www.github.com/ipfs/helia/commit/d5e9c3c45c8dc3e63969105b785f6a836820a1f8))
* update attempt to add helia to identify agent version ([#268](https://www.github.com/ipfs/helia/issues/268)) ([6dc7d55](https://www.github.com/ipfs/helia/commit/6dc7d55cd3099785417a7a2c99db755e856bd59a))

### [2.0.2](https://www.github.com/ipfs/helia/compare/helia-v2.0.1...helia-v2.0.2) (2023-09-14)


### Bug Fixes

* add dag walker for json codec ([#247](https://www.github.com/ipfs/helia/issues/247)) ([5c4b570](https://www.github.com/ipfs/helia/commit/5c4b5709e6b98de5efc9bed388942e367f5874e7)), closes [#246](https://www.github.com/ipfs/helia/issues/246)

### [2.0.1](https://www.github.com/ipfs/helia/compare/helia-v2.0.0...helia-v2.0.1) (2023-08-16)


### Bug Fixes

* enable dcutr by default ([#239](https://www.github.com/ipfs/helia/issues/239)) ([7431f09](https://www.github.com/ipfs/helia/commit/7431f09aef332dc142a5f7c2c59c9410e4529a92))

## [2.0.0](https://www.github.com/ipfs/helia/compare/helia-v1.3.12...helia-v2.0.0) (2023-08-16)


### ⚠ BREAKING CHANGES

* libp2p has been updated to 0.46.x

### Features

* re-export types from @helia/interface ([#232](https://www.github.com/ipfs/helia/issues/232)) ([09c1e47](https://www.github.com/ipfs/helia/commit/09c1e4787a506d34a00d9ce7852d73471d47db1b))

### Dependencies

* bump @libp2p/ipni-content-routing from 1.0.2 to 2.0.0 ([#227](https://www.github.com/ipfs/helia/issues/227)) ([a33cb3e](https://www.github.com/ipfs/helia/commit/a33cb3ef2dd21a55b598f206e8d4295935ea2bcc))
* update libp2p to 0.46.x ([#215](https://www.github.com/ipfs/helia/issues/215)) ([65b68f0](https://www.github.com/ipfs/helia/commit/65b68f071d04d2f6f0fcf35938b146706b1a3cd0))
* update sibling dependencies ([07847bb](https://www.github.com/ipfs/helia/commit/07847bb60b9ebd26497080373e45871abb4b82dd))

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/interface bumped from ^1.0.0 to ^2.0.0

## [1.3.12](https://github.com/ipfs/helia/compare/helia-v1.3.11...helia-v1.3.12) (2023-08-05)


### Dependencies

* **dev:** bump aegir from 39.0.13 to 40.0.8 ([#198](https://github.com/ipfs/helia/issues/198)) ([4d75ecf](https://github.com/ipfs/helia/commit/4d75ecffb79e5177da35d3106e42dac7bc63153a))
* update sibling dependencies ([beb10b5](https://github.com/ipfs/helia/commit/beb10b5590d66d1d5bef9b5e890b888263df2c92))

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.0.0 to ^2.0.1

## [1.3.11](https://github.com/ipfs/helia/compare/helia-v1.3.10...helia-v1.3.11) (2023-08-04)


### Dependencies

* update sibling dependencies ([aa249bc](https://github.com/ipfs/helia/commit/aa249bca021ca513c7847331970219e4a36dee97))

## [1.3.10](https://github.com/ipfs/helia/compare/helia-v1.3.9...helia-v1.3.10) (2023-08-04)


### Dependencies

* update sibling dependencies ([89df3fe](https://github.com/ipfs/helia/commit/89df3fe803daa3228290bef105ce5d0b769dc3a0))

## [1.3.9](https://github.com/ipfs/helia/compare/helia-v1.3.8...helia-v1.3.9) (2023-08-01)


### Dependencies

* update sibling dependencies ([0970da7](https://github.com/ipfs/helia/commit/0970da79e974a4c172e8fdfb7c207d5ba8152a83))

## [1.3.8](https://github.com/ipfs/helia/compare/helia-v1.3.7...helia-v1.3.8) (2023-07-14)


### Dependencies

* update sibling dependencies ([5850e51](https://github.com/ipfs/helia/commit/5850e513c486f6d20e23c04936bbf843653cb5e4))

## [1.3.7](https://github.com/ipfs/helia/compare/helia-v1.3.6...helia-v1.3.7) (2023-07-11)


### Dependencies

* update sibling dependencies ([2c52da3](https://github.com/ipfs/helia/commit/2c52da3957d56fe4e3ff6f161f9bec814abd5d8c))

## [1.3.6](https://github.com/ipfs/helia/compare/helia-v1.3.5...helia-v1.3.6) (2023-07-10)


### Dependencies

* update sibling dependencies ([9139f30](https://github.com/ipfs/helia/commit/9139f30e857f4e247202e0d113027190a04892ba))

## [1.3.5](https://github.com/ipfs/helia/compare/helia-v1.3.4...helia-v1.3.5) (2023-07-04)


### Dependencies

* update sibling dependencies ([99a5115](https://github.com/ipfs/helia/commit/99a5115713d2f17f17820f661dd22a87262c654b))


### Trivial Changes

* update project config ([#175](https://github.com/ipfs/helia/issues/175)) ([f185a72](https://github.com/ipfs/helia/commit/f185a7220a62f7fc0c025aa5c0be5a981c63cc48))

## [1.3.4](https://github.com/ipfs/helia/compare/helia-v1.3.3...helia-v1.3.4) (2023-06-26)


### Dependencies

* update sibling dependencies ([64e300c](https://github.com/ipfs/helia/commit/64e300c289f4bfe4b72607d86ab9e83a1ac3c8d3))

## [1.3.3](https://github.com/ipfs/helia/compare/helia-v1.3.2...helia-v1.3.3) (2023-06-21)


### Dependencies

* update sibling dependencies ([f7cb076](https://github.com/ipfs/helia/commit/f7cb076e9356535164812229eff22c5c0e052674))

## [1.3.2](https://github.com/ipfs/helia/compare/helia-v1.3.1...helia-v1.3.2) (2023-06-10)


### Dependencies

* update sibling dependencies ([634ca4f](https://github.com/ipfs/helia/commit/634ca4faf5caf448bd068a78101ac0070145518e))

## [1.3.1](https://github.com/ipfs/helia/compare/helia-v1.3.0...helia-v1.3.1) (2023-06-07)


### Bug Fixes

* pass options to blockstore.get during pin.add ([#148](https://github.com/ipfs/helia/issues/148)) ([3a5234e](https://github.com/ipfs/helia/commit/3a5234e3c2f88f9910678b0cbbac5fd340117cc9))
* remove extra interface ([d577c61](https://github.com/ipfs/helia/commit/d577c61bcc6e4805d214b3ec4a39d78ee752a21e))


### Dependencies

* update sibling dependencies ([3323a5c](https://github.com/ipfs/helia/commit/3323a5cd518c63cb67e8eaef0cb64c542982b603))

## [1.3.0](https://github.com/ipfs/helia/compare/helia-v1.2.2...helia-v1.3.0) (2023-06-07)


### Features

* add offline option to blockstore get ([#145](https://github.com/ipfs/helia/issues/145)) ([71c5f6b](https://github.com/ipfs/helia/commit/71c5f6bc32b324ee237e56c2c5a1ce903b3bdbef))


### Dependencies

* update sibling dependencies ([671ec87](https://github.com/ipfs/helia/commit/671ec874e90fbdcaf79d9d8253822fd85cee8bc5))

## [1.2.2](https://github.com/ipfs/helia/compare/helia-v1.2.1...helia-v1.2.2) (2023-06-07)


### Dependencies

* update sibling dependencies ([a349576](https://github.com/ipfs/helia/commit/a34957650715efc45382dc005feea6162398b8f9))


### Trivial Changes

* update changelogs ([#142](https://github.com/ipfs/helia/issues/142)) ([fefd374](https://github.com/ipfs/helia/commit/fefd3744c0a6d8471de31762ece6ec59b65496c1))

## [1.2.1](https://github.com/ipfs/helia/compare/helia-v1.2.0...helia-v1.2.1) (2023-06-01)


### Bug Fixes

* ensure pinned blocks are present ([#141](https://github.com/ipfs/helia/issues/141)) ([271c403](https://github.com/ipfs/helia/commit/271c403009d378a35375a9468e41388ebb978f54))


### Dependencies

* update sibling dependencies ([fcee11e](https://github.com/ipfs/helia/commit/fcee11eadb7edfa327e3f0bd586e20ea5dc06c8a))

## [1.2.0](https://github.com/ipfs/helia/compare/helia-v1.1.5...helia-v1.2.0) (2023-06-01)


### Features

* allow passing partial libp2p config to helia factory ([#140](https://github.com/ipfs/helia/issues/140)) ([33a75d5](https://github.com/ipfs/helia/commit/33a75d5f80e2f211440c087806f463525de910d9))


### Dependencies

* update sibling dependencies ([c936ba6](https://github.com/ipfs/helia/commit/c936ba63a75276e206d804cf0ef35c3f9bf67f10))

## [1.1.5](https://github.com/ipfs/helia/compare/helia-v1.1.4...helia-v1.1.5) (2023-05-25)


### Bug Fixes

* add dht validators/selectors for ipns ([#135](https://github.com/ipfs/helia/issues/135)) ([2c8e6b5](https://github.com/ipfs/helia/commit/2c8e6b51b3c401a0472a024b8dac3d3ba735d74c))


### Dependencies

* update sibling dependencies ([f565ffd](https://github.com/ipfs/helia/commit/f565ffdcf6923b78326ed4cb00be93083b45ccca))

## [1.1.4](https://github.com/ipfs/helia/compare/helia-v1.1.3...helia-v1.1.4) (2023-05-24)


### Dependencies

* update sibling dependencies ([1ac389c](https://github.com/ipfs/helia/commit/1ac389c6fd8f276daf33c8a61849f3657cf88a10))

## [1.1.3](https://github.com/ipfs/helia/compare/helia-v1.1.2...helia-v1.1.3) (2023-05-24)


### Dependencies

* **dev:** bump delay from 5.0.0 to 6.0.0 ([#130](https://github.com/ipfs/helia/issues/130)) ([d087ffc](https://github.com/ipfs/helia/commit/d087ffcb8074b41781346d09101b2b7bc64768d2))
* update sibling dependencies ([ed49856](https://github.com/ipfs/helia/commit/ed4985677b62021f76541354ad06b70bd53e929a))

## [1.1.2](https://github.com/ipfs/helia/compare/helia-v1.1.1...helia-v1.1.2) (2023-05-19)


### Bug Fixes

* dedupe bootstrap list ([#129](https://github.com/ipfs/helia/issues/129)) ([bb5d1e9](https://github.com/ipfs/helia/commit/bb5d1e91daae9f6c399e0fdf974318a4a7353fb9)), closes [/github.com/ipfs/helia/pull/127#discussion_r1199152374](https://github.com/ipfs//github.com/ipfs/helia/pull/127/issues/discussion_r1199152374)


### Dependencies

* update sibling dependencies ([d33c843](https://github.com/ipfs/helia/commit/d33c84378c02f34277178e6553090b92b0eabe0b))

## [1.1.1](https://github.com/ipfs/helia/compare/helia-v1.1.0...helia-v1.1.1) (2023-05-19)


### Bug Fixes

* add helia version to agent version ([#128](https://github.com/ipfs/helia/issues/128)) ([48e19ec](https://github.com/ipfs/helia/commit/48e19ec545cc67157e14ae59054fa377a583cb01)), closes [#122](https://github.com/ipfs/helia/issues/122)

## [1.1.0](https://github.com/ipfs/helia/compare/helia-v1.0.4...helia-v1.1.0) (2023-05-19)


### Features

* provide default libp2p instance ([#127](https://github.com/ipfs/helia/issues/127)) ([45c9d89](https://github.com/ipfs/helia/commit/45c9d896afa27f5ea043cc5f576d50fc4fa556e9)), closes [#121](https://github.com/ipfs/helia/issues/121)

## [1.0.4](https://github.com/ipfs/helia/compare/helia-v1.0.3...helia-v1.0.4) (2023-05-04)


### Bug Fixes

* **types:** Add missing types ([#95](https://github.com/ipfs/helia/issues/95)) ([e858b8d](https://github.com/ipfs/helia/commit/e858b8dbbff548b42dde225db674f0edd1990ed3))


### Dependencies

* **dev:** bump libp2p from 0.43.4 to 0.44.0 ([#96](https://github.com/ipfs/helia/issues/96)) ([6e37d9f](https://github.com/ipfs/helia/commit/6e37d9f8be58955c5ddc5472fe3adb4bd9a0459c))


### Trivial Changes

* bump aegir from 38.1.8 to 39.0.4 ([#111](https://github.com/ipfs/helia/issues/111)) ([2156568](https://github.com/ipfs/helia/commit/215656870cb821dd6be2f8054dc39932ba25af14))

## [1.0.3](https://github.com/ipfs/helia/compare/helia-v1.0.2...helia-v1.0.3) (2023-04-05)


### Dependencies

* bump it-filter from 2.0.2 to 3.0.1 ([#74](https://github.com/ipfs/helia/issues/74)) ([3402724](https://github.com/ipfs/helia/commit/340272484df47d2f70f870d375ebb4235fb165a0))

## [1.0.2](https://github.com/ipfs/helia/compare/helia-v1.0.1...helia-v1.0.2) (2023-04-05)


### Dependencies

* bump it-drain from 2.0.1 to 3.0.1 ([#71](https://github.com/ipfs/helia/issues/71)) ([c6eaca1](https://github.com/ipfs/helia/commit/c6eaca1d21cf16527851fffc2411a8e3bd651f34))

## [1.0.1](https://github.com/ipfs/helia/compare/helia-v1.0.0...helia-v1.0.1) (2023-04-05)


### Dependencies

* bump it-all from 2.0.1 to 3.0.1 ([#72](https://github.com/ipfs/helia/issues/72)) ([e7ce5bc](https://github.com/ipfs/helia/commit/e7ce5bc0e0db0a6b41920a3c36b95eeea1863183))
* bump it-foreach from 1.0.1 to 2.0.2 ([#75](https://github.com/ipfs/helia/issues/75)) ([6f5f059](https://github.com/ipfs/helia/commit/6f5f0592edd44257092d0b70dd364096864495bf))

## 1.0.0 (2023-03-23)


### Features

* add bitswap progress events ([#50](https://github.com/ipfs/helia/issues/50)) ([7460719](https://github.com/ipfs/helia/commit/7460719be44b4ff9bad629654efa29c56242e03a)), closes [#27](https://github.com/ipfs/helia/issues/27)
* add pinning API ([#36](https://github.com/ipfs/helia/issues/36)) ([270bb98](https://github.com/ipfs/helia/commit/270bb988eb8aefc8afe68e3580c3ef18960b3188)), closes [#28](https://github.com/ipfs/helia/issues/28) [/github.com/ipfs/helia/pull/36#issuecomment-1441403221](https://github.com/ipfs//github.com/ipfs/helia/pull/36/issues/issuecomment-1441403221) [#28](https://github.com/ipfs/helia/issues/28)
* initial implementation ([#17](https://github.com/ipfs/helia/issues/17)) ([343d360](https://github.com/ipfs/helia/commit/343d36016b164ed45cec4eb670d7f74860166ce4))


### Bug Fixes

* make all helia args optional ([#37](https://github.com/ipfs/helia/issues/37)) ([d15d76c](https://github.com/ipfs/helia/commit/d15d76cdc40a31bd1e47ca09583cc685583243b9))
* survive a cid causing an error during gc ([#38](https://github.com/ipfs/helia/issues/38)) ([5330188](https://github.com/ipfs/helia/commit/53301881dc6226ea3fc6823fd6e298e4d4796408))
* update blocks interface to align with interface-blockstore ([#54](https://github.com/ipfs/helia/issues/54)) ([202b966](https://github.com/ipfs/helia/commit/202b966df3866d449751f775ed3edc9c92e32f6a))
* use release version of libp2p ([#59](https://github.com/ipfs/helia/issues/59)) ([a3a7c9c](https://github.com/ipfs/helia/commit/a3a7c9c2d81f2068fee85eeeca7425919f09e182))


### Trivial Changes

* add release config ([a1c7ed0](https://github.com/ipfs/helia/commit/a1c7ed0560aaab032b641a78c9a76fc05a691a10))
* fix ci badge ([50929c0](https://github.com/ipfs/helia/commit/50929c01a38317f2f580609cc1b9c4c5485f32c8))
* release main ([#62](https://github.com/ipfs/helia/issues/62)) ([2bce77c](https://github.com/ipfs/helia/commit/2bce77c7d68735efca6ba602c215f432ba9b722d))
* update logo ([654a70c](https://github.com/ipfs/helia/commit/654a70cff9c222e4029ddd183d609514afc852ed))
* update publish config ([913ab6a](https://github.com/ipfs/helia/commit/913ab6ae9a2970c4b908de04b8b6a236b931a3b0))
* update release please config ([b52d5e3](https://github.com/ipfs/helia/commit/b52d5e3eecce41b10640426c339c99ad14ce874e))
* use wildcards for interop test deps ([29b4fb0](https://github.com/ipfs/helia/commit/29b4fb0ef58f53e6f7e1cf6fcb78fbb699f7b2a7))


### Dependencies

* update interface-store to 5.x.x ([#63](https://github.com/ipfs/helia/issues/63)) ([5bf11d6](https://github.com/ipfs/helia/commit/5bf11d638eee423624ac49af97757d730744f384))
* update sibling dependencies ([ac28d38](https://github.com/ipfs/helia/commit/ac28d3878f98a780fc57702921924fa92bd592a0))

## helia-v0.1.0 (2023-03-22)


### Features

* add bitswap progress events ([#50](https://www.github.com/ipfs/helia/issues/50)) ([7460719](https://www.github.com/ipfs/helia/commit/7460719be44b4ff9bad629654efa29c56242e03a)), closes [#27](https://www.github.com/ipfs/helia/issues/27)
* add pinning API ([#36](https://www.github.com/ipfs/helia/issues/36)) ([270bb98](https://www.github.com/ipfs/helia/commit/270bb988eb8aefc8afe68e3580c3ef18960b3188)), closes [#28](https://www.github.com/ipfs/helia/issues/28)
* initial implementation ([#17](https://www.github.com/ipfs/helia/issues/17)) ([343d360](https://www.github.com/ipfs/helia/commit/343d36016b164ed45cec4eb670d7f74860166ce4))


### Bug Fixes

* make all helia args optional ([#37](https://www.github.com/ipfs/helia/issues/37)) ([d15d76c](https://www.github.com/ipfs/helia/commit/d15d76cdc40a31bd1e47ca09583cc685583243b9))
* survive a cid causing an error during gc ([#38](https://www.github.com/ipfs/helia/issues/38)) ([5330188](https://www.github.com/ipfs/helia/commit/53301881dc6226ea3fc6823fd6e298e4d4796408))
* update blocks interface to align with interface-blockstore ([#54](https://www.github.com/ipfs/helia/issues/54)) ([202b966](https://www.github.com/ipfs/helia/commit/202b966df3866d449751f775ed3edc9c92e32f6a))
* use release version of libp2p ([#59](https://www.github.com/ipfs/helia/issues/59)) ([a3a7c9c](https://www.github.com/ipfs/helia/commit/a3a7c9c2d81f2068fee85eeeca7425919f09e182))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/interface bumped from ~0.0.0 to ^0.1.0
