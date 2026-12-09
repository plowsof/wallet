# Check a download before you run it

A wallet is a target for fake downloads. Two checks tell you that a file is the one this project published. Both take a minute.

## 1. Only download from here

The only official sources are:

- `https://github.com/themonerowallet/wallet/releases`
- `https://themonerowallet.com`, which links to the page above
- `https://app.themonerowallet.com` for the web wallet

## 2. Compare the checksum

Every release includes a file called `SHA256SUMS.txt`. It lists a fingerprint for each download. If one byte of a file is changed, its fingerprint changes.

**Windows** (PowerShell):

```powershell
Get-FileHash .\The-Monero-Wallet-1.1.0-win-x64.exe -Algorithm SHA256
```

**macOS:**

```sh
shasum -a 256 The-Monero-Wallet-1.1.0-mac-arm64.dmg
```

**Linux**, with `SHA256SUMS.txt` in the same folder:

```sh
sha256sum --ignore-missing -c SHA256SUMS.txt
```

The value you get must match the line for that file in `SHA256SUMS.txt` exactly.

## 3. Check where it was built (optional, stronger)

A checksum list could be replaced together with the files if this page were ever tampered with. For that reason every release file also has a **signed build record** kept by GitHub, outside this repository's control. It states which repository and which workflow run produced the file.

With the [GitHub CLI](https://cli.github.com) installed:

```sh
gh attestation verify The-Monero-Wallet-1.1.0-linux-amd64.deb --repo themonerowallet/wallet
```

A pass means the file was built by this repository's [release workflow](../.github/workflows/release.yml) on GitHub's machines, and has not been changed since.

## What is inside the desktop app

The desktop app is the public wrapper in [`desktop/`](../desktop/) plus the wallet's web build. The build downloads that web build from `https://app.themonerowallet.com`, compares every file with the checksum list pinned in [`desktop/wallet.lock.json`](../desktop/wallet.lock.json), and stops if anything differs. The published list for the current web version is always at `https://app.themonerowallet.com/SHA256SUMS`.

## A warning about the limits

The installers are not yet signed with Apple or Microsoft publisher certificates, which is why your system asks you to confirm the first launch. The checks above are how you make up for that. If a download fails any of them, do not run it, and please [report it](../SECURITY.md).
