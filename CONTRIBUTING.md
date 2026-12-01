# Contributing to Helia

Thanks for your interest in Helia. This page covers what is specific to this repository; the general guide for IPFS JavaScript projects is [CONTRIBUTING_JS.md](https://github.com/ipfs/community/blob/master/CONTRIBUTING_JS.md) in `ipfs/community`, and all interactions here are subject to the IPFS [Code of Conduct](https://github.com/ipfs/community/blob/master/code-of-conduct.md).

## Where to ask

- **Questions and ideas**: [GitHub Discussions](https://github.com/ipfs/helia/discussions) on this repository (Q&A for help, Ideas for proposals).
- **Bugs**: open an [issue](https://github.com/ipfs/helia/issues) using the bug template, with the Helia version and a way to reproduce.
- **Chat**: the [IPFS Discord](https://discord.com/invite/KKucsCpZmY) (the invite lands in `#ipfs-chatter`), and the [IPFS forum](https://discuss.ipfs.tech).

## Getting set up

```console
$ git clone https://github.com/ipfs/helia.git
$ cd helia
$ npm install
$ npm run build
```

The repository is a monorepo managed with [aegir](https://github.com/ipfs/aegir). Every package under `packages/` has the same scripts; run them from the package directory, or from the root to run them for every package:

| Command | What it does |
|---|---|
| `npm run build` | Compiles TypeScript to `dist/`. Needed before anything that imports a package by name, including the interop tests. |
| `npm run test:node` | Node.js tests. They run directly from the `.ts` sources. |
| `npm run test:chrome`, `test:firefox`, `test:chrome-webworker`, `test:electron-main` | The same tests in browsers and Electron. |
| `npm run lint` | ESLint, and `doc-check` (see below). |
| `npm run dep-check` | Fails if a package imports something it does not declare, or declares something it does not use. |
| `npm run doc-check` | Compiles every TypeScript example in documentation comments. |
| `npm run spell-check` | cspell over the repository; add legitimate words to `.github/dictionary.txt`. |

To run one test file: `npx aegir test -t node -f test/my.spec.ts`. Tests that must only run in Node.js go in a `test/node.ts` file, which the browser runners never load.

## Documentation

Each package's `README.md` is generated from the `@packageDocumentation` comment at the top of its `src/index.ts` (and any other typedoc entry points listed in its `typedoc.json`). Edit the comment, then run `npm run docs:no-publish` and commit the regenerated README. CI fails if the two drift apart. Do not edit the generated section of a README by hand.

## Making a change

1. **Say so first.** For anything beyond a typo, comment on the issue you intend to fix, or open one, so work is not duplicated and maintainers can steer early.
2. **Branch from `main`** in your fork and keep the change focused on one thing.
3. **Add a test** that fails without your change. Bug fixes in particular should come with a regression test.
4. **Run the checks** in the package you touched: `test:node`, at least one browser target, `lint`, `dep-check`, `doc-check`.
5. **Name the PR with a conventional-commit title**, because the title becomes the squash-merge commit and decides the release. `fix:`, `feat:`, `docs:` and `deps:` release; `chore:`, `test:` and `ci:` do not; add `!` for a breaking change. Keep it under 72 characters. See [RELEASE_PROCESS.md](RELEASE_PROCESS.md).
6. **Fill in the PR template.** The first CI run for a new contributor needs a maintainer to approve it; a short ping on the PR is fine if nothing has happened after a few days.

Reviewers may push small follow-up commits to your branch rather than request another round, so pull before adding more commits.

## License

Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in Helia is dual licensed under Apache-2.0 and MIT, without any additional terms or conditions.
