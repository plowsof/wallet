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

| What | Where it lives | Who else sees it |
|---|---|---|
| Recovery phrase and private keys | Created on your device, stored there encrypted | Nobody |
| Your password | Typed on your device, never stored | Nobody |
| Balance and payment history | Worked out on your device by scanning the blockchain | Nobody |
| Addresses, labels, contacts, notes | Stored encrypted on your device | Only the people you give an address to |
| A payment you send | Signed on your device, then broadcast | The node that relays it sees an encrypted Monero transaction and your internet address, not your balance or keys |

- Keys, addresses and transactions come from **wallet2**, the Monero project's own wallet library, compiled to WebAssembly.
- Your password is stretched with **Argon2id** (64 MiB, 3 passes) and everything stored is sealed with **AES-256-GCM**.
- The app loads **no third-party code**: a strict content policy allows only its own files, and Trusted Types restricts which scripts can ever start.
- **No cookies, no trackers, no account** in the wallet. Its server keeps no visitor log. It sends anonymous usage counts (no IDs, addresses, amounts or keys) that you can switch off in Settings › Security.

More detail, including the limits of a wallet that runs in a browser engine, is on the [security page](https://themonerowallet.com/security/).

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
