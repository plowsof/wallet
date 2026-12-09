# Changelog

All notable changes to The Monero Wallet. Dates are UTC.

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
