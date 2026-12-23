#!/usr/bin/env node
import fs from "node:fs";
import { verifyPatch, readAppVersion, isRunning, resolveAppDir, appPaths, backupPaths, readJson } from "./lib/patch.mjs";

const args = process.argv.slice(2);
const i = args.indexOf("--app-dir");
const appDir = resolveAppDir(i >= 0 ? args[i + 1] : undefined);
const ap = appPaths(appDir);
const bp = backupPaths();
const checks = verifyPatch({ appDir });
const patched = checks.filter((c) => c.pass).length >= 4;
console.log(`Capy 版本: ${readAppVersion(ap.asar)}`);
console.log(`安装目录: ${appDir}`);
console.log(`补丁状态: ${patched ? "已汉化" : "未打补丁（原版）"}`);
console.log(`运行中: ${isRunning() ? "是" : "否"}`);
console.log(`原始备份: ${fs.existsSync(bp.shell) && fs.existsSync(bp.asar) ? "存在" : "无"}`);
if (fs.existsSync(bp.installed)) {
  const m = readJson(bp.installed, {});
  console.log(`补丁版本: v${m.version}，应用时间 ${m.appliedAt}`);
  console.log(`词条: ${m.dictCount}，规则: ${m.ruleCount}，主进程词条: ${m.mainCount}`);
}
