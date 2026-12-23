#!/usr/bin/env node
import { applyPatch } from "./lib/patch.mjs";

const args = process.argv.slice(2);
const valueOf = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
try {
  applyPatch({
    appDir: valueOf("--app-dir"),
    kill: args.includes("--kill"),
    force: args.includes("--force"),
    dryRun: args.includes("--dry-run"),
    strictVersions: !args.includes("--no-strict"),
  });
} catch (e) {
  console.error("✗ " + (e && e.message ? e.message : e));
  process.exit(1);
}
