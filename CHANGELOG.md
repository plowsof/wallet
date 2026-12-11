# Changelog

All notable changes to The Monero Wallet. Dates are UTC.

## 1.6.0 (2026-12-11)

Usage counts learn how far a new user gets. Wallets, keys and backups are unchanged.

### Wallet (web)
- The anonymous usage counts can now say, once for each step, how far the app has come on a device: password set, first wallet, recovery phrase confirmed, first payment in or out, and opened again the next day or week. The note that makes "once" possible stays on the device
- When the app is put away it reports roughly how long the visit lasted and the order of the screens used
- A new device reports whether it arrived from our website, a search engine, another site or no link at all, never the address itself
- As before there is no ID, address, amount, key or internet address in a report, and Settings › Security › Share anonymous usage counts switches all of it off

## 1.5.0 (2026-12-10)

Notices and switches from the makers, without a new release. Wallets, keys and backups are unchanged.

### Wallet (web)
- The app reads a small settings file from its own address. It can show a short notice on the home screen (which you can dismiss), hide the Buy & swap screen, switch price lookups off, or make the app skip a public node that misbehaves
- The file can only take things away or show text. It cannot add a node, change an address or reach keys. Links in a notice can only go to this project's own sites, and a notice that asks for a phrase, key or password is never shown
- Reading the file sends nothing about you or your wallet

## 1.4.1 (2026-12-10)

Passphrase fixes. Wallets, keys and backups are unchanged.

### Wallet (web)
- **A passphrase now works with a 16-word Polyseed phrase.** It is applied as a seed offset, the way Feather and Monero's own wallets do it, so a Polyseed wallet created with a passphrase elsewhere can be restored here. The rarer "encrypted Polyseed" kind keeps working
- **A wallet restored with a passphrase no longer shows a recovery phrase.** The engine holds different words with the passphrase already applied, and those words alone would open the wallet. The recovery phrase screen now says that your own 25 words and your passphrase are the backup
- A wallet restored from a 16-word Polyseed phrase no longer shows a converted 25-word phrase. The screen says that your 16 words are the backup
- Usage counts never say whether a restore used a passphrase

## 1.4.0 (2026-12-10)

Anonymous usage counts, so we can see which features people use and where the app breaks. Wallets, keys and backups are unchanged.

### Wallet (web)
- **Anonymous usage counts, on by default and easy to switch off** (Settings › Security › Share anonymous usage counts). A report names what happened, such as "a wallet was created" or "a payment was sent", with the app version, how the app runs and the browser language. It never contains an ID, address, amount, key, recovery phrase, transaction ID, wallet name or internet address, and times are kept to the hour. When switched off, nothing is queued or sent
- Sync time and errors are reported only as coarse buckets and categories, never as message text
- About shows a contact address: contact@themonerowallet.com

## 1.3.1 (2026-12-10)

Easier for MyMonero users. Wallets, keys and backups are unchanged.

### Wallet (web)
- A link to the app ending in `#restore` opens the restore screen directly, for new visitors and, after unlocking, for existing users. The guide for MyMonero users links there
- The restore screen says which phrases work: 25-word Monero, 16-word Polyseed and 13-word MyMonero
- Rescan can start from a month and year, not only from a block height. Useful when a restored wallet shows too little because the start date was too late

## 1.3.0 (2026-12-10)

Faster connections, honest progress while scanning, and a way back in for MyMonero users. Wallets, keys and backups are unchanged.

### Wallet (web)
- **Faster, sturdier node connection.** The wallet now asks several public nodes at once and uses the fastest one that is up to date, instead of trying them one by one. A node that is down or slow no longer delays opening the wallet. The built-in list grew from 3 to 12 nodes run by different operators, each checked for HTTPS and browser access on every path the wallet uses
- The wallet keeps using the node that worked last time while it stays fast, so it doesn't hop between operators on every visit
- Node & sync shows the node's response time, and a new "Find a faster node" button checks the public nodes again
- The wallet reconnects by itself when the device comes back online
- **Time left while scanning.** The balance card and the sync status show an estimate such as "about 6 min left", measured from the actual scan speed
- Scan progress no longer drops back to 0% every 45 seconds during long scans, and it now counts from the restore point, so the bar moves evenly with the real work
- **Restore from MyMonero.** 13-word MyMonero phrases can be restored (the MyMonero service closed in January 2026). The keys are derived the MyMonero way and checked against independent test vectors, and the wallet opens with the same address as before
- Faster restores: the scan starts a week before the estimated height instead of two months, on top of the month the restore screen already steps back. That is roughly 38,000 fewer blocks to scan for a typical restore
- A wallet that is added or restored now opens on its home screen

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
