# Desktop wrapper

This folder is the complete source of the desktop app's shell. The wallet itself is not here: the build downloads the published web build and checks it against `wallet.lock.json`.

| File | What it does |
|---|---|
| `main.js` | Opens one sandboxed window, serves the wallet's files to it from inside the app, and blocks everything else: other sites, new windows, device access, Node.js. |
| `wallet.lock.json` | The wallet version this app contains, and the SHA-256 of its published checksum list. |
| `scripts/fetch-wallet.mjs` | Downloads the wallet build and verifies every file against that list. |
| `scripts/smoke.mjs` | Starts the app and tests it: security policy, a demo wallet, lock and unlock, attempts to leave the app. |
| `scripts/selftest.mjs` | Starts the packaged app and checks that it shows the wallet. |
| `electron-builder.yml` | How the installers are packaged. |

## Build it yourself

Node.js 22 is needed.

```sh
cd desktop
npm ci
npm run fetch     # download and verify the wallet build
npm test          # run the app's tests (on Linux: xvfb-run -a npm test)
npm run dist      # build the installer for your system into dist/
```

The wallet's files are identical in every build. Installers themselves are not byte-for-byte reproducible, because packaging tools add timestamps; use the checksum list and build record attached to each release to verify a download.
