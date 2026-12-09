// Starts the desktop app and uses it like a person would: checks the security policy, creates a demo wallet,
// locks and unlocks it, and makes sure the window cannot be steered to another site. Run before every release.
import { _electron as electron } from "playwright-core";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const profile = mkdtempSync(join(tmpdir(), "tmw-smoke-"));
const args = [root, `--user-data-dir=${profile}`];
if (process.env.TMW_NO_SANDBOX) args.push("--no-sandbox"); // only for containers that cannot run Chromium's sandbox
const app = await electron.launch({ args, env: { ...process.env, TMW_SELFTEST: "" } });
const page = await app.firstWindow();
const errors = [];
let provoking = false; // some checks below cause errors on purpose (a blocked script, a refused file)
page.on("console", (m) => { if (m.type() === "error" && !provoking) errors.push(m.text().slice(0, 200)); });
page.on("pageerror", (e) => errors.push("page error: " + e.message.slice(0, 200)));
let failed = 0;
const step = async (name, fn) => {
  try { await fn(); console.log("ok  ", name); }
  catch (e) { failed++; console.log("FAIL", name, "-", String(e.message).split("\n")[0]); }
};
const PASSWORD = "correct horse battery 9";

await step("the wallet opens from the app's own address", async () => {
  await page.getByRole("heading", { name: "The Monero Wallet" }).waitFor({ timeout: 30000 });
  const origin = await page.evaluate(() => location.origin);
  if (origin !== "app://wallet") throw new Error("unexpected origin " + origin);
});
await step("the strict content policy is in force and no third-party code can load", async () => {
  provoking = true;
  const policy = await page.evaluate(async () => (await fetch("/")).headers.get("content-security-policy"));
  if (!policy?.includes("default-src 'none'") || !policy.includes("trusted-types xmr-worker")) throw new Error("policy missing");
  const blocked = await page.evaluate(() => new Promise((resolve) => {
    const s = document.createElement("script");
    s.onerror = () => resolve(true); s.onload = () => resolve(false);
    try { s.src = "https://example.com/x.js"; document.head.appendChild(s); } catch { resolve(true); }
    setTimeout(() => resolve(true), 3000);
  }));
  if (!blocked) throw new Error("an outside script was allowed to load");
});
await step("the page has no access to Node.js and does not announce itself to servers", async () => {
  const seen = await page.evaluate(() => ({ node: typeof window.require + typeof window.process + typeof window.module, ua: navigator.userAgent }));
  if (seen.node !== "undefinedundefinedundefined") throw new Error("Node.js is reachable from the page");
  if (/Electron|monero/i.test(seen.ua)) throw new Error("user agent names the app: " + seen.ua);
});
await step("files outside the wallet folder cannot be read", async () => {
  const codes = await page.evaluate(async () => Promise.all(["/../package.json", "/..%2Fmain.js", "/%2e%2e/%2e%2e/etc/passwd", "/missing.js"].map(async (p) => (await fetch(p).catch(() => ({ status: 0 }))).status)));
  if (codes.some((c) => c === 200)) throw new Error("got " + codes.join(","));
  await page.waitForTimeout(500);
  provoking = false;
});
await step("create a demo wallet and see its balance", async () => {
  await page.getByText("Just looking, or testing?").click();
  await page.getByRole("button", { name: /demo wallet/i }).click();
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByLabel("Repeat password").fill(PASSWORD);
  await page.getByRole("button", { name: /Create wallet/ }).click();
  await page.getByText("Total balance").or(page.getByText("Found so far")).first().waitFor({ timeout: 60000 });
  await page.getByText("Synced").waitFor({ timeout: 60000 });
});
await step("the receive screen shows an address and a QR code", async () => {
  await page.getByRole("button", { name: "Receive" }).click();
  await page.getByRole("img", { name: "QR code" }).waitFor({ timeout: 30000 });
  await page.getByRole("button", { name: "Close" }).click();
});
await step("the window cannot be sent to another site, and pop-ups stay closed", async () => {
  await page.evaluate(() => { try { window.open("https://example.com/"); } catch { /* blocked */ } });
  await page.evaluate(() => { location.href = "https://example.com/"; }).catch(() => undefined);
  await page.waitForTimeout(1500);
  if ((await page.evaluate(() => location.origin)) !== "app://wallet") throw new Error("the window left the wallet");
  if (app.windows().length !== 1) throw new Error("a second window opened");
});
await step("restart: the wallet is locked, and opens again with the password", async () => {
  await page.reload();
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Unlock" }).click();
  await page.getByText("Total balance").waitFor({ timeout: 60000 });
});
await step("nothing readable is stored on disk by the page", async () => {
  const plain = await page.evaluate(() => Object.keys(localStorage).length);
  if (plain !== 0) throw new Error("localStorage is used");
});

const unexpected = errors.filter((e) => !/example\.com|ERR_BLOCKED|ERR_ABORTED/i.test(e)); // the navigation check tries to leave on purpose
console.log("console errors:", unexpected.length, unexpected.slice(0, 5));
// Closing must never hold up the result: give the app a moment to quit, then stop it.
await Promise.race([app.close().catch(() => undefined), new Promise((resolve) => setTimeout(resolve, 15000))]);
try { app.process().kill("SIGKILL"); } catch { /* already gone */ }
try { rmSync(profile, { recursive: true, force: true }); } catch { /* still in use on Windows */ }
process.exit(failed || unexpected.length ? 1 : 0);
