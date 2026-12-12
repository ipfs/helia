# Release process

Helia releases continuously. There is no release branch, no version bump commit and no manual publish step: merging a pull request into `main` is what causes a release.

## How a release happens

1. **Every merge to `main` runs the `release` job** in [`.github/workflows/main.yml`](.github/workflows/main.yml), after the test matrix passes.
2. **release-please opens or updates a single release PR** titled `chore: release main`. It reads the conventional-commit titles of everything merged since the last release, bumps the version of each touched package in [`.release-please-manifest.json`](.release-please-manifest.json), cascades those bumps to the packages that depend on them (the `node-workspace` plugin in [`.release-please.json`](.release-please.json)), and writes each package's `CHANGELOG.md`.
3. **A maintainer merges the release PR.** That merge runs `npm run release`, which builds, regenerates the docs, publishes every changed package to npm and publishes the API docs site.
4. **Every other push to `main` publishes a canary** of each package under the `next` dist-tag (`npm run release:rc`), for example `helia@7.1.16-135f19b0`. Use `npm i helia@next` to try unreleased changes.

A fix merged on a quiet afternoon can be on npm the same day. While the project was being actively developed in 2026 the release PR was merged roughly twice a week.

## What decides the version bump

Pull requests are squash-merged, so the **PR title** becomes the commit message release-please reads. The title must follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) and is checked by the `Validate PR title` workflow (72 characters maximum).

| Title prefix | Effect on the touched package |
|---|---|
| `fix:`, `deps:`, `docs:`, `refactor:` | patch release, listed in the changelog |
| `feat:` | minor release |
| any type with `!` after it, e.g. `feat!:` | major release; put the breaking change in the PR body |
| `chore:`, `test:`, `ci:` | no release, not in the changelog |

Packages that depend on a released package get a patch release of their own for the dependency bump. A change to `@helia/interface` therefore republishes almost every package in the repository.

## What the release job needs

- **`RELEASE_PLEASE`**: a fine-grained personal access token scoped to this repository with read and write on contents, issues, pull requests and workflows. release-please needs a PAT rather than the default `GITHUB_TOKEN` so that the release PR it opens triggers CI. If this token expires the `release` job fails with `release-please failed: Bad credentials` and the release PR stops updating.
- **npm trusted publishing**: packages are published with the job's OIDC identity (`id-token: write`); there is no npm token to rotate.
- **`DOCKER_USERNAME` / `DOCKER_TOKEN`**: used by aegir to avoid Docker Hub rate limits during the release.

## Dependencies

[Dependabot](.github/dependabot.yml) runs daily and groups Helia, libp2p, multiformats, blockstore and datastore updates into one `interplanetary-deps` PR. No lockfile is committed, so a fresh install, including CI, always resolves the newest versions allowed by each package's ranges. A js-libp2p release therefore reaches Helia users as soon as the next Helia release publishes new ranges, which in practice has been days.

## Checks that run before a release

- `npm run lint`, `npm run dep-check` and `npm run spell-check` across the monorepo.
- `npm run doc-check`, which compiles every TypeScript example in the documentation comments.
- Tests in Node.js on Linux, macOS and Windows, in Chrome and Firefox (main thread and web worker), and in Electron.
- Package READMEs are generated from the `@packageDocumentation` comment in each package's `src/index.ts`; the `check` job fails if the committed READMEs differ from the generated ones, so run `npm run docs:no-publish` and commit the result after editing those comments.

## Related

- [`CONTRIBUTING.md`](CONTRIBUTING.md) for how to work on the repository day to day.
- The historical [Development and Release Process](https://github.com/ipfs/helia/wiki/Development-and-Release-Process) wiki page.
