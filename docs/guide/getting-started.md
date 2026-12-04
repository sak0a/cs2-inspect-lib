---
description: Install cs2-inspect-lib, create and decode your first CS2 inspect link offline, and choose the right entry point.
---

# Getting started

CS2 Inspect is a Node.js library for encoding and decoding Counter-Strike 2 inspect links. TypeScript declarations and a command-line tool ship with the package.

## Install

Use Node.js **22.12 or newer**.

::: code-group
```sh [npm]
npm install cs2-inspect-lib
```
```sh [pnpm]
pnpm add cs2-inspect-lib
```
```sh [yarn]
yarn add cs2-inspect-lib
```
```sh [bun]
bun add cs2-inspect-lib
```
:::

## Create and decode a link

This complete example works offline. No credentials are needed.

```ts
import {
  createInspectUrl,
  decodeMaskedUrl,
  WeaponType,
  WeaponPaints
} from 'cs2-inspect-lib'

const url = createInspectUrl({
  defindex: WeaponType.AK_47,
  paintindex: WeaponPaints.AK_47.CASE_HARDENED,
  paintseed: 661,
  paintwear: 0.15
})

const item = decodeMaskedUrl(url)
console.log(url)
console.log(item.defindex, item.paintindex, item.paintseed)
```

Wear is stored as a 32-bit float. A value such as `0.15` may decode to `0.15000000596046448`; compare approximately when testing.

## Pick an entry point

| Your task | Use |
| --- | --- |
| Decode an embedded link | `decodeMaskedUrl(url)` |
| Decode its hex token directly | `decodeMaskedData(hex)` |
| Identify a link without fetching data | `analyzeUrl(url)` |
| Create an embedded link | `createInspectUrl(item)` |
| Support embedded and legacy links | `CS2Inspect` with [Steam integration](./steam.md) |
| Inspect many links at once | `inspectBatch(links)` — see [batches](./item-tools.md#batch-inspection) |
| Decode in a browser | Import from `cs2-inspect-lib/core` — see [entry points](./item-tools.md#entry-points) |

The top-level functions are convenient for independent operations. Use a `CS2Inspect` instance when you want shared configuration or a Steam connection.

## CommonJS

```js
const { createInspectUrl, decodeMaskedUrl } = require('cs2-inspect-lib')

const url = createInspectUrl({
  defindex: 7, paintindex: 44, paintseed: 661, paintwear: 0.15
})
console.log(decodeMaskedUrl(url))
```

## Using an AI assistant?

The whole documentation is available as plain Markdown for LLMs: [`llms.txt`](/llms.txt) (index) and [`llms-full.txt`](/llms-full.txt) (everything in one file). Every page also has a **Copy page** button.

Next: learn [which links need Steam](./inspect-links.md), or [customize an item](./creating-items.md).
