// Starts the packaged app (the one that goes into the installer) and asks it to check itself:
// does it open the wallet from its own address, under the strict content policy? See runSelfTest in main.js.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const candidates = process.platform === "win32" ? [join(dist, "win-unpacked", "The Monero Wallet.exe")]
  : process.platform === "darwin" ? readdirSync(dist).filter((d) => d.startsWith("mac")).map((d) => join(dist, d, "The Monero Wallet.app", "Contents", "MacOS", "The Monero Wallet"))
  : [join(dist, "linux-unpacked", "the-monero-wallet")];
// On macOS both chip types are built; only the one matching this machine can run here.
const arch = process.arch === "arm64" ? /mac-arm64/ : /mac(?!-arm64)/;
const runnable = candidates.filter((c) => existsSync(c) && (process.platform !== "darwin" || arch.test(c)));
if (!runnable.length) { console.error("No packaged app found in", dist, candidates); process.exit(1); }

let failed = 0;
for (const exe of runnable) {
  const work = mkdtempSync(join(tmpdir(), "tmw-selftest-"));
  const report = join(work, "result.json");
  const args = [`--user-data-dir=${join(work, "profile")}`];
  const cmd = process.platform === "linux" ? "xvfb-run" : exe;
  const res = spawnSync(cmd, process.platform === "linux" ? ["-a", exe, ...args] : args, { env: { ...process.env, TMW_SELFTEST: report }, timeout: 120000, stdio: "inherit" });
  const result = existsSync(report) ? JSON.parse(readFileSync(report, "utf8")) : { ok: false, error: "the app wrote no report (exit " + res.status + ")" };
  console.log(exe, "\n", JSON.stringify(result, null, 1));
  if (!result.ok) failed++;
}
process.exit(failed ? 1 : 0);
