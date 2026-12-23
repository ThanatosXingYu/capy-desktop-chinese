#!/usr/bin/env node
import { restorePatch } from "./lib/patch.mjs";

const args = process.argv.slice(2);
const i = args.indexOf("--app-dir");
try {
  restorePatch({
    appDir: i >= 0 ? args[i + 1] : undefined,
    kill: args.includes("--kill"),
    force: args.includes("--force"),
  });
} catch (e) {
  console.error("✗ " + (e && e.message ? e.message : e));
  process.exit(1);
}
