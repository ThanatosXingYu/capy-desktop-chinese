#!/usr/bin/env node
/**
 * 审计脚本：扫描指定 Capy 安装目录的渲染进程与主进程 bundle，
 * 统计词典覆盖率，并把未覆盖的候选 UI 字符串输出为 TSV 供人工筛选。
 *
 * 用法：
 *   node source/audit.mjs
 *   node source/audit.mjs --app-dir "C:\Path\To\Capy" --out audit-missing.tsv
 *   node source/audit.mjs --json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadDictionary } from "./build.mjs";
import { parseAsar, listFiles, readFileFromAsar } from "./lib/asar.mjs";
import { resolveAppDir, readAppVersion, appPaths } from "./lib/patch.mjs";

const LITERAL_RE = /"((?:[^"\\\n]|\\.){2,400})"|'((?:[^'\\\n]|\\.){2,400})'|`((?:[^`\\]|\\.){2,400})`/g;

const TAILWIND_RE =
  /(?:^|\s)(?:flex|grid|block|inline|hidden|absolute|relative|fixed|sticky|static|contents|table|truncate|truncate-fade|italic|underline|bold|rounded|border|shadow|ring|outline|divide|space-|col-|row-|order-|self-|place-|content-|sr-only|group\/|peer\/|dark:|hover:|focus:|active:|disabled:|sm:|md:|lg:|xl:|2xl:|min-|max-|w-|h-|size-|p[xytrbl]?-|m[xytrbl]?-|gap-|items-|justify-|text-|font-|leading-|tracking-|whitespace-|break-|line-clamp-|aspect-|object-|overflow-|pointer-events-|select-|cursor-|opacity-|z-|top-|left-|right-|bottom-|inset-|transition|duration-|ease-|animate-|bg-|from-|via-|to-|fill-|stroke-|shrink|grow|basis-|translate-|rotate-|scale-|skew-|blur-|backdrop-|ring-offset-|accent-|caret-|decoration-|indent-|align-|list-|float-|clear-|isolate|mix-blend-|filter|brightness-|contrast-|grayscale|invert|saturate-|sepia-|drop-shadow-|will-change-|touch-|scroll-|snap-|resize-|appearance-|columns-|box-|break-|hyphens-|tabular-|ordinal-|slashed-|lining-|oldstyle-|proportional-|stacked-|diagonal-|subpixel-|antialiased)/;

const CODE_WORDS = new Set([
  "true", "false", "null", "undefined", "NaN", "Infinity", "GET", "POST", "PUT", "PATCH", "DELETE",
  "HEAD", "OPTIONS", "EOF", "UTF-8", "UTF-16", "ASCII", "JSON", "HTML", "CSS", "SVG", "URL", "URI",
  "HTTP", "HTTPS", "TCP", "UDP", "SSE", "IPC", "CLI", "API", "SDK", "MCP", "OAuth", "JWT", "SHA256",
  "SHA-256", "AES", "RSA", "ECDSA", "PNG", "JPEG", "WEBP", "GIF", "PDF", "ZIP", "TAR", "GZ",
  "px", "rem", "em", "vh", "vw", "ms", "sec", "min", "max", "auto", "none", "inherit", "initial",
  "unset", "revert", "all", "both", "left", "right", "center", "top", "bottom", "start", "end",
  "row", "column", "row-reverse", "column-reverse", "wrap", "nowrap", "solid", "dashed", "dotted",
  "hidden", "visible", "scroll", "clip", "ellipsis", "pointer", "default", "move", "text", "wait",
  "help", "not-allowed", "progress", "grab", "grabbing", "zoom-in", "zoom-out", "copy", "alias",
  "cell", "context-menu", "crosshair", "e-resize", "n-resize", "ne-resize", "nw-resize", "s-resize",
  "se-resize", "sw-resize", "w-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize",
  "col-resize", "row-resize", "no-drop", "none", "vertical-text", "all-scroll",
]);

function unescapeLiteral(s) {
  return s.replace(/\\(["'`\\])/g, "$1");
}

export function isPlausibleUiText(raw) {
  if (typeof raw !== "string") return false;
  const s = raw.trim();
  if (s.length < 2 || s.length > 400) return false;
  if (!/[A-Za-z]/.test(s)) return false;
  if (/[^\x20-\x7E\u2018\u2019\u201C\u201D\u2026\u2014\u2013\u00A0]/.test(s)) return false;
  if (/[{}<>;=|~^`\\[\]]/.test(s)) return false;
  if (/\$\{/.test(s)) return false;
  if (/=>|\/\/|https?:\/\/|mailto:|data:|blob:/.test(s)) return false;
  if (/^[.#/@,+\-*?%&!:]/.test(s)) return false;
  if (/\.(?:js|mjs|cjs|ts|tsx|jsx|css|scss|less|png|jpe?g|gif|svg|webp|avif|ico|json|md|txt|html|woff2?|ttf|otf|map|wasm|exe|dll|pak|asar)\b/i.test(s)) return false;
  if (/^[a-z0-9_-]+$/.test(s)) return false;
  if (/^[A-Z0-9_]+$/.test(s) && s.length > 3) return false;
  if (/^[a-z]+[A-Z]/.test(s)) return false;
  if (/^[a-z]+(?:-[a-z]+)+$/.test(s)) return false;
  if (/^[a-z0-9]+(?:\.[a-z0-9]+)+$/i.test(s)) return false;
  if (/^[a-z]+_[a-z_]+$/.test(s)) return false;
  if (/^[a-z]+:[a-zA-Z]/.test(s)) return false;
  if (/^[,.:;!?]/.test(s)) return false;
  if (/^\d/.test(s) && !/^\d+\s*[A-Za-z]/.test(s)) return false;
  if (CODE_WORDS.has(s)) return false;
  if (/^[a-z]+$/.test(s)) return false;
  if (/^[A-Z][a-z]+$/.test(s) && s.length < 3) return false;
  if (!/\s/.test(s) && /^[a-z]/.test(s)) return false;
  if (/^[a-z][a-zA-Z0-9]*$/.test(s)) return false;
  if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(s)) return false;
  if (/[()]/.test(s) && !/\s/.test(s)) return false;
  if (/^[A-Za-z0-9_$]+\(.*\)$/.test(s)) return false;
  if (/(?:^|\s)(?:markup|source|meta|entity|support|variable|constant|keyword|storage|string|comment|text|invalid|heading|punctuation|beginning|ending|embedded|other|language|definition|section|block|inline|quoted|regexp|escape|numeric|unit|operator|parameter|attribute|function|class|type|tag|name|value|property|selector|declaration|expression|statement|identifier|namespace|module|import|export|package|struct|interface|enum|method|field|constructor|decorator|annotation|preprocessor|directive|doctype|cdata|entity|character|reference|symbol|placeholder|docstring|javadoc|todo|link|image|raw|fenced_code|table|list|quote|bold|italic|underline|strike|mark|sub|sup|small|del|ins|abbr|cite|code|kbd|samp|var|dfn|time|data|meter|progress|output|template|slot|shadow|part|host|slotted|global|local|scoped|keyframes|media|supports|layer|container|property|font-face|page|counter|viewport|document|region|selection|highlight|target|placeholder-shown|focus-visible|focus-within|checked|indeterminate|default|required|optional|valid|invalid|in-range|out-of-range|read-only|read-write|placeholder-shown|autofill|user-valid|user-invalid|open|closed|modal|fullscreen|picture-in-picture|playing|paused|seeking|buffering|stalled|muted|volume-locked|defined|host|host-context|dir|ltr|rtl|lang|not|is|where|has|nth-child|nth-last-child|nth-of-type|nth-last-of-type|first-child|last-child|only-child|first-of-type|last-of-type|only-of-type|empty|root|scope|before|after|first-line|first-letter|backdrop|marker|file-selector-button|selection|spelling-error|grammar-error|target-text|highlight|cue|part|slotted|before|after|placeholder|marker|file-selector-button|backdrop|first-line|first-letter|selection|spelling-error|grammar-error|target-text|highlight|cue|part|slotted)\./i.test(s)) return false;
  if (/(?:^|\s)[a-z0-9_-]+\.[a-z0-9_.-]+(?:\s|$)/.test(s) && !/[A-Z]/.test(s)) return false;
  if (!/[A-Z]/.test(s) && TAILWIND_RE.test(s)) return false;
  if (!/[A-Z]/.test(s) && !/[.!?,:;'"()]/.test(s)) return false;
  if (/^[a-z0-9\s\-_/.:()]+$/.test(s) && /\s/.test(s) && !/[A-Z]/.test(s)) return false;
  if (/^[A-Za-z0-9_$]+$/.test(s) && /[A-Z]/.test(s) && /[a-z]/.test(s) && !/\s/.test(s)) return false;
  if (/^\d+(?:\.\d+)?\s*(?:ms|s|m|h|d|w|y|px|rem|em|kb|mb|gb|tb|%)$/i.test(s)) return false;
  if (/^[A-Za-z]$/.test(s)) return false;
  if (!/[a-z]/.test(s) && s.length <= 4) return false;
  if (/^[A-Z]+-\d+$/.test(s)) return false;
  if (/#\d+/.test(s) && !/\s/.test(s)) return false;
  if (/^[A-Za-z0-9]+(?:[-_/][A-Za-z0-9]+)+$/.test(s)) return false;
  if (/\d/.test(s) && !/\s/.test(s) && !/[.!?]/.test(s)) return false;
  if (/^[A-Za-z]+:$/.test(s)) return false;
  if (/&&|\|\||===|!==|\?\?|\?\.|\+\+|--|\+=|-=|\*=|\/=|throw |typeof |return |function |var |let |const |new |this\.|\.length|\[object |\[Circular\]|\[toJSON|__THREE|WebGL|THREE\.|cubic-bezier|minmax\(|rgba?\(|hsla?\(|calc\(|var\(--|linear-gradient|radial-gradient|polygon\(|matrix\(|translate\(|rotate\(|scale\(|url\(/.test(s)) return false;
  if (/^[A-Z]\d/.test(s)) return false;
  if (/^[A-Za-z0-9_]+\([^)]*\)$/.test(s)) return false;
  if (/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/.test(s)) return false;
  if (/^[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)+$/.test(s) && !/\s/.test(s)) return false;
  if (/^[A-Za-z0-9_]+(?:\/[A-Za-z0-9_]+)+$/.test(s) && !/\s/.test(s)) return false;
  if (/^[A-Za-z]+_[A-Za-z_]+$/.test(s)) return false;
  if (/^[A-Za-z0-9]+$/.test(s) && /\d/.test(s) && /[A-Za-z]/.test(s)) return false;
  return true;
}

export function extractLiterals(text) {
  const all = new Set();
  const ui = new Map();
  LITERAL_RE.lastIndex = 0;
  let m;
  while ((m = LITERAL_RE.exec(text))) {
    const raw = m[1] ?? m[2] ?? m[3];
    if (raw == null) continue;
    if (raw.includes("${")) continue;
    const s = unescapeLiteral(raw).trim();
    if (!s) continue;
    all.add(s);
    if (!isPlausibleUiText(s)) continue;
    ui.set(s, (ui.get(s) || 0) + 1);
  }
  return { all, ui };
}

export function compileRules(rules) {
  return rules.map((r) => {
    const re = new RegExp(r[0], r.length === 2 ? "" : r[1] || "");
    return re;
  });
}

export function ruleMatches(re, text) {
  re.lastIndex = 0;
  return re.test(text);
}

export function scanTextSources(sources) {
  const all = new Set();
  const ui = new Map();
  for (const { name, text } of sources) {
    const { all: a, ui: u } = extractLiterals(text);
    for (const s of a) all.add(s);
    for (const [s, n] of u) {
      const cur = ui.get(s);
      if (cur) cur.count += n;
      else ui.set(s, { count: n, files: new Set([name]) });
    }
  }
  return { all, ui };
}

export function auditScope(sources, dict, rules) {
  const { all, ui } = scanTextSources(sources);
  const compiled = compileRules(rules);
  const missing = [];
  let covered = 0;
  for (const [text, info] of ui) {
    if (text in dict || compiled.some((re) => ruleMatches(re, text))) {
      covered++;
      continue;
    }
    missing.push({ text, count: info.count, files: [...info.files].sort() });
  }
  missing.sort((a, b) => b.count - a.count || a.text.localeCompare(b.text));
  const haystack = sources.map((s) => s.text).join("\n");
  const stale = Object.keys(dict).filter((k) => !all.has(k) && !haystack.includes(k));
  return { files: sources.length, candidates: ui.size, covered, missing, stale };
}

export function readMainSources(asarFile) {
  const parsed = parseAsar(asarFile);
  const sources = [];
  for (const { path: p } of listFiles(parsed.header)) {
    if (!p.startsWith("out/main/") || !p.endsWith(".js")) continue;
    const buf = readFileFromAsar(asarFile, parsed, p);
    if (buf) sources.push({ name: p, text: buf.toString("utf8") });
  }
  return sources;
}

export function readRendererSources(assetsDir) {
  const sources = [];
  for (const name of fs.readdirSync(assetsDir).filter((n) => n.endsWith(".js")).sort()) {
    sources.push({ name: name, text: fs.readFileSync(path.join(assetsDir, name), "utf8") });
  }
  return sources;
}

function parseArgs(argv) {
  const opts = { appDir: "", out: "audit-missing.tsv", json: false, write: true };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--app-dir") opts.appDir = argv[++i] || "";
    else if (a === "--out") opts.out = argv[++i] || opts.out;
    else if (a === "--json") opts.json = true;
    else if (a === "--no-write") opts.write = false;
    else if (a === "--help" || a === "-h") opts.help = true;
    else throw new Error(`未知参数：${a}`);
  }
  return opts;
}

function usage() {
  return [
    "用法：node source/audit.mjs [选项]",
    "",
    "选项：",
    "  --app-dir <目录>   指定 Capy 安装目录（默认自动查找）",
    "  --out <文件>       未覆盖候选 TSV 输出路径（默认 audit-missing.tsv）",
    "  --json             只输出 JSON 摘要",
    "  --no-write         不写 TSV 文件",
    "  --help             显示帮助",
  ].join("\n");
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(usage());
    return;
  }
  const appDir = resolveAppDir(opts.appDir);
  const ap = appPaths(appDir);
  if (!appDir || !fs.existsSync(ap.asar)) {
    throw new Error("未找到 Capy 安装目录（缺少 resources/app.asar）；请用 --app-dir 指定");
  }
  if (!fs.existsSync(ap.renderer)) {
    throw new Error(`未找到渲染进程目录：${ap.renderer}`);
  }
  const version = readAppVersion(ap.asar);
  const { dict, rules, mainDict, mainRules } = loadDictionary();
  const renderer = auditScope(readRendererSources(path.join(ap.renderer, "assets")), dict, rules);
  const main = auditScope(readMainSources(ap.asar), mainDict, mainRules);

  const summary = {
    appVersion: version,
    appDir,
    renderer: {
      files: renderer.files,
      candidates: renderer.candidates,
      covered: renderer.covered,
      missing: renderer.missing.length,
      stale: renderer.stale.length,
    },
    main: {
      files: main.files,
      candidates: main.candidates,
      covered: main.covered,
      missing: main.missing.length,
      stale: main.stale.length,
    },
  };

  if (opts.write) {
    const lines = [];
    lines.push(`# Capy ${version} 渲染进程未覆盖候选（${renderer.missing.length} 条，按出现次数降序）`);
    lines.push("# 英文<TAB>中文");
    for (const item of renderer.missing) lines.push(`${item.text}\t`);
    lines.push("");
    lines.push(`# Capy ${version} 主进程未覆盖候选（${main.missing.length} 条，按出现次数降序）`);
    lines.push("# 英文<TAB>中文");
    for (const item of main.missing) lines.push(`${item.text}\t`);
    lines.push("");
    const outPath = path.resolve(opts.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, lines.join("\n"), "utf8");
    summary.out = outPath;
  }

  if (opts.json) {
    console.log(JSON.stringify({ ...summary, rendererMissing: renderer.missing, mainMissing: main.missing, rendererStale: renderer.stale, mainStale: main.stale }, null, 2));
    return;
  }

  console.log(`• Capy 版本：${version}`);
  console.log(`• 渲染进程：扫描 ${renderer.files} 个文件，候选 ${renderer.candidates} 条，已覆盖 ${renderer.covered} 条，未覆盖 ${renderer.missing.length} 条`);
  console.log(`• 主进程：扫描 ${main.files} 个文件，候选 ${main.candidates} 条，已覆盖 ${main.covered} 条，未覆盖 ${main.missing.length} 条`);
  console.log(`• 词典中未在包内找到原文：渲染 ${renderer.stale.length} 条，主进程 ${main.stale.length} 条`);
  if (summary.out) console.log(`• 未覆盖候选已写入：${summary.out}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error("✗ " + (e && e.message ? e.message : e));
    process.exit(1);
  }
}
