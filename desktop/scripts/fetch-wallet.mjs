// Downloads the wallet's web build and refuses anything that does not match wallet.lock.json.
// The desktop app therefore contains exactly the files published at https://app.themonerowallet.com/SHA256SUMS
// for the pinned version, and nothing else.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const lock = JSON.parse(readFileSync(join(here, "..", "wallet.lock.json"), "utf8"));
const out = join(here, "..", "wallet");
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

async function get(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { redirect: "error", cache: "no-store" });
      if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt === 4) throw err;
      await new Promise((r) => setTimeout(r, attempt * 1500));
    }
  }
}

const list = await get(`${lock.source}/SHA256SUMS`);
if (sha256(list) !== lock.sha256sums) {
  throw new Error(`The published file list has changed.\n  expected ${lock.sha256sums}\n  got      ${sha256(list)}\nThis build is pinned to wallet ${lock.version}; update wallet.lock.json only for a release you have checked.`);
}

rmSync(out, { recursive: true, force: true });
let count = 0;
for (const line of list.toString("utf8").split("\n")) {
  const m = line.match(/^([0-9a-f]{64})\s+\*?\.\/(.+)$/);
  if (!m) continue;
  const [, expected, rel] = m;
  const target = normalize(join(out, rel));
  if (!target.startsWith(out + sep)) throw new Error(`Unsafe path in the file list: ${rel}`);
  const bytes = await get(`${lock.source}/${rel.split("/").map(encodeURIComponent).join("/")}`);
  if (sha256(bytes) !== expected) throw new Error(`Checksum mismatch for ${rel}`);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, bytes);
  count++;
}
if (count < 10) throw new Error(`Only ${count} files were listed; that cannot be a full build.`);

// The app icon ships with the wallet build, so it is covered by the same checksums.
mkdirSync(join(here, "..", "build"), { recursive: true });
copyFileSync(join(out, "icons", "app-icon-1024.png"), join(here, "..", "build", "icon.png"));

console.log(`Wallet ${lock.version}: ${count} files verified against ${lock.source}/SHA256SUMS`);
