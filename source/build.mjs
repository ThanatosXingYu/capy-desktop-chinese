#!/usr/bin/env node
/**
 * 构建脚本：读取 source/ 下的词典与规则，生成 payload/ 下的运行时文件。
 *
 * 用法：
 *   node source/build.mjs           # 生成 payload/zh-cn.js、main-bootstrap.js、build-info.json
 *   node source/build.mjs --check   # 只校验 payload 是否与 source 一致（不写文件）
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const SOURCE_DIR = __dirname;
export const REPO_DIR = path.resolve(__dirname, "..");
export const PAYLOAD_DIR = path.join(REPO_DIR, "payload");
export const DICT_DIR = path.join(SOURCE_DIR, "dictionary");
export const VERSION = "1.1.0";
export const SUPPORTED_APP_VERSIONS = ["0.14.1", "0.13.3"];

export function readTsv(file) {
  const out = {};
  if (!fs.existsSync(file)) return out;
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  for (const line of lines) {
    if (!line || line.startsWith("#")) continue;
    const i = line.indexOf("\t");
    if (i < 0) continue;
    const en = line.slice(0, i).trim();
    const zh = line.slice(i + 1).trim();
    if (!en || !zh) continue;
    out[en] = zh;
  }
  return out;
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    if (fallback !== undefined) return fallback;
    throw new Error(`无法解析 JSON：${file}（${e.message}）`);
  }
}

export function loadDictionary() {
  const dict = {};
  const sources = [];
  const core = path.join(DICT_DIR, "source.tsv");
  if (fs.existsSync(core)) {
    Object.assign(dict, readTsv(core));
    sources.push("source.tsv");
  }
  for (const f of fs.readdirSync(DICT_DIR).filter((n) => /^batch-.*\.tsv$/.test(n)).sort()) {
    const part = readTsv(path.join(DICT_DIR, f));
    for (const [k, v] of Object.entries(part)) {
      if (k in dict && dict[k] !== v) {
        throw new Error(`词条冲突：${JSON.stringify(k)} 在 ${f} 中为 ${JSON.stringify(v)}，之前为 ${JSON.stringify(dict[k])}`);
      }
      dict[k] = v;
    }
    sources.push(f);
  }
  const extra = readJson(path.join(DICT_DIR, "zh-CN.json"), {});
  for (const [k, v] of Object.entries(extra)) {
    if (typeof v === "string" && v && !(k in dict)) dict[k] = v;
  }
  const rules = readJson(path.join(DICT_DIR, "rules.json"), []);
  const mainDict = readJson(path.join(DICT_DIR, "main.json"), {});
  const mainRules = readJson(path.join(DICT_DIR, "main-rules.json"), []);
  return { dict, rules, mainDict, mainRules, sources };
}

function validate(dict, rules, mainDict, mainRules) {
  for (const [en, zh] of Object.entries(dict)) {
    if (!en.trim() || !zh.trim()) throw new Error(`渲染词典存在空词条：${JSON.stringify(en)}`);
  }
  for (const r of rules) {
    if (!Array.isArray(r) || r.length < 2) throw new Error(`rules.json 规则格式错误：${JSON.stringify(r)}`);
    try {
      new RegExp(r[0], r.length === 2 ? "" : r[1] || "");
    } catch (e) {
      throw new Error(`rules.json 正则无法编译：${r[0]}（${e.message}）`);
    }
  }
  for (const [en, zh] of Object.entries(mainDict)) {
    if (!en.trim() || typeof zh !== "string" || !zh.trim()) throw new Error(`主进程词典存在无效词条：${JSON.stringify(en)}`);
  }
  for (const r of mainRules) {
    if (!Array.isArray(r) || r.length < 2) throw new Error(`main-rules.json 规则格式错误：${JSON.stringify(r)}`);
    try {
      new RegExp(r[0], r.length === 2 ? "" : r[1] || "");
    } catch (e) {
      throw new Error(`main-rules.json 正则无法编译：${r[0]}（${e.message}）`);
    }
  }
}

export function buildPayloads() {
  const { dict, rules, mainDict, mainRules, sources } = loadDictionary();
  validate(dict, rules, mainDict, mainRules);

  let engine = fs.readFileSync(path.join(SOURCE_DIR, "engine.js"), "utf8");
  if (!engine.includes("/*__DICT__*/ {}")) throw new Error("engine.js 缺少 /*__DICT__*/ {} 占位符");
  if (!engine.includes("/*__RULES__*/ []")) throw new Error("engine.js 缺少 /*__RULES__*/ [] 占位符");
  engine = engine.replace("/*__DICT__*/ {}", () => JSON.stringify(dict));
  engine = engine.replace("/*__RULES__*/ []", () => JSON.stringify(rules));
  engine = engine.replace(/__VERSION__/g, VERSION);
  if (/\/\*__[A-Z_]+__\*\//.test(engine)) throw new Error("engine.js 仍存在未替换占位符");

  let bootstrap = fs.readFileSync(path.join(SOURCE_DIR, "main-bootstrap.js"), "utf8");
  if (!bootstrap.includes("/*__MAIN_DICT__*/ {}")) throw new Error("main-bootstrap.js 缺少 /*__MAIN_DICT__*/ {} 占位符");
  if (!bootstrap.includes("/*__MAIN_RULES__*/ []")) throw new Error("main-bootstrap.js 缺少 /*__MAIN_RULES__*/ [] 占位符");
  bootstrap = bootstrap.replace("/*__MAIN_DICT__*/ {}", () => JSON.stringify(mainDict));
  bootstrap = bootstrap.replace("/*__MAIN_RULES__*/ []", () => JSON.stringify(mainRules));
  bootstrap = bootstrap.replace(/__VERSION__/g, VERSION);
  if (/\/\*__[A-Z_]+__\*\//.test(bootstrap)) throw new Error("main-bootstrap.js 仍存在未替换占位符");

  const info = {
    version: VERSION,
    supportedAppVersions: SUPPORTED_APP_VERSIONS,
    dictCount: Object.keys(dict).length,
    ruleCount: rules.length,
    mainCount: Object.keys(mainDict).length,
    mainRuleCount: mainRules.length,
    sources,
  };
  return { engine, bootstrap, info };
}

export function build({ check = false, log = console.log } = {}) {
  const { engine, bootstrap, info } = buildPayloads();
  const targets = [
    [path.join(PAYLOAD_DIR, "zh-cn.js"), engine],
    [path.join(PAYLOAD_DIR, "main-bootstrap.js"), bootstrap],
    [path.join(PAYLOAD_DIR, "build-info.json"), JSON.stringify(info, null, 2) + "\n"],
  ];
  if (check) {
    let ok = true;
    for (const [file, expected] of targets) {
      const actual = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
      if (actual !== expected) {
        ok = false;
        log(`✗ 与 source 不一致：${path.relative(REPO_DIR, file)}（请运行 node source/build.mjs）`);
      }
    }
    if (ok) log("✓ payload 与 source 一致");
    return ok;
  }
  fs.mkdirSync(PAYLOAD_DIR, { recursive: true });
  for (const [file, content] of targets) fs.writeFileSync(file, content, "utf8");
  log(`✓ 已生成 payload/zh-cn.js（${info.dictCount} 条词条，${info.ruleCount} 条规则）`);
  log(`✓ 已生成 payload/main-bootstrap.js（${info.mainCount} 条词条，${info.mainRuleCount} 条规则）`);
  log(`✓ 已生成 payload/build-info.json（补丁 v${info.version}，适配 Capy ${info.supportedAppVersions.join(" / ")}）`);
  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const ok = build({ check: process.argv.includes("--check") });
    if (!ok) process.exit(1);
  } catch (e) {
    console.error("✗ " + (e && e.message ? e.message : e));
    process.exit(1);
  }
}
