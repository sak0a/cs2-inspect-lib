---
description: Use the cs2inspect command-line tool to encode, decode, inspect and validate links.
---

# Command line

The package installs a `cs2inspect` command. The command name differs from the package name, so one-off runners need the package passed explicitly.

### Run without installing

::: code-group
```sh [npm]
npx -p cs2-inspect-lib cs2inspect --help
```
```sh [pnpm]
pnpm --package=cs2-inspect-lib dlx cs2inspect --help
```
```sh [yarn]
yarn dlx -p cs2-inspect-lib cs2inspect --help
```
```sh [bun]
bunx -p cs2-inspect-lib cs2inspect --help
```
:::

`yarn dlx` requires Yarn 2 or newer.

### Install globally

::: code-group
```sh [npm]
npm install -g cs2-inspect-lib
```
```sh [pnpm]
pnpm add -g cs2-inspect-lib
```
```sh [bun]
bun add -g cs2-inspect-lib
```
:::

Then run `cs2inspect --help`. Inside a project that already depends on the library, `npx cs2inspect` (or your package manager's equivalent) uses the local install.

## Create a link

```sh
cs2inspect encode --weapon AK_47 --paint 44 --seed 661 --float 0.15
```

## Read a link

Replace `$INSPECT_URL` with a link, or set it in your shell first.

```sh
cs2inspect decode "$INSPECT_URL"
cs2inspect info "$INSPECT_URL"
cs2inspect validate "$INSPECT_URL"
```

Embedded links decode offline. For legacy S/M links, `decode --help` lists the Steam options. Steam credentials passed as command-line arguments may appear in shell history and process listings; applications should prefer the [programmatic integration](./steam.md).

## Discover options

```sh
cs2inspect encode --help
cs2inspect decode --help
cs2inspect info --help
```

The CLI supports the common item creation fields. Use the TypeScript API for arrays of custom names and binary `blobdata`.
