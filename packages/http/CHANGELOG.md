# Changelog

## [4.1.2](https://github.com/ipfs/helia/compare/http-v4.1.1...http-v4.1.2) (2026-12-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/delegated-routing-client bumped from ^1.0.7 to ^1.0.8
    * @helia/fallback-router bumped from ^1.1.2 to ^1.1.3
    * @helia/interface bumped from ^7.1.2 to ^7.1.3
    * @helia/trustless-gateway-client bumped from ^1.0.9 to ^1.0.10

## [4.1.1](https://github.com/ipfs/helia/compare/http-v4.1.0...http-v4.1.1) (2026-12-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/trustless-gateway-client bumped from ^1.0.8 to ^1.0.9

## [4.1.0](https://github.com/ipfs/helia/compare/http-v4.0.8...http-v4.1.0) (2026-12-01)


### Features

* add helia/light and @helia/libp2p/light entry points ([#1155](https://github.com/ipfs/helia/issues/1155)) ([05d3e4c](https://github.com/ipfs/helia/commit/05d3e4cc71afad3b002adb36e5145dfb4ef079c0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/trustless-gateway-client bumped from ^1.0.7 to ^1.0.8

## [4.0.8](https://github.com/ipfs/helia/compare/http-v4.0.7...http-v4.0.8) (2026-09-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/delegated-routing-client bumped from ^1.0.6 to ^1.0.7
    * @helia/fallback-router bumped from ^1.1.1 to ^1.1.2
    * @helia/interface bumped from ^7.1.1 to ^7.1.2
    * @helia/trustless-gateway-client bumped from ^1.0.6 to ^1.0.7

## [4.0.7](https://github.com/ipfs/helia/compare/http-v4.0.6...http-v4.0.7) (2026-09-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/trustless-gateway-client bumped from ^1.0.5 to ^1.0.6

## [4.0.6](https://github.com/ipfs/helia/compare/http-v4.0.5...http-v4.0.6) (2026-07-28)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/delegated-routing-client bumped from ^1.0.5 to ^1.0.6
    * @helia/fallback-router bumped from ^1.1.0 to ^1.1.1
    * @helia/interface bumped from ^7.1.0 to ^7.1.1
    * @helia/trustless-gateway-client bumped from ^1.0.4 to ^1.0.5

## [4.0.5](https://github.com/ipfs/helia/compare/http-v4.0.4...http-v4.0.5) (2026-07-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/delegated-routing-client bumped from ^1.0.4 to ^1.0.5
    * @helia/fallback-router bumped from ^1.0.3 to ^1.1.0
    * @helia/interface bumped from ^7.0.3 to ^7.1.0
    * @helia/trustless-gateway-client bumped from ^1.0.3 to ^1.0.4

## [4.0.4](https://github.com/ipfs/helia/compare/http-v4.0.3...http-v4.0.4) (2026-07-04)


### Bug Fixes

* allow configuring transports and protocols ([#1078](https://github.com/ipfs/helia/issues/1078)) ([c0c34ad](https://github.com/ipfs/helia/commit/c0c34ad13d4593c045b4e13df65552a7135dea6c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/delegated-routing-client bumped from ^1.0.3 to ^1.0.4
    * @helia/fallback-router bumped from ^1.0.2 to ^1.0.3
    * @helia/interface bumped from ^7.0.2 to ^7.0.3
    * @helia/trustless-gateway-client bumped from ^1.0.2 to ^1.0.3

## [4.0.3](https://github.com/ipfs/helia/compare/http-v4.0.2...http-v4.0.3) (2026-07-03)


### Bug Fixes

* pass args to delegated routing correctly ([#1073](https://github.com/ipfs/helia/issues/1073)) ([18c27bc](https://github.com/ipfs/helia/commit/18c27bc944782cd1e1073736fd67aac393cfe2ad))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/delegated-routing-client bumped from ^1.0.2 to ^1.0.3

## [4.0.2](https://github.com/ipfs/helia/compare/http-v4.0.1...http-v4.0.2) (2026-07-02)


### Bug Fixes

* split http args ([#1069](https://github.com/ipfs/helia/issues/1069)) ([ef258e7](https://github.com/ipfs/helia/commit/ef258e7e7d0bcd10143137d953b60471daab60d9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/delegated-routing-client bumped from ^1.0.1 to ^1.0.2
    * @helia/fallback-router bumped from ^1.0.1 to ^1.0.2
    * @helia/interface bumped from ^7.0.1 to ^7.0.2
    * @helia/trustless-gateway-client bumped from ^1.0.1 to ^1.0.2

## [4.0.1](https://github.com/ipfs/helia/compare/http-v4.0.0...http-v4.0.1) (2026-07-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/delegated-routing-client bumped from ^1.0.0 to ^1.0.1
    * @helia/fallback-router bumped from ^1.0.0 to ^1.0.1
    * @helia/interface bumped from ^7.0.0 to ^7.0.1
    * @helia/trustless-gateway-client bumped from ^1.0.0 to ^1.0.1

## [4.0.0](https://github.com/ipfs/helia/compare/http-v3.1.4...http-v4.0.0) (2026-06-29)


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
    * @helia/delegated-routing-client bumped from ^0.0.0 to ^1.0.0
    * @helia/fallback-router bumped from ^0.0.0 to ^1.0.0
    * @helia/interface bumped from ^6.2.1 to ^7.0.0
    * @helia/trustless-gateway-client bumped from ^0.0.0 to ^1.0.0

## [3.1.4](https://github.com/ipfs/helia/compare/http-v3.1.3...http-v3.1.4) (2026-04-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.2.3 to ^5.2.4
    * @helia/utils bumped from ^2.5.1 to ^2.5.2

## [3.1.3](https://github.com/ipfs/helia/compare/http-v3.1.2...http-v3.1.3) (2026-04-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.2.2 to ^5.2.3

## [3.1.2](https://github.com/ipfs/helia/compare/http-v3.1.1...http-v3.1.2) (2026-04-10)


### Bug Fixes

* add module-sync ([#1001](https://github.com/ipfs/helia/issues/1001)) ([ef5363e](https://github.com/ipfs/helia/commit/ef5363e834439ba1838a408639cb2d05d3ba6867))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.2.1 to ^5.2.2
    * @helia/interface bumped from ^6.2.0 to ^6.2.1
    * @helia/routers bumped from ^5.1.0 to ^5.1.1
    * @helia/utils bumped from ^2.5.0 to ^2.5.1

## [3.1.1](https://github.com/ipfs/helia/compare/http-v3.1.0...http-v3.1.1) (2026-04-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.2.0 to ^5.2.1

## [3.1.0](https://github.com/ipfs/helia/compare/http-v3.0.22...http-v3.1.0) (2026-04-08)


### Features

* emit standardized block broker events ([#995](https://github.com/ipfs/helia/issues/995)) ([397f2d8](https://github.com/ipfs/helia/commit/397f2d86cefd425178a67e70e8f338093d666fe9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.4 to ^5.2.0
    * @helia/interface bumped from ^6.1.1 to ^6.2.0
    * @helia/routers bumped from ^5.0.3 to ^5.1.0
    * @helia/utils bumped from ^2.4.2 to ^2.5.0

## [3.0.22](https://github.com/ipfs/helia/compare/http-v3.0.21...http-v3.0.22) (2026-03-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.3 to ^5.1.4

## [3.0.21](https://github.com/ipfs/helia/compare/http-v3.0.20...http-v3.0.21) (2026-03-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.2 to ^5.1.3

## [3.0.20](https://github.com/ipfs/helia/compare/http-v3.0.19...http-v3.0.20) (2026-02-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.1 to ^5.1.2
    * @helia/interface bumped from ^6.1.0 to ^6.1.1
    * @helia/routers bumped from ^5.0.2 to ^5.0.3
    * @helia/utils bumped from ^2.4.1 to ^2.4.2

## [3.0.19](https://github.com/ipfs/helia/compare/http-v3.0.18...http-v3.0.19) (2026-02-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.1.0 to ^5.1.1
    * @helia/utils bumped from ^2.4.0 to ^2.4.1

## [3.0.18](https://github.com/ipfs/helia/compare/http-v3.0.17...http-v3.0.18) (2026-02-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.15 to ^5.1.0
    * @helia/interface bumped from ^6.0.3 to ^6.1.0
    * @helia/routers bumped from ^5.0.1 to ^5.0.2
    * @helia/utils bumped from ^2.3.5 to ^2.4.0

## [3.0.17](https://github.com/ipfs/helia/compare/http-v3.0.16...http-v3.0.17) (2026-02-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.14 to ^5.0.15
    * @helia/interface bumped from ^6.0.2 to ^6.0.3
    * @helia/routers bumped from ^5.0.0 to ^5.0.1
    * @helia/utils bumped from ^2.3.4 to ^2.3.5

## [3.0.16](https://github.com/ipfs/helia/compare/http-v3.0.15...http-v3.0.16) (2026-01-16)


### Documentation

* update readme ([14e7873](https://github.com/ipfs/helia/commit/14e78732fdca2053ddc1cd2a3905b4faa4eaf916))


### Dependencies

* update delegated routing client to v6 ([#936](https://github.com/ipfs/helia/issues/936)) ([ec26650](https://github.com/ipfs/helia/commit/ec2665082163f3c87ff0f9d3b491295f5cdf49b0))
* The following workspace dependencies were updated
  * dependencies
    * @helia/routers bumped from ^4.0.6 to ^5.0.0

## [3.0.15](https://github.com/ipfs/helia/compare/http-v3.0.14...http-v3.0.15) (2026-01-15)


### Bug Fixes

* use non-deprecated factory function to create delegated client ([#934](https://github.com/ipfs/helia/issues/934)) ([20ba9cf](https://github.com/ipfs/helia/commit/20ba9cf6256961d2b664af0e8f48b5e9d009d834))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.13 to ^5.0.14
    * @helia/routers bumped from ^4.0.5 to ^4.0.6
    * @helia/utils bumped from ^2.3.3 to ^2.3.4

## [3.0.14](https://github.com/ipfs/helia/compare/http-v3.0.13...http-v3.0.14) (2025-12-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.12 to ^5.0.13
    * @helia/utils bumped from ^2.3.2 to ^2.3.3

## [3.0.13](https://github.com/ipfs/helia/compare/http-v3.0.12...http-v3.0.13) (2025-12-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.11 to ^5.0.12
    * @helia/utils bumped from ^2.3.1 to ^2.3.2

## [3.0.12](https://github.com/ipfs/helia/compare/http-v3.0.11...http-v3.0.12) (2025-12-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.10 to ^5.0.11
    * @helia/routers bumped from ^4.0.4 to ^4.0.5
    * @helia/utils bumped from ^2.3.0 to ^2.3.1

## [3.0.11](https://github.com/ipfs/helia/compare/http-v3.0.10...http-v3.0.11) (2025-11-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.9 to ^5.0.10
    * @helia/utils bumped from ^2.2.5 to ^2.3.0

## [3.0.10](https://github.com/ipfs/helia/compare/http-v3.0.9...http-v3.0.10) (2025-11-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.8 to ^5.0.9
    * @helia/utils bumped from ^2.2.4 to ^2.2.5

## [3.0.9](https://github.com/ipfs/helia/compare/http-v3.0.8...http-v3.0.9) (2025-11-13)


### Bug Fixes

* allow routings to use helia components ([#900](https://github.com/ipfs/helia/issues/900)) ([cc90a4d](https://github.com/ipfs/helia/commit/cc90a4db91a44c0fedc2cb8a49da9b3349418815))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.7 to ^5.0.8
    * @helia/routers bumped from ^4.0.3 to ^4.0.4
    * @helia/utils bumped from ^2.2.3 to ^2.2.4

## [3.0.8](https://github.com/ipfs/helia/compare/http-v3.0.7...http-v3.0.8) (2025-10-29)


### Bug Fixes

* use libp2p provider routing field ([#889](https://github.com/ipfs/helia/issues/889)) ([d4d97b8](https://github.com/ipfs/helia/commit/d4d97b83f76be7e3b480052467408839f808e230))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.6 to ^5.0.7
    * @helia/interface bumped from ^6.0.1 to ^6.0.2
    * @helia/routers bumped from ^4.0.2 to ^4.0.3
    * @helia/utils bumped from ^2.2.2 to ^2.2.3

## [3.0.7](https://github.com/ipfs/helia/compare/http-v3.0.6...http-v3.0.7) (2025-10-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.5 to ^5.0.6
    * @helia/interface bumped from ^6.0.0 to ^6.0.1
    * @helia/routers bumped from ^4.0.1 to ^4.0.2
    * @helia/utils bumped from ^2.2.1 to ^2.2.2

## [3.0.6](https://github.com/ipfs/helia/compare/http-v3.0.5...http-v3.0.6) (2025-10-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.4 to ^5.0.5
    * @helia/utils bumped from ^2.2.0 to ^2.2.1

## [3.0.5](https://github.com/ipfs/helia/compare/http-v3.0.4...http-v3.0.5) (2025-10-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.3 to ^5.0.4
    * @helia/utils bumped from ^2.1.1 to ^2.2.0

## [3.0.4](https://github.com/ipfs/helia/compare/http-v3.0.3...http-v3.0.4) (2025-10-17)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.2 to ^5.0.3
    * @helia/utils bumped from ^2.1.0 to ^2.1.1

## [3.0.3](https://github.com/ipfs/helia/compare/http-v3.0.2...http-v3.0.3) (2025-10-17)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.1 to ^5.0.2
    * @helia/utils bumped from ^2.0.1 to ^2.1.0

## [3.0.2](https://github.com/ipfs/helia/compare/http-v3.0.1...http-v3.0.2) (2025-10-14)


### Dependencies

* bump @helia/delegated-routing-v1-http-api-client to 5.0.0 ([#866](https://github.com/ipfs/helia/issues/866)) ([354db66](https://github.com/ipfs/helia/commit/354db660fe7bd571308b2d3bfe52fc9361ea34b0))
* The following workspace dependencies were updated
  * dependencies
    * @helia/routers bumped from ^4.0.0 to ^4.0.1

## [3.0.1](https://github.com/ipfs/helia/compare/http-v3.0.0...http-v3.0.1) (2025-10-09)


### Bug Fixes

* enforce maximum identity hash size ([#865](https://github.com/ipfs/helia/issues/865)) ([d9051cd](https://github.com/ipfs/helia/commit/d9051cdc2fd19ab7def32d195b5798b27d85a078)), closes [#846](https://github.com/ipfs/helia/issues/846)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^5.0.0 to ^5.0.1
    * @helia/utils bumped from ^2.0.0 to ^2.0.1

## [3.0.0](https://github.com/ipfs/helia/compare/http-v2.2.1...http-v3.0.0) (2025-10-09)


### ⚠ BREAKING CHANGES

* uses libp2p v3 and updated block/data stores

### Features

* update to libp2p@v3 and latest data/block stores ([#856](https://github.com/ipfs/helia/issues/856)) ([34d3ecd](https://github.com/ipfs/helia/commit/34d3ecd76c8424387c57221000e226f08ccd1d1e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.4 to ^5.0.0
    * @helia/interface bumped from ^5.4.0 to ^6.0.0
    * @helia/routers bumped from ^3.1.3 to ^4.0.0
    * @helia/utils bumped from ^1.4.0 to ^2.0.0

## [2.2.1](https://github.com/ipfs/helia/compare/http-v2.2.0...http-v2.2.1) (2025-07-31)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.3 to ^4.2.4

## [2.2.0](https://github.com/ipfs/helia/compare/http-v2.1.2...http-v2.2.0) (2025-07-22)


### Features

* add libp2p to @helia/http ([#826](https://github.com/ipfs/helia/issues/826)) ([235e5c4](https://github.com/ipfs/helia/commit/235e5c4093a51bda1e0331f9dd26754f601b582c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.2 to ^4.2.3
    * @helia/interface bumped from ^5.3.2 to ^5.4.0
    * @helia/routers bumped from ^3.1.2 to ^3.1.3
    * @helia/utils bumped from ^1.3.2 to ^1.4.0

## [2.1.2](https://github.com/ipfs/helia/compare/http-v2.1.1...http-v2.1.2) (2025-05-20)


### Dependencies

* update aegir to 47.x.x ([#804](https://github.com/ipfs/helia/issues/804)) ([60fbbc2](https://github.com/ipfs/helia/commit/60fbbc2eb08e023e2eac02ae0e89ed143d715084))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.1 to ^4.2.2
    * @helia/interface bumped from ^5.3.1 to ^5.3.2
    * @helia/routers bumped from ^3.1.1 to ^3.1.2
    * @helia/utils bumped from ^1.3.1 to ^1.3.2

## [2.1.1](https://github.com/ipfs/helia/compare/http-v2.1.0...http-v2.1.1) (2025-05-13)


### Dependencies

* update all deps ([#792](https://github.com/ipfs/helia/issues/792)) ([d43efc7](https://github.com/ipfs/helia/commit/d43efc7bdfff34071a8e4e22e01f659fbac0b78e))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.2.0 to ^4.2.1
    * @helia/interface bumped from ^5.3.0 to ^5.3.1
    * @helia/routers bumped from ^3.1.0 to ^3.1.1
    * @helia/utils bumped from ^1.3.0 to ^1.3.1

## [2.1.0](https://github.com/ipfs/helia/compare/http-v2.0.5...http-v2.1.0) (2025-05-13)


### Features

* export default helia config ([#783](https://github.com/ipfs/helia/issues/783)) ([ae67092](https://github.com/ipfs/helia/commit/ae670928a7aeb023d7f3d6aa41bcf9f23a413cdf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.1.0 to ^4.2.0
    * @helia/interface bumped from ^5.2.1 to ^5.3.0
    * @helia/routers bumped from ^3.0.1 to ^3.1.0
    * @helia/utils bumped from ^1.2.2 to ^1.3.0

## [2.0.5](https://github.com/ipfs/helia/compare/http-v2.0.4...http-v2.0.5) (2025-03-13)


### Documentation

* add spell checker to ci ([#743](https://github.com/ipfs/helia/issues/743)) ([45ca6bc](https://github.com/ipfs/helia/commit/45ca6bc70b1644028500101044595fa0e2199b07))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.4 to ^4.1.0
    * @helia/interface bumped from ^5.2.0 to ^5.2.1
    * @helia/routers bumped from ^3.0.0 to ^3.0.1
    * @helia/utils bumped from ^1.2.1 to ^1.2.2

## [2.0.4](https://github.com/ipfs/helia/compare/http-v2.0.3...http-v2.0.4) (2025-02-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.3 to ^4.0.4
    * @helia/utils bumped from ^1.2.0 to ^1.2.1

## [2.0.3](https://github.com/ipfs/helia/compare/http-v2.0.2...http-v2.0.3) (2025-01-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.2 to ^4.0.3
    * @helia/interface bumped from ^5.1.0 to ^5.2.0
    * @helia/routers bumped from ^2.2.0 to ^3.0.0
    * @helia/utils bumped from ^1.1.0 to ^1.2.0

## [2.0.2](https://github.com/ipfs/helia/compare/http-v2.0.1...http-v2.0.2) (2024-11-18)


### Dependencies

* bump aegir from 44.1.4 to 45.0.1 ([#669](https://github.com/ipfs/helia/issues/669)) ([e58e49c](https://github.com/ipfs/helia/commit/e58e49c6aed8ea9d1e9851435a25e33fdbee3781))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.1 to ^4.0.2
    * @helia/interface bumped from ^5.0.0 to ^5.1.0
    * @helia/routers bumped from ^2.1.0 to ^2.2.0
    * @helia/utils bumped from ^1.0.1 to ^1.1.0

## [2.0.1](https://github.com/ipfs/helia/compare/http-v2.0.0...http-v2.0.1) (2024-10-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^4.0.0 to ^4.0.1
    * @helia/routers bumped from ^2.0.0 to ^2.1.0
    * @helia/utils bumped from ^1.0.0 to ^1.0.1

## [2.0.0](https://github.com/ipfs/helia/compare/http-v1.0.11...http-v2.0.0) (2024-10-07)


### ⚠ BREAKING CHANGES

* helia now uses libp2p@2.x.x

### Bug Fixes

* add doc-check script and export types used by functions ([#637](https://github.com/ipfs/helia/issues/637)) ([4f14996](https://github.com/ipfs/helia/commit/4f14996a9b976f2b60f4c8fe52a4fd1632420749))
* update to libp2p@2.x.x ([#630](https://github.com/ipfs/helia/issues/630)) ([ec8bf66](https://github.com/ipfs/helia/commit/ec8bf66dd870b42d6e5ef2b41706102397e0d39a))


### Dependencies

* **dev:** bump sinon from 18.0.1 to 19.0.2 ([#634](https://github.com/ipfs/helia/issues/634)) ([23e62e1](https://github.com/ipfs/helia/commit/23e62e16b8962bfe982a1bbb157a144382ca7099))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.4 to ^4.0.0
    * @helia/interface bumped from ^4.3.1 to ^5.0.0
    * @helia/routers bumped from ^1.1.1 to ^2.0.0
    * @helia/utils bumped from ^0.3.3 to ^1.0.0

## [1.0.11](https://github.com/ipfs/helia/compare/http-v1.0.10...http-v1.0.11) (2024-09-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.3 to ^3.0.4

## [1.0.10](https://github.com/ipfs/helia/compare/http-v1.0.9...http-v1.0.10) (2024-07-31)


### Documentation

* fix grammar - it's -&gt; its ([#565](https://github.com/ipfs/helia/issues/565)) ([155e24d](https://github.com/ipfs/helia/commit/155e24db8c06c33972895d702a656e0c2996f3d9))


### Dependencies

* bump aegir from 42.2.11 to 43.0.1 ([#552](https://github.com/ipfs/helia/issues/552)) ([74ccc92](https://github.com/ipfs/helia/commit/74ccc92793a6d0bb4bee714d9fe4fa4183aa4ee8))
* bump aegir from 43.0.3 to 44.0.1 ([#569](https://github.com/ipfs/helia/issues/569)) ([6952f05](https://github.com/ipfs/helia/commit/6952f05357844e5aa3dffb2afaf261df06b9b7c1))
* **dev:** bump sinon from 17.0.2 to 18.0.0 ([#536](https://github.com/ipfs/helia/issues/536)) ([62f77df](https://github.com/ipfs/helia/commit/62f77dfbff94a64e9c248f5be54055c18a6427f7))
* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.2 to ^3.0.3
    * @helia/interface bumped from ^4.3.0 to ^4.3.1
    * @helia/routers bumped from ^1.1.0 to ^1.1.1
    * @helia/utils bumped from ^0.3.2 to ^0.3.3

## [1.0.9](https://github.com/ipfs/helia/compare/http-v1.0.8...http-v1.0.9) (2024-05-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.1 to ^3.0.2
    * @helia/utils bumped from ^0.3.1 to ^0.3.2

## [1.0.8](https://github.com/ipfs/helia/compare/http-v1.0.7...http-v1.0.8) (2024-05-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^3.0.0 to ^3.0.1
    * @helia/utils bumped from ^0.3.0 to ^0.3.1

## [1.0.7](https://github.com/ipfs/helia/compare/http-v1.0.6...http-v1.0.7) (2024-05-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.1.2 to ^3.0.0

## [1.0.6](https://github.com/ipfs/helia/compare/http-v1.0.5...http-v1.0.6) (2024-05-01)


### Bug Fixes

* http blockbroker loads gateways from routing ([#519](https://github.com/ipfs/helia/issues/519)) ([6a62d1c](https://github.com/ipfs/helia/commit/6a62d1c8dcfadead0498d0bb59958837dc204c91))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.1.1 to ^2.1.2
    * @helia/interface bumped from ^4.2.0 to ^4.3.0
    * @helia/routers bumped from ^1.0.3 to ^1.1.0
    * @helia/utils bumped from ^0.2.0 to ^0.3.0

## [1.0.5](https://github.com/ipfs/helia/compare/http-v1.0.4...http-v1.0.5) (2024-04-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.1.0 to ^2.1.1

## [1.0.4](https://github.com/ipfs/helia/compare/http-v1.0.3...http-v1.0.4) (2024-04-15)


### Bug Fixes

* add sideEffects: false to package.json ([#485](https://github.com/ipfs/helia/issues/485)) ([8c45267](https://github.com/ipfs/helia/commit/8c45267a474ab10b2faadfebdab33cfe446e8c03))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.0.3 to ^2.1.0
    * @helia/interface bumped from ^4.1.0 to ^4.2.0
    * @helia/routers bumped from ^1.0.2 to ^1.0.3
    * @helia/utils bumped from ^0.1.0 to ^0.2.0

## [1.0.3](https://github.com/ipfs/helia/compare/http-v1.0.2...http-v1.0.3) (2024-03-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.0.2 to ^2.0.3
    * @helia/interface bumped from ^4.0.1 to ^4.1.0
    * @helia/routers bumped from ^1.0.1 to ^1.0.2
    * @helia/utils bumped from ^0.0.2 to ^0.1.0

## [1.0.2](https://github.com/ipfs/helia/compare/http-v1.0.1...http-v1.0.2) (2024-02-28)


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

## [1.0.1](https://github.com/ipfs/helia/compare/http-v1.0.0...http-v1.0.1) (2024-01-31)

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^2.0.0 to ^2.0.1

## 1.0.0 (2024-01-24)


### ⚠ BREAKING CHANGES

* the `libp2p` property has been removed from the `Helia` interface in `@helia/interface` - it is still present on the return type of `createHelia` from the `helia` module

### Features

* add @helia/http to monorepo ([#372](https://github.com/ipfs/helia/issues/372)) ([76220cd](https://github.com/ipfs/helia/commit/76220cd5adf45af7fa61fd0a1321de4722b744d6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @helia/block-brokers bumped from ^1.0.0 to ^2.0.0
    * @helia/interface bumped from ^3.0.1 to ^4.0.0
    * @helia/routers bumped from ^0.0.0 to ^1.0.0
    * @helia/utils bumped from ^0.0.0 to ^0.0.1
