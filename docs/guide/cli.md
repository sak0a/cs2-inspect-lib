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

Embedded links decode offline. Legacy S/M links need Steam: pass `--enable-steam` and credentials. Each credential can also come from an environment variable, which keeps it out of shell history and process listings:

| Option | Environment variable |
| --- | --- |
| `--steam-username` | `STEAM_ACCOUNT_NAME` or `STEAM_USERNAME` |
| `--steam-password` | `STEAM_PASSWORD` |
| `--steam-shared-secret` | `STEAM_SHARED_SECRET` (Steam Mobile Authenticator) |
| `--steam-mafile` | `STEAM_MAFILE` |
| `--steam-refresh-token` | `STEAM_REFRESH_TOKEN` |
| `--steam-token-store` | `STEAM_TOKEN_STORE` |

```sh
export STEAM_REFRESH_TOKEN=...   # or STEAM_ACCOUNT_NAME + STEAM_PASSWORD + STEAM_SHARED_SECRET
cs2inspect --enable-steam decode "$INSPECT_URL"
cs2inspect --enable-steam steam-status
```

These are global options, so they go before the command. `cs2inspect --help` lists all of them. See [Steam integration](./steam.md#steam-login-steam-guard) for what each one does.

## Discover options

```sh
cs2inspect encode --help
cs2inspect decode --help
cs2inspect info --help
```

The CLI supports the common item creation fields. Use the TypeScript API for arrays of custom names and binary `blobdata`.
