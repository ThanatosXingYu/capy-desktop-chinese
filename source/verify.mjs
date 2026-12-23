#!/usr/bin/env node
import fs from "node:fs";
import { verifyPatch, readAppVersion, isRunning, resolveAppDir, appPaths, backupPaths, readJson } from "./lib/patch.mjs";

const args = process.argv.slice(2);
const i = args.indexOf("--app-dir");
const appDir = resolveAppDir(i >= 0 ? args[i + 1] : undefined);
const ap = appPaths(appDir);
const bp = backupPaths();
const checks = verifyPatch({ appDir });
let all = true;
console.log(`Capy 版本: ${readAppVersion(ap.asar)}`);
console.log(`安装目录: ${appDir}`);
console.log(`运行中: ${isRunning() ? "是" : "否"}`);
for (const c of checks) {
  console.log(`${c.pass ? "✓" : "✗"} ${c.name}${c.detail ? " (" + c.detail + ")" : ""}`);
  if (!c.pass) all = false;
}
if (fs.existsSync(bp.installed)) {
  const m = readJson(bp.installed, {});
  console.log(
    `补丁: v${m.version}，应用时间 ${m.appliedAt}，词条 ${m.dictCount}，规则 ${m.ruleCount}，主进程 ${m.mainCount}`
  );
}
process.exit(all ? 0 : 1);
