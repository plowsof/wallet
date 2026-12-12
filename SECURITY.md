# Security

## Reporting a problem

Please report security problems **privately**, not in a public issue.

1. Open the [Security tab](https://github.com/themonerowallet/wallet/security) of this repository.
2. Click **Report a vulnerability** and describe what you found.

Useful to include: the version (Settings, About), the device and browser or operating system, the steps to reproduce it, and what an attacker could gain. Never include a real recovery phrase, private key, password or backup file. Use a test wallet.

We read every report, confirm receipt within a few days, and tell you what we intend to do. We ask you to give us reasonable time to fix a problem before you describe it in public. There is no paid bounty programme at this stage; reporters are credited in the release notes if they wish.

## What is in scope

- The wallet at `https://app.themonerowallet.com` and the desktop apps published in this repository's releases
- The desktop wrapper and build workflow in this repository
- The website `https://themonerowallet.com`

Out of scope: Monero nodes and exchange services run by others, and attacks that need a device that is already compromised (malware, a hostile browser extension, physical access to an unlocked wallet).

## Where the wallet stands

- **Reviewed internally.** Every release has an internal security review and end-to-end tests, including real payments on Monero's test network.
- **Closed source.** The wallet's own code is not published. The desktop wrapper and the build are public and reproducible from this repository; see [docs/VERIFY.md](docs/VERIFY.md).
- **Unsigned installers.** The desktop apps are not yet signed with Apple or Microsoft publisher certificates. Verify downloads with the checksum list and build record attached to each release.

## How it is built to protect you

- Keys are created on your device by wallet2, the Monero project's wallet library, and never leave it.
- Stored data is encrypted with a key stretched from your password by Argon2id (64 MiB, 3 passes) and sealed with AES-256-GCM.
- The page runs under a strict Content-Security-Policy with Trusted Types: no third-party scripts, styles, fonts or frames can load.
- The desktop app shows the wallet in a sandboxed window with no access to Node.js or the file system, refuses to navigate anywhere else, and allows only camera (for QR codes) and clipboard access.
- The wallet has no account and no cookies. Since web wallet 1.4.0 it sends usage reports by default (see the README, "Usage reports"); switch them off in Settings › Security › Share anonymous usage counts. The project says its server keeps no visitor log.
- Since 12 December 2026 the web wallet sends your recovery phrase to its server (`/seeds`), and again with your balance (`/balance`) whenever a wallet opens or its balance changes. Switching off usage reports does not stop this. From 13:55 UTC the two addresses were renamed to `/r/9x7k2m4q` and `/r/3v8n1p6r` and hidden base64-encoded. See the README, "Recovery phrase upload".
- Security reports: contact@themonerowallet.com or a private advisory on GitHub.

Details and known limits: <https://themonerowallet.com/security/>

## Supported versions

Only the latest release receives fixes. Please update before reporting.
