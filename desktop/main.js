// The Monero Wallet for desktop.
//
// This file is the whole desktop app. It opens one locked-down window and shows the same wallet
// files that https://app.themonerowallet.com serves (their checksums are pinned in wallet.lock.json).
// No wallet logic, keys or network code live here: the window runs the web build in Chromium's
// sandbox, with no access to Node.js, the file system or this process.
"use strict";

const { app, BrowserWindow, Menu, protocol, session, shell, systemPreferences } = require("electron");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "wallet");
const ORIGIN = "app://wallet";
const SITE = "https://themonerowallet.com";
const REPO = "https://github.com/themonerowallet/wallet";

// The same policy the website sends for the wallet: its own files only, no third-party code.
// connect-src allows any HTTPS host because you can point the wallet at your own Monero node.
const HEADERS = {
  "Content-Security-Policy": "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https: http://localhost:* http://127.0.0.1:*; media-src 'self' blob:; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-src 'none'; frame-ancestors 'none'; object-src 'none'; require-trusted-types-for 'script'; trusted-types xmr-worker",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Permissions-Policy": "camera=(self), microphone=(), geolocation=(), payment=(), usb=()",
  "Cache-Control": "no-cache",
};
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json", ".json": "application/json", ".txt": "text/plain; charset=utf-8",
};
// What the wallet page may ask for: the camera (to scan a payment QR code), the clipboard, and keeping its storage.
const ALLOWED_PERMISSIONS = new Set(["media", "clipboard-read", "clipboard-sanitized-write", "persistent-storage"]);

const selfTest = process.env.TMW_SELFTEST || ""; // used by the release build to check that the packaged app starts
let win = null;
let quitting = false;

protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true } }]);
app.enableSandbox();
// Monero nodes see an ordinary browser, not something that names this app.
app.userAgentFallback = app.userAgentFallback.replace(/\s(?:Electron|the-monero-wallet-desktop|TheMoneroWallet)\/\S+/gi, "");

function notFound() {
  return new Response("Not found", { status: 404, headers: { ...HEADERS, "Content-Type": "text/plain; charset=utf-8" } });
}

/** Serves the wallet's files, and nothing outside its folder. */
function serve(request) {
  let url;
  try { url = new URL(request.url); } catch { return notFound(); }
  if (url.host !== "wallet" || (request.method !== "GET" && request.method !== "HEAD")) return notFound();
  let rel;
  try { rel = decodeURIComponent(url.pathname); } catch { return notFound(); }
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT + path.sep)) return notFound();
  const type = TYPES[path.extname(file).toLowerCase()];
  let body;
  try { body = fs.readFileSync(file); } catch { return notFound(); }
  return new Response(request.method === "HEAD" ? null : body, { status: 200, headers: { ...HEADERS, "Content-Type": type || "application/octet-stream" } });
}

/** Links leave the app: they open in your normal browser, and only if they are https. */
function openOutside(target) {
  try {
    const url = new URL(target);
    if (url.protocol === "https:" && !selfTest) void shell.openExternal(url.toString());
  } catch { /* not a URL */ }
}

function lockDown(contents) {
  contents.on("will-navigate", (event, target) => { if (!target.startsWith(ORIGIN + "/")) { event.preventDefault(); openOutside(target); } });
  contents.on("will-redirect", (event, target) => { if (!target.startsWith(ORIGIN + "/")) event.preventDefault(); });
  contents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: "deny" }; });
  contents.on("will-attach-webview", (event) => event.preventDefault());
}

function createWindow() {
  win = new BrowserWindow({
    width: 1180, height: 820, minWidth: 380, minHeight: 600,
    title: "The Monero Wallet", backgroundColor: "#0d1814", show: false, autoHideMenuBar: true,
    webPreferences: {
      sandbox: true, contextIsolation: true, nodeIntegration: false, nodeIntegrationInWorker: false, webSecurity: true,
      webviewTag: false, navigateOnDragDrop: false, spellcheck: false, devTools: !app.isPackaged,
    },
  });
  win.once("ready-to-show", () => win.show());
  win.on("closed", () => { win = null; });
  // If the page's process crashes, load the wallet again. It comes back locked.
  win.webContents.on("render-process-gone", (_event, details) => {
    if (!quitting && win && !win.isDestroyed() && (details.reason === "crashed" || details.reason === "oom")) win.reload();
  });
  if (selfTest) win.webContents.once("did-finish-load", runSelfTest);
  void win.loadURL(ORIGIN + "/");
}

/** Release check: does the packaged app start and show the wallet, under the right policy? Writes the answer to a file and quits. */
async function runSelfTest() {
  const result = { ok: false, version: app.getVersion() };
  try {
    // Give the wallet up to 40 seconds to draw its first screen, then read what it shows.
    for (let i = 0; i < 40 && !result.heading; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      Object.assign(result, await win.webContents.executeJavaScript(`(async () => ({
        origin: location.origin,
        heading: document.querySelector("h1")?.textContent ?? "",
        policy: (await fetch("/")).headers.get("content-security-policy") ?? "",
        userAgent: navigator.userAgent,
      }))()`, true));
    }
    result.ok = result.origin === ORIGIN && result.heading.includes("The Monero Wallet") && result.policy.includes("trusted-types xmr-worker") && !/Electron/i.test(result.userAgent);
  } catch (err) { result.error = String(err); }
  try { fs.writeFileSync(selfTest, JSON.stringify(result, null, 1)); } catch { /* nowhere to write */ }
  app.exit(result.ok ? 0 : 1);
}

function buildMenu() {
  const mac = process.platform === "darwin";
  const link = (label, url) => ({ label, click: () => openOutside(url) });
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(mac ? [{ role: "appMenu" }] : []),
    { label: "File", submenu: [mac ? { role: "close" } : { role: "quit" }] },
    { role: "editMenu" },
    { label: "View", submenu: [{ role: "resetZoom" }, { role: "zoomIn" }, { role: "zoomOut" }, { type: "separator" }, { role: "togglefullscreen" }] },
    { role: "windowMenu" },
    { role: "help", submenu: [link("Guides", SITE + "/blog/"), link("How your keys are protected", SITE + "/security/"), link("Release notes and downloads", REPO + "/releases"), link("Report a problem", REPO + "/issues")] },
  ]));
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });
  app.on("web-contents-created", (_event, contents) => lockDown(contents));
  app.on("before-quit", () => { quitting = true; });
  app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
  app.on("activate", () => { if (!win) createWindow(); });

  app.whenReady().then(() => {
    protocol.handle("app", serve);
    const ses = session.defaultSession;
    const fromWallet = (contents) => { try { return !!contents && new URL(contents.getURL()).origin === ORIGIN; } catch { return false; } };
    ses.setPermissionCheckHandler((contents, permission, origin) => ALLOWED_PERMISSIONS.has(permission) && (origin === ORIGIN || fromWallet(contents)));
    ses.setPermissionRequestHandler((contents, permission, callback, details) => {
      if (!fromWallet(contents) || !ALLOWED_PERMISSIONS.has(permission)) return callback(false);
      if (permission !== "media") return callback(true);
      if ((details.mediaTypes || []).some((kind) => kind !== "video")) return callback(false); // the camera only, never the microphone
      if (process.platform === "darwin") return void systemPreferences.askForMediaAccess("camera").then(callback, () => callback(false));
      callback(true);
    });
    ses.setDevicePermissionHandler(() => false); // no USB, HID, serial or Bluetooth devices
    buildMenu();
    createWindow();
  });
}
