---
description: Resolve legacy inventory and market inspect links through Steam and the CS2 Game Coordinator using node-cs2.
---

# Steam integration

Only legacy S/M links need Steam. Embedded links decode offline even when no Steam client is configured.

Steam access is handled by [node-cs2](https://github.com/sak0a/node-cs2), a Game Coordinator client maintained alongside this library. You don't need to install it separately; it's a dependency.

## Connect, inspect, disconnect

Provide credentials through your application's environment. Set `INSPECT_URL` to an actual inventory or market inspect link.

This example reads `STEAM_SHARED_SECRET` for accounts with the Steam Mobile Authenticator, so Steam Guard codes are generated automatically. See [Steam login & Steam Guard](#steam-login-steam-guard) for every option.

```ts
import { CS2Inspect } from 'cs2-inspect-lib'

async function main() {
  const url = process.env.INSPECT_URL
  if (!url) throw new Error('Set INSPECT_URL to a real inspect link')

  const cs2 = new CS2Inspect({
    steamClient: {
      enabled: true,
      username: process.env.STEAM_ACCOUNT_NAME,
      password: process.env.STEAM_PASSWORD,
      sharedSecret: process.env.STEAM_SHARED_SECRET,
      tokenStore: '.steam-tokens',
      requestTimeout: 30_000
    }
  })

  try {
    await cs2.initializeSteamClient()
    const item = await cs2.inspectItem(url)
    console.log(item)
  } finally {
    await cs2.disconnectSteamClient()
  }
}

main().catch(console.error)
```

Initialization must complete before a legacy link can be inspected. Steam authentication and Game Coordinator availability can fail independently of URL validity.

## Steam login & Steam Guard

The client logs in with node-cs2's [`NodeCS2.login()`](https://sak0a.github.io/node-cs2/guide/steam-login.html). It never waits on a terminal prompt: if Steam asks for a code it can't produce, initialization fails with a `SteamAuthenticationError`.

| Option | Purpose |
| --- | --- |
| `username`, `password` | Account name and password |
| `sharedSecret` | Base64 `shared_secret` of the Steam Mobile Authenticator. Steam Guard codes are generated automatically |
| `maFile` | Path to an unencrypted Steam Desktop Authenticator `.maFile`, instead of `sharedSecret` |
| `refreshToken` | Steam refresh token. Tried before the password; with only a token, no password is needed |
| `tokenStore` | Directory (or a `{ get, set, delete? }` object) that saves refresh tokens. Later logins reuse them and skip Steam Guard |
| `loginTimeout` | Timeout per login attempt in ms (default `30000`) |

Steam access is enabled when there is a `refreshToken`, or a `username` with a `password` or `tokenStore`. Only the options passed here are used; the library doesn't read `STEAM_*` variables itself.

- **Username and password only:** works when Steam doesn't ask for a Steam Guard code. If it does, login fails with `STEAM_GUARD_EMAIL_REQUIRED` or `TWO_FACTOR_REQUIRED` instead of waiting for terminal input; use one of the options below.
- **Mobile authenticator:** set `sharedSecret` or `maFile`. Logins then work unattended.
- **Email Steam Guard:** run `npx node-cs2 login --print-token` once, answer the email code, and pass the printed token as `refreshToken`. Refresh tokens last about 200 days.
- **Token store:** with `tokenStore`, the first password login saves a token and later starts use it. Add the directory to `.gitignore`.

Keep secrets out of source control and logs. `getConfigInfo()` omits credentials, Steam Guard secrets and tokens.

`SteamAuthenticationError.context` carries node-cs2's error `code` (for example `INVALID_CREDENTIALS`, `STEAM_GUARD_EMAIL_REQUIRED`, `TWO_FACTOR_MISMATCH` or `RATE_LIMITED`), the Steam `eresult` and `retryable`. Retry only when `retryable` is `true`; after `RATE_LIMITED`, wait at least 30 minutes.

## Reuse the top-level helper

After initializing an instance, pass its manager explicitly:

```ts
import { inspectItem } from 'cs2-inspect-lib'

const item = await inspectItem(url, {
  steamClient: cs2.getSteamClientManager()
})
```

Calling `inspectItem(legacyUrl)` without a manager throws `SteamNotReadyError`. It does not silently sign in.

## Queue and timeouts

| Setting | Default | Purpose |
| --- | --- | --- |
| `rateLimitDelay` | `1500` ms | Delay between queued requests |
| `maxQueueSize` | `100` | Maximum queued requests |
| `requestTimeout` | `10000` ms | Wait for an inspection response |
| `queueTimeout` | `30000` ms | Expire old queued requests |

Inspection responses are matched to the requested asset through `node-cs2`'s Promise API. A late response for a different asset cannot resolve the current request. Disconnecting rejects active and queued requests; it also cancels this library's request timer and queue delay. The upstream request may finish or time out afterward, and its result/rejection is safely ignored.

The GC response identifies the asset, not a unique request attempt. A late response for the same asset cannot be distinguished from a retry solely by this identifier.

Use `cs2.getSteamClientStats()` to inspect connection status and queue length. Steam results include `inspectUrl`, `queueStatus` and optional `steamMetadata` in addition to item fields.

## Troubleshooting

- `SteamNotReadyError`: check that Steam support is enabled and initialization completed.
- `SteamAuthenticationError`: check `error.context.code`. `STEAM_GUARD_EMAIL_REQUIRED` and `TWO_FACTOR_REQUIRED` mean a refresh token or shared secret is missing; `TWO_FACTOR_MISMATCH` usually means a wrong secret.
- `SteamTimeoutError`: check that the link references a real item and the Game Coordinator is available.
- `SteamQueueFullError`: reduce concurrent submissions or adjust the queue limit.

Live Steam authentication is not part of the offline test suite. A successful local build does not verify account access or GC availability.
