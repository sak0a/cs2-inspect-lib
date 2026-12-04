# CS2 Inspect Library

[![npm version](https://badge.fury.io/js/cs2-inspect-lib.svg)](https://www.npmjs.com/package/cs2-inspect-lib)
[![Documentation](https://img.shields.io/badge/docs-VitePress-orange)](https://sak0a.github.io/cs2-inspect-lib/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Sponsor](https://img.shields.io/badge/sponsor-♥-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/sak0a)
[![PayPal](https://img.shields.io/badge/PayPal-donate-0070ba?logo=paypal)](https://www.paypal.com/paypalme/sakoacom)

Encode and decode Counter-Strike 2 inspect URLs with TypeScript. Read embedded links offline, create previews with skins and stickers, or resolve legacy inventory and market links through Steam.

**[Read the documentation →](https://sak0a.github.io/cs2-inspect-lib/)**

## Install

Requires Node.js **22.12+**.

```sh
npm install cs2-inspect-lib
# or
pnpm add cs2-inspect-lib
yarn add cs2-inspect-lib
bun add cs2-inspect-lib
```

## Quick start

```ts
import { createInspectUrl, decodeMaskedUrl, WeaponType, WeaponPaints, type WeaponEconItem } from 'cs2-inspect-lib'

const item = {
  defindex: WeaponType.AK_47,
  paintindex: WeaponPaints.AK_47.CASE_HARDENED,
  paintseed: 661,
  paintwear: 0.15
} satisfies WeaponEconItem<WeaponType.AK_47>

const url = createInspectUrl(item)
const decoded = decodeMaskedUrl(url)
console.log(decoded.paintseed) // 661
```

Embedded links do not need Steam credentials. Legacy `S…A…D…` and `M…A…D…` links require an initialized Steam client — see the [Steam guide](https://sak0a.github.io/cs2-inspect-lib/guide/steam.html).

## What's included

- **Offline encoding and decoding** of inspect links, including nonzero XOR-mask tokens.
- **Full item data**: stickers, charms, variations, StatTrak, custom names and bigint item IDs.
- **Current protocol**: September 2026 fields `customnames`, `pet_food_expiration_date` and `blobdata`. The singular `customname` API still works.
- **Typed weapon and paint enums**, with per-weapon type checking.
- **Batch inspection, diagnostics, game-data validation, item comparison and lossless editing** (5.1).
- **Steam integration** through [node-cs2](https://github.com/sak0a/node-cs2), with request queuing and timeouts.
- **A CLI** for quick encoding and decoding.

## Entry points

| Import | Use it for |
| --- | --- |
| `cs2-inspect-lib` | Everything (Node.js) |
| `cs2-inspect-lib/core` | Browser-safe encoding, decoding, validation and editing — no Steam |
| `cs2-inspect-lib/steam` | Authenticated Steam APIs |

## CLI

```sh
npx -p cs2-inspect-lib cs2inspect encode --weapon AK_47 --paint 44 --seed 661 --float 0.15
npx -p cs2-inspect-lib cs2inspect --help
```

## Documentation

| Guide | Covers |
| --- | --- |
| [Getting started](https://sak0a.github.io/cs2-inspect-lib/guide/getting-started.html) | Install, first link, choosing an entry point |
| [Inspect links](https://sak0a.github.io/cs2-inspect-lib/guide/inspect-links.html) | Embedded vs. legacy links |
| [Creating items](https://sak0a.github.io/cs2-inspect-lib/guide/creating-items.html) | Stickers, charms, names, validation |
| [Weapons & paints](https://sak0a.github.io/cs2-inspect-lib/guide/weapon-data.html) | Enums, lookups, Doppler phases |
| [Steam integration](https://sak0a.github.io/cs2-inspect-lib/guide/steam.html) | Legacy links, queue, troubleshooting |
| [Batches, validation & editing](https://sak0a.github.io/cs2-inspect-lib/guide/item-tools.html) | 5.1 tools and the `/core` entry |
| [API reference](https://sak0a.github.io/cs2-inspect-lib/api.html) | Functions, configuration, errors |
| [Protocol compatibility](https://sak0a.github.io/cs2-inspect-lib/guide/protocol.html) | Protobuf fields and node-cs2 versions |

**Using an AI assistant?** Point it at [`llms.txt`](https://sak0a.github.io/cs2-inspect-lib/llms.txt) or [`llms-full.txt`](https://sak0a.github.io/cs2-inspect-lib/llms-full.txt) — the complete docs as plain Markdown.

## Related projects

- **[node-cs2](https://github.com/sak0a/node-cs2)** — Node.js client for the CS2 Game Coordinator. This library uses it for Steam lookups and protobuf schemas; use it directly for anything beyond inspection.

## Support

If this library saves you time, consider [sponsoring on GitHub](https://github.com/sponsors/sak0a) or a one-off [donation via PayPal](https://www.paypal.com/paypalme/sakoacom). Sponsorships help keep this library and node-cs2 in sync with CS2 updates.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, checks and data regeneration.

[Changelog](CHANGELOG.md) · [Report an issue](https://github.com/sak0a/cs2-inspect-lib/issues) · [MIT license](LICENSE)
