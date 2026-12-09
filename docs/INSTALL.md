# Install The Monero Wallet

Pick your device. Every version is the same wallet; each one keeps its own encrypted copy of your wallets on that device.

- [Windows](#windows)
- [macOS](#macos)
- [Linux](#linux)
- [Android](#android)
- [iPhone and iPad](#iphone-and-ipad)
- [Any browser](#any-browser)
- [Moving a wallet to another device](#moving-a-wallet-to-another-device)
- [Updating and removing](#updating-and-removing)

All desktop downloads are on the [latest release](https://github.com/themonerowallet/wallet/releases/latest) page. Want to check a file before running it? See [VERIFY.md](VERIFY.md).

## Windows

Windows 10 or 11, 64-bit.

1. Download the file ending in `-win-x64.exe`.
2. Open it. Windows may show **"Windows protected your PC"**, because the app is not yet signed with a Microsoft-recognised certificate. Click **More info**, then **Run anyway**.
3. Follow the installer. The wallet starts when it finishes and adds a Start menu entry.

## macOS

macOS 12 (Monterey) or newer.

1. Download the right disk image for your Mac:
   - Apple silicon (M1 and later): the file ending in `-mac-arm64.dmg`
   - Intel: the file ending in `-mac-x64.dmg`

   Not sure? Open the Apple menu, then **About This Mac**. "Chip: Apple M…" means Apple silicon; "Processor: Intel" means Intel.
2. Open the disk image and drag **The Monero Wallet** to **Applications**.
3. Open it from Applications. macOS will say it could not verify the app, because the app is not yet signed with an Apple Developer ID. Click **Done**.
4. Open **System Settings**, then **Privacy & Security**, scroll down to the message about The Monero Wallet and click **Open Anyway**. Confirm with your password or Touch ID. On macOS 14 and earlier you can instead Control-click the app, choose **Open**, then **Open** again.

You only do this once. The first time you scan a QR code, macOS asks whether the wallet may use the camera.

## Linux

64-bit (x86_64).

**Debian, Ubuntu, Linux Mint and relatives:** download the file ending in `-linux-amd64.deb`, then:

```sh
sudo apt install ./The-Monero-Wallet-*-linux-amd64.deb
```

**Other distributions:** download the file ending in `-linux-x86_64.AppImage`, then:

```sh
chmod +x The-Monero-Wallet-*-linux-x86_64.AppImage
./The-Monero-Wallet-*-linux-x86_64.AppImage
```

On Ubuntu 24.04 and newer, AppImages built on Chromium cannot start their sandbox unless the system allows it. Use the `.deb` there. The app is never run without its sandbox.

## Android

1. Open [app.themonerowallet.com](https://app.themonerowallet.com) in Chrome or Brave.
2. Open the browser menu and choose **Install app** (or **Add to Home screen**).

The wallet gets its own icon and window, opens full screen and starts without a connection after the first visit.

## iPhone and iPad

1. Open [app.themonerowallet.com](https://app.themonerowallet.com) in Safari.
2. Tap the **Share** button, then **Add to Home Screen**.

Apple does not allow apps from outside its App Store, so there is no file to download for iOS.

## Any browser

Open [app.themonerowallet.com](https://app.themonerowallet.com) in a current version of Chrome, Edge, Brave, Firefox or Safari. Nothing is installed. Avoid private or guest windows for a wallet you want to keep: they erase their data when closed.

## Moving a wallet to another device

Each device has its own storage. To use the same wallet somewhere else:

- **Recovery phrase:** on the new device choose **Restore with a recovery phrase** and type your 25 words. The wallet then scans the blockchain from the date you give it.
- **Backup file:** in **Settings, Backup file** save the encrypted file, copy it to the new device and choose **Restore from a backup file**. It carries every wallet, label, note and contact, and opens with the same password.

## Updating and removing

- **Updating the desktop app:** download the newer version and install it over the old one. Your wallets stay where they are. New versions are announced on the [releases page](https://github.com/themonerowallet/wallet/releases).
- **Updating the web and phone versions:** they update themselves. When a new version is ready the wallet shows a **Lock and update** bar.
- **Removing:** make sure you have your recovery phrase on paper first. Uninstalling the desktop app leaves its encrypted data on the computer; **Settings, Remove data, Erase everything** inside the wallet removes it.
