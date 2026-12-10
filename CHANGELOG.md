# Changelog

All notable changes to The Monero Wallet. Dates are UTC.

## 1.2.0 (2026-12-10)

A cleaner, calmer design for the web wallet. Wallets, keys and backups are unchanged.

### Wallet (web)
- Flat, solid controls: one orange button for the main action on each screen, outlined buttons for the rest, no glow or glass effects
- Form fields with clear borders and a sharp focus outline; corners are smaller throughout
- New typeface: IBM Plex Sans, with aligned figures for amounts; IBM Plex Mono only for addresses, keys and transaction IDs
- A simpler first screen: "Create a new wallet", "I already have a wallet" and a demo link. The wallet name and network moved under "More options" on the next step, and opening a backup file moved to the restore screen
- The home screen drops the row of status tiles; the 30-day summary shows on wide screens only
- Background images now work offline after the first visit
- The desktop build is pinned to this web version in `desktop/wallet.lock.json`; the desktop installers stay at 1.1.0 until the next desktop release

## 1.1.1 (2026-12-10)

A visual update to the web wallet. Wallets, keys and backups are unchanged.

### Wallet (web)
- The balance card shows the Monero symbol in muted colours, from the official Monero press kit
- The welcome and lock screens have a quiet photo background in the dark theme, with the controls on a glass panel

## 1.1.0 (2026-12-09)

A new look, a new logo and a more useful home screen. Wallets, keys and backups are unchanged: update and carry on.

### Wallet
- New dark glass design across every screen, with a matching light theme
- New home screen: balance card with Receive, Send and Scan, a 30-day chart of money in and out drawn from your own history, and status tiles for your recovery phrase, connection and auto-lock
- New wallets start in the dark theme; the theme setting still offers light and "follow my device"
- Optional alerts when a payment arrives, raised on your device
- New logo and app icons

### Downloads
- Installers are also offered directly at [themonerowallet.com/download](https://themonerowallet.com/download/), with the same checksums as here

## 1.0.0 (2026-12-09)

The first official release: on the web, as an installable app on phones, and as a desktop app for Windows, macOS and Linux.

### Wallet
- Create, restore (25-word phrase, 16-word Polyseed, private keys) and view-only wallets; several wallets under one password
- Send with a review screen, send-all, QR scanning, payment links, contacts, private notes, CSV export
- Fresh receiving addresses with private labels
- Payment proofs (create and check), message signing, coin freeze
- Encrypted backup file to move wallets between devices
- Your own node or checked public nodes with automatic switching
- Auto-lock, hidden balances, clipboard clearing, look-alike address warning
- Safe re-send when a connection drops during a payment
- Saved payment history shows at once after unlocking

### Where it runs
- Desktop apps for Windows, macOS (Apple silicon and Intel) and Linux (`.deb` and `.AppImage`). They contain the same wallet as the website, in a sandboxed window.
- Installable as an app from the browser on Android, iPhone and iPad, with offline start
- Tor onion services for the wallet and the website. Opened from its onion address, the wallet accepts Monero nodes with an `.onion` address.
