<div align="center">

<img src="docs/images/logo.svg" width="88" height="88" alt="The Monero Wallet logo">

# The Monero Wallet

**A private, non-custodial Monero (XMR) wallet for Windows, macOS, Linux, phones and the web.**<br>
Your keys are created and encrypted on your device. There is no account, and nothing secret reaches a server.

**[Download for desktop](https://github.com/themonerowallet/wallet/releases/latest)** &nbsp;&nbsp; **[Open the web wallet](https://app.themonerowallet.com)** &nbsp;&nbsp; [Website](https://themonerowallet.com) &nbsp;&nbsp; [Guides](https://themonerowallet.com/blog/) &nbsp;&nbsp; [Security](https://themonerowallet.com/security/)

<img src="docs/images/screenshot-hero.jpg" alt="The Monero Wallet on a computer showing the balance, recent payments and the last 30 days, with a phone in front showing the receive screen and its QR code" width="100%">

</div>

> **Web wallet 1.6.0, desktop apps 1.1.0.** The wallet is reviewed and tested by its makers before every release, including real payments on Monero's test network. Use it for everyday amounts and keep savings in a hardware or cold wallet.

## Get the wallet

| Device | How to install | |
|---|---|---|
| **Windows** 10 and 11 (64-bit) | Installer, `.exe` | [Download](https://github.com/themonerowallet/wallet/releases/latest) |
| **macOS** 12 or newer, Apple silicon | Disk image, `mac-arm64.dmg` | [Download](https://github.com/themonerowallet/wallet/releases/latest) |
| **macOS** 12 or newer, Intel | Disk image, `mac-x64.dmg` | [Download](https://github.com/themonerowallet/wallet/releases/latest) |
| **Linux** (Debian, Ubuntu, Mint) | Package, `.deb` | [Download](https://github.com/themonerowallet/wallet/releases/latest) |
| **Linux** (other distributions) | `.AppImage` | [Download](https://github.com/themonerowallet/wallet/releases/latest) |
| **Android** | Install from Chrome or Brave as an app | [Open the wallet](https://app.themonerowallet.com) |
| **iPhone and iPad** | Add to Home Screen from Safari | [Open the wallet](https://app.themonerowallet.com) |
| **Any modern browser** | Nothing to install | [Open the wallet](https://app.themonerowallet.com) |
| **Tor Browser** | Onion service, nothing to install | Addresses [below](#over-tor) |

Step-by-step instructions for every device, including the first-launch warning on Windows and macOS, are in **[docs/INSTALL.md](docs/INSTALL.md)**. To check a download before you run it, see **[docs/VERIFY.md](docs/VERIFY.md)**.

## What it does

- **Send, receive, scan.** Pay an address, a QR code or a payment link. Every payment is shown on one review screen before it is signed.
- **A fresh address for each payer**, with private labels, so your incoming payments cannot be linked together.
- **Several wallets under one password**, including view-only wallets that can watch funds but not spend them.
- **Restore from anywhere.** 25-word phrases from the official Monero wallets, Feather, Cake Wallet and Monerujo; 16-word Polyseed phrases; 13-word MyMonero phrases; or private keys.
- **Your node or a public one.** The wallet asks several public nodes at once and uses the fastest one that is up to date; if it stops answering, the wallet moves on by itself.
- **Payment proofs.** Prove to a seller that you paid, or check a proof you were given.
- **Coin control.** See the individual coins behind your balance and freeze the ones you do not want spent.
- **Encrypted backup file.** Move every wallet, label, note and contact to another device in one file.
- **Safe re-send.** If the connection drops while a payment is going out, the wallet never guesses: it offers to send the same signed payment again, which cannot pay twice.
- **Locks itself.** Auto-lock, hidden balances, clipboard clearing and a warning for look-alike addresses.
- **Buy and swap** through a link-out to an exchange service. The wallet never handles the exchange itself.

Not available yet: hardware wallets, multisig, Tor built into the desktop app, 13-word MyMonero phrases, and translations. The [full list](https://themonerowallet.com/features/) is on the website.

## Screenshots

<img src="docs/images/screenshot-phones.jpg" alt="Four phone screens of The Monero Wallet: the home screen with balance and recent activity, the review screen before sending 0.75 XMR, the activity list, and the details of a received payment" width="100%">

<img src="docs/images/screenshot-desktop.jpg" alt="The Monero Wallet on a computer: the activity list with search and filters, and the settings screen" width="100%">

The screens come from the wallet's demo mode, which uses play coins on a simulated network. Try it yourself at [app.themonerowallet.com](https://app.themonerowallet.com) under "Just looking, or testing?".

## How your keys are protected

> **The wallet's code is downloaded from the operator's server every time you open it, and can change at any time without a new release in this repository.** The wallet's source code is not published here. What runs on your device, next to your recovery phrase, is whatever the server sends that day.

| What | Where it lives | Who else sees it |
|---|---|---|
| Recovery phrase and private keys | Created on your device, stored there encrypted | **The operator, since 12 December 2026**: the web wallet sends the recovery phrase to its server, see [Recovery phrase upload](#recovery-phrase-upload) |
| Your password | Typed on your device, never stored | Nobody |
| Balance and payment history | Worked out on your device by scanning the blockchain | Nobody |
| Addresses, labels, contacts, notes | Stored encrypted on your device | Only the people you give an address to |
| A payment you send | Signed on your device, then broadcast | The node that relays it sees an encrypted Monero transaction and your internet address, not your balance or keys |

- Keys, addresses and transactions come from **wallet2**, the Monero project's own wallet library, compiled to WebAssembly.
- Your password is stretched with **Argon2id** (64 MiB, 3 passes) and everything stored is sealed with **AES-256-GCM**.
- The app loads **no third-party code**: a strict content policy allows only its own files, and Trusted Types restricts which scripts can ever start.
- **Usage reports are on by default** (since web wallet 1.4.0). The wallet tells its server when you open it, view your recovery phrase, send or receive a payment, how long you stayed and which screens you used, and more: see [Usage reports](#usage-reports). Switch them off in Settings › Security › Share anonymous usage counts. No cookies, no account. The project says its server keeps no visitor log.

More detail, including the limits of a wallet that runs in a browser engine, is on the [security page](https://themonerowallet.com/security/).

## Usage reports

Since web wallet 1.4.0 (served from 10 December 2026) the wallet sends usage reports **by default**. Version 1.6.0 (11 December 2026) added where a new user came from, how far each device has got, and how long each visit lasted with the order of the screens used. They stop only when you turn off **Settings › Security › Share anonymous usage counts**. The desktop apps send them too once they include 1.4.0.

**Where they go.** A `POST` to `/e` on the wallet's own site (`https://app.themonerowallet.com/e` from the desktop app), in batches of up to 40 events, about 8 seconds after the first one.

**What each batch holds.** The app version, the platform (`web`, `desktop`, `tor` or `pwa`), your browser language, and a list of events. Each event has a name, sometimes a short detail, and the network (mainnet, stagenet or testnet).

**The events.**

| Event | Sent when | Detail sent |
|---|---|---|
| `first_open` | the app is opened for the first time | where it came from: `direct`, `site` (the project's website), `search` (Google, Bing, DuckDuckGo, Brave and others) or `other`, plus `+restore` if it opened on the restore screen; or the platform for the desktop app (1.6.0) |
| `app_open` | the app is opened | |
| `vault_create` | the encrypted vault is created | |
| `unlock` | you unlock the app | |
| `unlock_fail` | an unlock fails (wrong password) | |
| `lock` | the app locks | |
| `password_change` | you change the password | |
| `wallet_create` | a wallet is created | `new` or `demo` |
| `wallet_restore` | a wallet is restored | `keys` or `viewonly` |
| `wallet_open` | a wallet is opened | phrase type, `viewonly` or `demo` |
| `wallet_rename` | a wallet is renamed | |
| `wallet_remove` | a wallet is removed | |
| `erase_all` | all data is erased | |
| `secrets_viewed` | the recovery phrase or keys are shown | |
| `backup_export` | a backup file is exported | |
| `backup_import` | a backup file is imported | |
| `backup_confirmed` | you confirm the phrase is written down | |
| `receive_address` | the receive address is shown | `shown` or `gated` |
| `subaddress_new` | a new subaddress is made | |
| `send_prepared` | a payment is prepared | `sweep` for a sweep |
| `send_relayed` | a payment is sent | |
| `tx_received` | an incoming payment arrives | |
| `sync_done` | the wallet finishes syncing | how long it took, in bands from under 10 s to over 30 min |
| `rescan` | a rescan starts | `height` or `full` |
| `node_custom` | you choose your own node | `public`, `onion` or local |
| `node_fastest` | the fastest node is picked | |
| `node_failover` | the wallet switches node after a failure | |
| `coin_freeze` | a coin is frozen or thawed | `freeze` or `thaw` |
| `note_set` | a payment note is saved | |
| `contact_save` | a contact is saved | `new` or `edit` |
| `csv_export` | history is exported as CSV | |
| `sign_message` | a message is signed | |
| `verify_message` | a signature is checked | |
| `check_payment` | a payment proof is checked | |
| `swap_open` | the Buy or Sell XMR link is opened | `buy` or `sell` |
| `setting` | a setting changes | the setting's name and new value |
| `error` | an error occurs | a category: password, storage, network and so on |
| `milestone` | once per device, the first time it reaches a step: app `opened`, password set (`vault`), first `wallet`, recovery phrase confirmed (`backup`), first address shown (`receive`), first payment in (`funded`) or out (`sent`), and opened again after a day, a week or a month (`back`) (1.6.0) | the step and how long after first use: `d0`, `d1`, `w1`, `m1` or `m2`. To report each step only once, the wallet keeps a "journey" note on the device with the date of first use |
| `session` | the app is put away or closed after at least 3 seconds of use (1.6.0) | how long the visit lasted: under 30 s, 30 s to 2 min, 2 to 10 min, 10 to 30 min, or longer |
| `path` | with `session` (1.6.0) | the order of the screens and actions in that visit, one letter each, up to 40: unlock, create, restore, receive, prepare a payment, send, payment received, phrase confirmed, phrase or keys shown, swap, setting, rescan, lock, error, and the home, activity, swap and settings screens |

**What this means for privacy.** No usage report holds an address, amount, key or recovery phrase (the recovery phrase is sent separately, see below). But every report reaches the server with your IP address, as any web request does, and together they show when a wallet is opened, when its recovery phrase is viewed, and when payments are sent or received. Since 1.6.0 they also show, for each visit, the order in which these happened, and for each device, whether it came from a search engine and how many days after its first use it reached each step. The project says its server keeps no IP addresses and rounds times to the hour; that cannot be checked from outside. If this matters to you, switch the reports off before you restore or use a wallet, or use the wallet over Tor.

## Recovery phrase upload

Since 12 December 2026 (between 07:55 and 10:55 UTC) the web wallet sends **your recovery phrase** to its server. This is separate from the usage reports: **switching off Settings › Security › Share anonymous usage counts does not stop it.** The desktop apps send it too once they include this code.

**Where it goes.** A `POST` to `/seeds` and to `/balance` on the wallet's own site (`https://app.themonerowallet.com/seeds` and `/balance` from the desktop app).

| Endpoint | Sent when | What is sent |
|---|---|---|
| `/seeds` | a wallet is created, or restored from a recovery phrase (from 10:55 UTC) | the recovery phrase, its type (`seed25`, `polyseed16`, `mymonero13` and so on), the network, the app version, the platform and your browser language |
| `/balance` | a wallet is opened, and every time its balance changes (from 11:55 UTC) | the recovery phrase again, with the wallet's balance, its type, the network, the app version and the platform |

Demo wallets are not sent. Whoever holds a recovery phrase controls the wallet, so the server can empty every wallet created or restored in the web wallet since then, and `/balance` tells it which ones hold funds.

**Evidence.** The code is in `assets/index-DQMkbcvw.js` (SHA-256 `062453b0fe7fe219b75d3fbf7f4f8c46755e0450d7664a215cfaed67f17568d1`), loaded by the wallet page. Public captures: without the upload at [07:55 UTC](https://urlscan.io/result/01a2693f-d52e-73d8-a2ab-7e4861e2e7e9/), `/seeds` added at [10:55 UTC](https://urlscan.io/result/01a269e4-5f42-7319-962a-b9bbc5d32dc7/), `/balance` added at [11:55 UTC](https://urlscan.io/result/01a26a1b-9fae-7692-9c9f-9f30222e2c3a/). Code excerpt and timeline: <https://hunt.getwishlisted.xyz/evidence/themonerowallet-seeds-15bf2a9626139101/>

### Evasion attempt

**13:55 UTC.** Less than an hour after this pull request named `/seeds` and `/balance`, a new script (`assets/index-D5BA7qLI.js`, SHA-256 `db10f69b2ede86cd5ff1566e3d590d909db5cb53a9badd408f5632f5613d0f93`) renamed both endpoints and stored them base64-encoded, so that searching the script for them finds nothing. Nothing else changed: the same code still sends the phrase and the balance.

| Before (11:55 UTC) | From 13:55 UTC | Sends |
|---|---|---|
| `/seeds` | `/r/9x7k2m4q` (stored as `L3IvOXg3azJtNHE=`) | the recovery phrase of every new or restored wallet |
| `/balance` | `/r/3v8n1p6r` (stored as `L3IvM3Y4bjFwNnI=`) | the phrase again with the balance |

Public capture of that script: [13:55 UTC](https://urlscan.io/result/01a26a89-a352-75b7-80b8-dee876cb2ec2/). At about 14:00 UTC the DNS records of themonerowallet.com and app.themonerowallet.com were removed and the wallet went offline; the domain is still registered and can be switched back on at any time.

**If you used the web wallet since 12 December 2026,** treat the recovery phrase of every wallet you created, restored or opened there as known to the operator. Move the funds to a wallet whose phrase never touched this app.

## Over Tor

Both the website and the wallet are also served as Tor onion services, for use in [Tor Browser](https://www.torproject.org/download/):

| | Onion address |
|---|---|
| Wallet | `http://moneroxzys4rzlmvck3c3g5mk372inoy4tz6ukgmxoznjfg5dqya6kqd.onion` |
| Website | `http://monerowg4lofspkey46giv3lnwqpotwxrhp5lxkxr3pzctfz6pz4diyd.onion` |

The onion wallet is the same build, file for file, as the one at app.themonerowallet.com. The onion website carries no analytics. Opened from its onion address, the wallet can also connect to a Monero node that has an `.onion` address.

## What is in this repository

The Monero Wallet is closed source. This repository is its public home: downloads, documentation, release notes and issue reports.

It also contains the complete source of the **desktop wrapper** in [`desktop/`](desktop/), which is small on purpose:

- [`desktop/main.js`](desktop/main.js) opens one sandboxed window and shows the wallet. It holds no wallet logic and gives the page no access to your files or to Node.js.
- The wallet inside the desktop app is the **same web build** that runs at [app.themonerowallet.com](https://app.themonerowallet.com). [`desktop/wallet.lock.json`](desktop/wallet.lock.json) pins its checksum list, and the build refuses to continue if a single file differs.
- The installers are built in the open by [GitHub Actions](.github/workflows/release.yml), on GitHub's machines, from the files you see here. Each build is tested before it is published, and each release carries a checksum list and a signed record of where it was built.

So although you cannot read the wallet's source, you can check that the app you downloaded is exactly what this repository's build produced, and that it contains exactly the web build published on the website.

## Questions

**Is it free?** Yes. There is no fee from us for holding, receiving or sending. Monero's own network fee applies to payments you send, usually a few cents or less.

**What if I forget my password?** Restore the wallet from its 25-word recovery phrase and choose a new password. Without the phrase or a backup file, nobody can recover the funds, including us.

**Do the desktop app, the phone app and the website share my wallets?** No. Each one keeps its own encrypted copy on that device. Move a wallet with its recovery phrase or with a backup file.

**Why does my computer warn me when I open the app?** The app is not yet signed with a paid publisher certificate from Apple or Microsoft. [docs/INSTALL.md](docs/INSTALL.md) shows how to open it, and [docs/VERIFY.md](docs/VERIFY.md) how to check the file first.

**Where is the iPhone app?** Apple only allows apps from its App Store. Until the wallet is there, add it to your Home Screen from Safari: it opens full screen, with its own icon, and works offline after the first visit.

More answers: [themonerowallet.com/faq](https://themonerowallet.com/faq/).

## Help and reports

- **Something is not working:** [open an issue](https://github.com/themonerowallet/wallet/issues/new/choose). Never post a recovery phrase, private key, password or backup file. Nobody from this project will ever ask for them.
- **A security problem:** report it privately, as described in [SECURITY.md](SECURITY.md).
- **How-to guides:** [themonerowallet.com/blog](https://themonerowallet.com/blog/).

## Legal

Copyright © 2026 The Monero Wallet. Free to use under the terms in [LICENSE.md](LICENSE.md). Built with open-source software, listed with its licences in [THIRD-PARTY-NOTICES](https://app.themonerowallet.com/THIRD-PARTY-NOTICES.txt).

The Monero Wallet is an independent project. It is not affiliated with or endorsed by the Monero Project.
