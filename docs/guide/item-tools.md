---
description: Browser-safe /core entry, batch inspection, wire and game-data validation, item comparison and lossless editing.
---

# Batches, validation & editing

These APIs were added in 5.1. Everything from earlier versions — root imports, `CS2Inspect`, analyzers, codecs, CLI commands and Steam configuration — still works unchanged.

All of them import from `cs2-inspect-lib/core`.

| Task | Function |
| --- | --- |
| Inspect many links at once | `inspectBatch` |
| Check a link and explain problems | `diagnoseInspectLink` |
| Check an item can be encoded | `validateWireItem` |
| Check an item exists in the game catalog | `validateItemData` |
| List differences between two items | `compareItems` |
| Edit a link without losing unknown data | `decodeInspectDocument` |

## Entry points

```ts
// Browser-safe: no Steam, no Node built-ins
import { createInspectUrl, decodeMaskedUrl, diagnoseInspectLink } from 'cs2-inspect-lib/core'

// Authenticated Steam APIs (also available from the root import)
import { CS2Inspect, SteamClientManager } from 'cs2-inspect-lib/steam'
```

- `/core` has no runtime dependency on `node-cs2`, `steam-user`, Node built-ins or `Buffer`. It only needs `TextEncoder`, `TextDecoder`, typed arrays and `BigInt`.
- The root import (`cs2-inspect-lib`) still includes everything. Use `/core` explicitly in browser bundles.
- `/steam` re-exports the root API.
- CommonJS and ESM both work through package exports. Historical `cs2-inspect-lib/dist/*` imports remain supported.

## Batch inspection

```ts
import { inspectBatch } from 'cs2-inspect-lib/core'

const links = [embeddedLink, legacyLink, embeddedLink]
const controller = new AbortController()

const results = await inspectBatch(links, {
  steamClient: manager,      // optional: an initialized SteamClientManager
  signal: controller.signal, // optional: cancel the batch
  concurrency: 4,            // default 4, allowed 1–100
  onProgress: ({ completed, total, result }) => console.log(completed, total, result.status)
})

for (const result of results) {
  if (result.status === 'success') console.log(result.item)
  else console.error(result.index, result.error)
}
```

With a `CS2Inspect` instance, call `cs2.inspectBatch(links, options)`; it supplies its own manager and configuration.

**How results behave**

- Embedded links decode locally. Legacy S/M links go through the manager's existing queue and rate limit.
- Results keep the input order, including duplicates. `onProgress` fires once per input, in completion order.
- Duplicate links share one lookup within a batch (including failures). Duplicate successes share the **same item object** — clone before modifying. There is no cache between batches.
- The batch never retries.

**Errors**

- Malformed links and missing Steam prerequisites become per-item errors, not a rejected promise.
- Batch errors use the codes `CANCELLED`, `STEAM_REQUIRED` and `INSPECTION_FAILED`. Parser and Steam errors keep their original class and code.
- A throwing `onProgress` callback rejects the whole batch.

**Cancellation**

- Aborting settles waiting results, removes unsent requests from the manager queue and stops scheduling.
- A Steam request that was already sent is not recalled; it holds its queue slot until it responds or times out.
- Neither cancellation nor partial failure disconnects a shared manager.
- A custom structural resolver that ignores `signal` may keep working in the background.

## Validation

There are two independent checks:

```ts
import { validateWireItem, validateItemData, ITEM_DATA_VERSION } from 'cs2-inspect-lib/core'

const wire = validateWireItem(item)                            // can it be encoded?
const game = validateItemData(item, { mode: 'permissive' })    // does it match the game catalog?

console.log(ITEM_DATA_VERSION, wire.valid, game.valid, game.diagnostics)
```

Each diagnostic has `code`, `path`, `message` and `severity`.

### `validateWireItem` — can it be encoded?

- Reports invalid field paths and checks uint32/uint64 and finite float32 bounds.
- Strings and the full encoded message are limited to 10 MiB. The legacy 100-byte name limit is **not** applied here.
- Does not check that the item exists in the game.

### `validateItemData` — does it match the game catalog?

- Checks weapon/paint pairs and wear ranges against the bundled [ByMykel/CSGO-API](https://github.com/ByMykel/CSGO-API) snapshot used by the weapon enums. `ITEM_DATA_VERSION` is that snapshot's upstream commit.
- `mode: 'strict'` (default) rejects unknown weapons, paints and wear ranges. `mode: 'permissive'` turns unknown catalog entries into warnings, so new game content stays usable.
- Known incompatible weapon/paint pairs, invalid wire values and out-of-range wear fail in both modes.
- Wear endpoints are compared as float32. Paint `0` is vanilla with wear range `[0, 1]`.
- This is snapshot validation; it does not prove Steam would accept the item.

The legacy `Validator` / `validateItem` behavior is unchanged.

## Comparing items

```ts
import { compareItems } from 'cs2-inspect-lib/core'

const changes = compareItems(before, after)
// [{ path: 'stickers.0.rotation', before: 0, after: 90,
//    beforePresent: true, afterPresent: true }]
```

- Covers item fields, repeated names, stickers, keychains, variations, transforms and byte arrays.
- Floats compare by float32 value — no arbitrary epsilon.
- Array order matters, including custom names.
- Missing, explicit `undefined`, `0`, `-0`, `''` and `[]` are all distinct. A safe-integer `itemid` equals the same `bigint`.
- `customname` and `customnames` are compared as given, not reconciled.
- Legacy decoders fill defaults for some absent required fields. When original field presence matters, compare items from `InspectDocument` instead.

## Lossless editing

```ts
import { decodeInspectDocument } from 'cs2-inspect-lib/core'

const document = decodeInspectDocument(embeddedLink)
const edited = document
  .edit({ paintseed: 42, customnames: ['First', 'Second'] })
  .editAttachment('stickers', 0, { rotation: 90, offset_x: 0 })

const newLink = edited.toUrl()
```

`decodeInspectDocument` requires embedded framing and verifies the checksum for zero and nonzero masks. Unlike the legacy decoder, it never falls back to unframed or unchecked input. `new InspectDocument(bytes)` accepts raw item protobuf bytes; `ProtobufReader.decodeItemData` exposes raw decoding.

**What is preserved**

- With no edits, `toProtobuf()` returns identical bytes — field order, duplicate fields and noncanonical varints included.
- Editing a field removes every occurrence of it and appends the new value. All other raw segments keep their bytes and relative order.
- `blobdata` and unknown top-level fields are kept as opaque bytes.
- `editAttachment(collection, occurrenceIndex, patch)` edits one sticker, keychain or variation by its position on the wire (not by `slot`), keeping its unknown nested fields.

**Edit rules**

- `undefined` removes an optional scalar field. `customnames: []` removes all names.
- `customname` is a convenience alias unless `customnames` is also supplied.
- Required fields cannot be deleted. Attachments cannot be replaced wholesale through `edit`, so their unknown nested data is never lost by accident.
- Decoder limits still apply: 10 MiB message, 100 UTF-8 bytes per name, 1 KiB per attachment.
- Supported wire types: varint, fixed64, length-delimited, fixed32. Groups and malformed fields are rejected. Unknown length-delimited data is treated as opaque bytes.

**What is not preserved**

- Edited output is not guaranteed byte-identical or canonically ordered.
- `toUrl()` always uses a zero mask and a fresh checksum. The original URL spelling, mask and prefix are lost.
- The constructor copies its input, `toProtobuf()` returns a copy, and `item` returns a freshly decoded model.

## Diagnosing a link

```ts
import { diagnoseInspectLink } from 'cs2-inspect-lib/core'

const report = diagnoseInspectLink(link, { mode: 'permissive' })
report.type          // 'embedded' | 'inventory' | 'market' | 'invalid'
report.requiresSteam // true for legacy S/M links
report.valid
report.diagnostics   // codes such as URL_PARSE, WIRE_DECODE
report.item          // present for decodable embedded links
report.snapshot      // catalog version used for validation
```

- Diagnostics separate URL parsing (`URL_PARSE`), strict embedded decoding (`WIRE_DECODE`, including checksum errors) and game-data errors.
- A valid legacy link only proves its syntax — not that the item exists or the account can access it.
- Diagnostics never sign in or contact Steam. `analyzeInspectUrl`, `analyzeUrl` and `UrlAnalyzer` behave as before.
