#!/usr/bin/env node
// Copies the Budventure app (dist/) into the QualiFi site repo so it is served at
// https://qualifilab.com/projeler/budventure/app/. Removes files that no longer exist in dist/.
//
// Usage:
//   node scripts/sync-site.mjs            # copy into ../../qualifi-41598058 (default)
//   node scripts/sync-site.mjs --check    # only report differences, exit 1 if out of sync
//   QUALIFI_SITE=/path/to/site node scripts/sync-site.mjs
//
// It never commits or pushes. After syncing: in the site repo run the build and tests,
// commit public/projeler/budventure/app, push, then press Publish in Lovable.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, copyFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "dist");
const site = resolve(process.env.QUALIFI_SITE || join(root, "..", "..", "qualifi-41598058"));
const dest = join(site, "public", "projeler", "budventure", "app");
const checkOnly = process.argv.includes("--check");

if (!existsSync(join(site, "package.json"))) {
  console.error(`Site repo not found at ${site}. Set QUALIFI_SITE.`);
  process.exit(2);
}

const walk = (dir) => (existsSync(dir) ? readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)])) : []);
const hash = (f) => createHash("sha256").update(readFileSync(f)).digest("hex");
const srcFiles = new Map(walk(src).map((f) => [relative(src, f).replaceAll("\\", "/"), f]));
const destFiles = new Map(walk(dest).map((f) => [relative(dest, f).replaceAll("\\", "/"), f]));

const added = [], changed = [], removed = [];
for (const [rel, f] of srcFiles) {
  const d = destFiles.get(rel);
  if (!d) added.push(rel);
  else if (hash(f) !== hash(d)) changed.push(rel);
}
for (const rel of destFiles.keys()) if (!srcFiles.has(rel)) removed.push(rel);

const report = (label, list) => list.length && console.log(`${label} (${list.length}):\n  ${list.join("\n  ")}`);
report("New", added);
report("Changed", changed);
report("Removed", removed);
if (!added.length && !changed.length && !removed.length) {
  console.log("Site copy is already in sync with dist/.");
  process.exit(0);
}
if (checkOnly) process.exit(1);

for (const rel of [...added, ...changed]) {
  const to = join(dest, rel);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(srcFiles.get(rel), to);
}
for (const rel of removed) rmSync(join(dest, rel));
console.log(`Synced ${added.length + changed.length} file(s), removed ${removed.length}, into ${dest}`);
console.log("Next: build and test the site repo, commit public/projeler/budventure/app, push, then Publish in Lovable.");
