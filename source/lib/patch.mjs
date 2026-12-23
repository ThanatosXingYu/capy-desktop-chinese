import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { parseAsar, readAllFiles, readFileFromAsar, writeAsar } from "./asar.mjs";
import { PAYLOAD_DIR, VERSION } from "../build.mjs";

export const PATCH_TAG = "CAPY-ZH-CN-BOOTSTRAP";
export const PATCH_END_TAG = "CAPY-ZH-CN-BOOTSTRAP-END";
export const SHELL_SCRIPT_TAG = "capy-zh-cn";

export function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

export function sleep(ms) {
  try {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  } catch (e) {}
}

export function isRunning() {
  if (process.platform !== "win32") return false;
  try {
    const out = execFileSync("tasklist", ["/FI", "IMAGENAME eq Capy.exe", "/NH"], { encoding: "utf8" });
    return /Capy\.exe/i.test(out);
  } catch (e) {
    return false;
  }
}

export function killApp() {
  if (process.platform !== "win32") return;
  try {
    execFileSync("taskkill", ["/IM", "Capy.exe", "/F"], { stdio: "ignore" });
  } catch (e) {}
}

export function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    return fallback;
  }
}

export function normalizeAppDir(dir) {
  if (!dir) return "";
  let p = String(dir).trim().replace(/^"|"$/g, "");
  if (/\.exe$/i.test(p)) p = path.dirname(p);
  return path.resolve(p);
}

export function resolveAppDir(explicit) {
  if (explicit) return normalizeAppDir(explicit);
  if (process.env.CAPY_APP_DIR) return normalizeAppDir(process.env.CAPY_APP_DIR);
  const candidates = [
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Programs", "Capy"),
    process.env.ProgramFiles && path.join(process.env.ProgramFiles, "Capy"),
    process.env["ProgramFiles(x86)"] && path.join(process.env["ProgramFiles(x86)"], "Capy"),
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(path.join(c, "resources", "app.asar"))) return c;
  }
  return candidates[0] || "";
}

export function appPaths(appDir) {
  return {
    appDir,
    resources: path.join(appDir, "resources"),
    asar: path.join(appDir, "resources", "app.asar"),
    renderer: path.join(appDir, "resources", "renderer"),
    shell: path.join(appDir, "resources", "renderer", "_shell.html"),
    engineOut: path.join(appDir, "resources", "renderer", "assets", "zh-cn.js"),
    locales: path.join(appDir, "locales"),
    zhPak: path.join(appDir, "locales", "zh-CN.pak"),
  };
}

export function backupPaths() {
  if (process.env.CAPY_ZH_CN_BACKUP_DIR) {
    const dir = path.resolve(process.env.CAPY_ZH_CN_BACKUP_DIR);
    return { dir, shell: path.join(dir, "_shell.html"), asar: path.join(dir, "app.asar"), meta: path.join(dir, "meta.json"), installed: path.join(dir, "installed.json") };
  }
  const base =
    process.platform === "win32"
      ? path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"), "Capy-ZH-CN", "backup")
      : path.join(os.homedir(), ".capy-zh-cn", "backup");
  return {
    dir: base,
    shell: path.join(base, "_shell.html"),
    asar: path.join(base, "app.asar"),
    meta: path.join(base, "meta.json"),
    installed: path.join(base, "installed.json"),
  };
}

export function readAppVersion(asarFile) {
  try {
    const parsed = parseAsar(asarFile);
    const buf = readFileFromAsar(asarFile, parsed, "package.json");
    return buf ? JSON.parse(buf.toString("utf8")).version : "unknown";
  } catch (e) {
    return "unknown";
  }
}

export function shellHasPatch(shellFile) {
  try {
    return fs.readFileSync(shellFile, "utf8").includes(`src="/assets/${SHELL_SCRIPT_TAG}.js"`);
  } catch (e) {
    return false;
  }
}

export function asarHasPatch(asarFile) {
  try {
    const parsed = parseAsar(asarFile);
    const buf = readFileFromAsar(asarFile, parsed, "out/main/main.js");
    return !!buf && buf.toString("utf8").startsWith(`/* ${PATCH_TAG}`);
  } catch (e) {
    return false;
  }
}

export function ensureOriginBackup(ap) {
  const bp = backupPaths();
  fs.mkdirSync(bp.dir, { recursive: true });
  const currentVersion = readAppVersion(ap.asar);
  const meta = readJson(bp.meta, null);
  const haveBackup = fs.existsSync(bp.shell) && fs.existsSync(bp.asar);
  if (haveBackup && meta && meta.appVersion === currentVersion) {
    return { bp, meta, currentVersion };
  }
  const patched = shellHasPatch(ap.shell) || asarHasPatch(ap.asar);
  if (haveBackup && patched) {
    throw new Error(
      `当前安装已被旧版补丁修改，且原始备份版本（${meta && meta.appVersion}）与当前版本（${currentVersion}）不一致；请先重新安装原版 Capy 后再打补丁`
    );
  }
  fs.copyFileSync(ap.shell, bp.shell);
  fs.copyFileSync(ap.asar, bp.asar);
  const newMeta = {
    appVersion: currentVersion,
    appDir: ap.appDir,
    createdAt: new Date().toISOString(),
    hadZhPak: fs.existsSync(ap.zhPak),
    shellSha256: sha256(fs.readFileSync(bp.shell)),
    asarSha256: sha256(fs.readFileSync(bp.asar)),
  };
  fs.writeFileSync(bp.meta, JSON.stringify(newMeta, null, 2) + "\n", "utf8");
  return { bp, meta: newMeta, currentVersion };
}

export function applyPatch(opts = {}) {
  const log = opts.log || console.log;
  const appDir = resolveAppDir(opts.appDir);
  if (!appDir || !fs.existsSync(path.join(appDir, "resources", "app.asar"))) {
    throw new Error("未找到 Capy 安装目录（缺少 resources/app.asar）；请用 --app-dir 指定 Capy 所在目录");
  }
  const ap = appPaths(appDir);
  if (isRunning()) {
    if (opts.kill) {
      log("• 检测到 Capy 正在运行，先关闭…");
      killApp();
      const t0 = Date.now();
      while (isRunning() && Date.now() - t0 < 8000) sleep(250);
    } else if (opts.force) {
      log("• Capy 正在运行：补丁会写入磁盘，界面在下次刷新/重启后生效");
    } else {
      throw new Error("Capy 正在运行，请先退出 Capy（或加 --kill 自动关闭，或加 --force 仅写入磁盘）");
    }
  }

  const buildInfo = readJson(path.join(PAYLOAD_DIR, "build-info.json"), null);
  const engineFile = path.join(PAYLOAD_DIR, "zh-cn.js");
  const bootstrapFile = path.join(PAYLOAD_DIR, "main-bootstrap.js");
  const pakFile = path.join(PAYLOAD_DIR, "zh-CN.pak");
  if (!buildInfo || !fs.existsSync(engineFile) || !fs.existsSync(bootstrapFile)) {
    throw new Error("payload 文件缺失，请先运行 node source/build.mjs");
  }
  const currentVersion = readAppVersion(ap.asar);
  if (opts.dryRun) {
    log(
      `• dry-run: Capy ${currentVersion}，词条 ${buildInfo.dictCount} 条，规则 ${buildInfo.ruleCount} 条，主进程词条 ${buildInfo.mainCount} 条，目录 ${appDir}`
    );
    return { dryRun: true, appVersion: currentVersion, appDir, ...buildInfo };
  }
  if (!buildInfo.supportedAppVersions.includes(currentVersion)) {
    if (opts.strictVersions === false) {
      log(`! 当前 Capy 版本 ${currentVersion} 不在已验证列表（${buildInfo.supportedAppVersions.join(", ")}）中，继续应用`);
    } else {
      throw new Error(
        `当前 Capy 版本 ${currentVersion} 尚未验证（已验证版本：${buildInfo.supportedAppVersions.join(", ")}）；如确认继续请加 --no-strict`
      );
    }
  }

  const { bp } = ensureOriginBackup(ap);

  fs.writeFileSync(ap.engineOut, fs.readFileSync(engineFile));
  log(`✓ 渲染进程词典已写入 ${path.relative(appDir, ap.engineOut)}（${buildInfo.dictCount} 条词条，${buildInfo.ruleCount} 条规则）`);

  let shell = fs.readFileSync(bp.shell, "utf8");
  if (!shell.includes(`src="/assets/${SHELL_SCRIPT_TAG}.js"`)) {
    const tag = `<script src="/assets/${SHELL_SCRIPT_TAG}.js"></script>`;
    if (shell.includes("</head>")) shell = shell.replace("</head>", `${tag}</head>`);
    else shell = tag + shell;
  }
  fs.writeFileSync(ap.shell, shell, "utf8");
  log("✓ _shell.html 已注入翻译引擎脚本");

  const parsed = parseAsar(bp.asar);
  const files = readAllFiles(bp.asar, parsed);
  const mainRel = "out/main/main.js";
  const mainBuf = files.get(mainRel);
  if (!mainBuf) throw new Error("app.asar 中缺少 out/main/main.js");
  const stripRe = new RegExp(
    `^/\\* ${PATCH_TAG}[\\s\\S]*?${PATCH_END_TAG} \\*/\\r?\\n?`
  );
  const mainSrc = mainBuf.toString("utf8").replace(stripRe, "");
  const bootstrap = fs.readFileSync(bootstrapFile, "utf8");
  files.set(mainRel, Buffer.from(bootstrap + "\n" + mainSrc, "utf8"));
  const tmpAsar = ap.asar + ".zh-cn-tmp";
  writeAsar(tmpAsar, parsed.header, files);
  fs.copyFileSync(tmpAsar, ap.asar);
  fs.unlinkSync(tmpAsar);
  log(`✓ app.asar 主进程引导已写入（${buildInfo.mainCount} 条词条，${buildInfo.mainRuleCount} 条规则）`);

  if (fs.existsSync(pakFile)) {
    fs.copyFileSync(pakFile, ap.zhPak);
    log("✓ locales/zh-CN.pak 已安装");
  } else {
    log("! 未找到 payload/zh-CN.pak，跳过 Chromium 语言包（不影响界面词典）");
  }

  const manifest = {
    version: VERSION,
    appliedAt: new Date().toISOString(),
    appVersion: currentVersion,
    appDir,
    dictCount: buildInfo.dictCount,
    ruleCount: buildInfo.ruleCount,
    mainCount: buildInfo.mainCount,
    mainRuleCount: buildInfo.mainRuleCount,
    shellSha256: sha256(fs.readFileSync(ap.shell)),
    asarSha256: sha256(fs.readFileSync(ap.asar)),
  };
  fs.writeFileSync(bp.installed, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  log(`✓ 汉化补丁已应用（v${VERSION}）`);
  return manifest;
}

export function restorePatch(opts = {}) {
  const log = opts.log || console.log;
  const bp = backupPaths();
  const installed = readJson(bp.installed, null);
  const appDir = resolveAppDir(opts.appDir || (installed && installed.appDir));
  if (!appDir || !fs.existsSync(path.join(appDir, "resources", "app.asar"))) {
    throw new Error("未找到 Capy 安装目录；请用 --app-dir 指定 Capy 所在目录");
  }
  const ap = appPaths(appDir);
  if (isRunning()) {
    if (opts.kill) {
      killApp();
      const t0 = Date.now();
      while (isRunning() && Date.now() - t0 < 8000) sleep(250);
    } else if (opts.force) {
      log("• Capy 正在运行：还原会写入磁盘，重启后生效");
    } else {
      throw new Error("Capy 正在运行，请先退出 Capy（或加 --kill 自动关闭，或加 --force 仅写入磁盘）");
    }
  }
  if (!fs.existsSync(bp.shell) || !fs.existsSync(bp.asar)) {
    log("• 未找到原始备份，当前可能未打补丁");
    return false;
  }
  fs.copyFileSync(bp.shell, ap.shell);
  fs.copyFileSync(bp.asar, ap.asar);
  if (fs.existsSync(ap.engineOut)) fs.unlinkSync(ap.engineOut);
  const meta = readJson(bp.meta, {});
  if (fs.existsSync(ap.zhPak) && !meta.hadZhPak) fs.unlinkSync(ap.zhPak);
  if (fs.existsSync(bp.installed)) fs.unlinkSync(bp.installed);
  log("✓ 已还原为原版 Capy");
  return true;
}

export function verifyPatch(opts = {}) {
  const appDir = resolveAppDir(opts.appDir);
  const ap = appPaths(appDir);
  const bp = backupPaths();
  const checks = [];
  const add = (name, pass, detail) => checks.push({ name, pass: !!pass, detail });
  const shell = fs.existsSync(ap.shell) ? fs.readFileSync(ap.shell, "utf8") : "";
  add("_shell.html 注入脚本", shell.includes(`src="/assets/${SHELL_SCRIPT_TAG}.js"`));
  add("zh-cn.js 存在", fs.existsSync(ap.engineOut), fs.existsSync(ap.engineOut) ? `${fs.statSync(ap.engineOut).size} bytes` : "");
  if (fs.existsSync(ap.engineOut)) {
    const eng = fs.readFileSync(ap.engineOut, "utf8");
    add("zh-cn.js 含引擎标记", eng.includes("__capyZhCnInstalled"));
    add("zh-cn.js 含词典", /var DICT = \{"[^"]+"/.test(eng));
  }
  try {
    const parsed = parseAsar(ap.asar);
    const main = readFileFromAsar(ap.asar, parsed, "out/main/main.js").toString("utf8");
    add("app.asar 含主进程引导", main.startsWith(`/* ${PATCH_TAG}`));
    add("app.asar 引导完整", main.includes(`${PATCH_END_TAG} */`));
    add("app.asar 主进程可解析(import 完整)", /^import\s/m.test(main) && main.includes('from "electron"'));
  } catch (e) {
    add("app.asar 可读取", false, String(e));
  }
  add("locales/zh-CN.pak 存在", fs.existsSync(ap.zhPak));
  add("原始备份存在", fs.existsSync(bp.shell) && fs.existsSync(bp.asar));
  return checks;
}
