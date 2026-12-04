# Contributing

## Setup and checks

```sh
npm ci
npm run build
npm run lint
npm run check:weapon-data
npm test -- --runInBand
```

Tests run offline. They do not verify live Steam authentication or Game Coordinator availability.

Contributions should include regression tests for protocol changes and a successful documentation build.

## Documentation

Docs live in `docs/` as hand-written Markdown, built with VitePress.

```sh
npm run docs:dev      # local dev server
npm run docs:build    # production build (alias: npm run docs)
npm run docs:preview  # preview the production build
```

The build also generates `llms.txt`, `llms-full.txt` and a `.md` copy of every page via `vitepress-plugin-llms`. Give each page a `description` in its frontmatter; it becomes the page summary in `llms.txt`.

GitHub Actions checks the package and builds the site on pull requests. Pushes to `master` or `main` deploy `docs/.vitepress/dist` to GitHub Pages at `/cs2-inspect-lib/`.

## Weapon and paint data

Weapon and paint enums come from pinned [ByMykel/CSGO-API](https://github.com/ByMykel/CSGO-API) data.

```sh
npm run generate:weapon-paints              # fetch and regenerate
npm run generate:weapon-paints -- --offline # regenerate from the checked-in snapshot
```

See the [weapon data guide](https://sak0a.github.io/cs2-inspect-lib/guide/weapon-data.html) for naming, lookup helpers and the corrected default CT/T glove IDs.

## Dependencies

- Use npm for the CI lockfile. After dependency changes, also run `bun install --lockfile-only` to update the checked-in Bun lockfile.
- TypeScript stays on 6.0.3 because the latest TypeScript ESLint packages and ts-jest do not support TypeScript 7 yet. Other direct dependencies target their latest stable releases.
- `npm audit` reports upstream findings in Steam's `adm-zip` dependency and the VitePress development toolchain; see the v5.0.0 changelog notes.
- Steam and protobuf support come from [node-cs2](https://github.com/sak0a/node-cs2). Protocol changes usually start there.
