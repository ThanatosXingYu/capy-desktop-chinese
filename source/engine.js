/* Capy Desktop 简体中文汉化层 (capy-zh-cn) — 渲染进程页面注入脚本
 * 运行在 capy://app 主世界：词典精确替换 + 正则规则 + MutationObserver 增量翻译。
 * 由 capy-zh-cn 的 apply 脚本生成，请勿直接修改安装目录里的副本。
 */
(function () {
  "use strict";
  if (window.__capyZhCnInstalled) return;
  window.__capyZhCnInstalled = true;

  var DICT = /*__DICT__*/ {};
  var RULES = (/*__RULES__*/ []).map(function (r) {
    try {
      if (r.length === 2) return [new RegExp(r[0]), r[1]];
      return [new RegExp(r[0], r[1] || ""), r[2]];
    } catch (e) { return null; }
  }).filter(Boolean);
  var VERSION = "__VERSION__";

  try { document.documentElement.setAttribute("lang", "zh-CN"); } catch (e) {}

  var SKIP_TAGS = {
    SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1,
    KBD: 1, SAMP: 1, SVG: 1, CANVAS: 1, IFRAME: 1, VIDEO: 1, AUDIO: 1, MATH: 1,
    TEMPLATE: 1, OPTION: 0
  };

  var SKIP_SEL = [
    "[contenteditable='']", "[contenteditable='true']", "[contenteditable='plaintext-only']",
    "[data-zhcn-skip]",
    "[data-bubble-body]", "[data-quote-source]",
    "[data-slot='reply-quote']", "[data-slot='ask-context']", "[data-slot='drive-references']",
    "[data-md-line]", "[data-markdown-plain]", "[data-md-table]", "[data-md-split-row]",
    "[data-md-split-cell]", "[data-markdown-heading]", "[data-markdown-heading-anchor]",
    "[data-markdown-disclosure-body]", "[data-markdown-gallery]", "[data-markdown-alert-title]",
    "[data-markdown-editor]", "[data-code-block]", "[data-code]",
    ".xterm", "[class*='xterm']", ".wterm", "[class*='ghostty']", "[data-terminal]",
    ".monaco-editor", ".cm-editor", ".cm-content", ".cm-line", ".cm-gutters",
    ".shiki", ".katex", ".katex-display", ".mermaid",
    "[data-slot='markdown-code-body']", "[data-slot='markdown-code']",
    "[data-slot='code-block']", "[data-slot='terminal']"
  ].join(",");

  var ATTRS = ["placeholder", "aria-label", "title", "alt", "data-tooltip", "data-placeholder", "data-title"];

  function blocked(el, allowFormControl) {
    var start = el;
    var n = 0;
    while (el && el.nodeType === 1 && n++ < 60) {
      if (SKIP_TAGS[el.tagName] && !(allowFormControl && (el.tagName === "INPUT" || el.tagName === "TEXTAREA"))) return true;
      if (el.hasAttribute && (el.hasAttribute("contenteditable") || el.hasAttribute("data-zhcn-skip"))) return true;
      el = el.parentElement;
    }
    try { if (start && start.closest && start.closest(SKIP_SEL)) return true; } catch (e) {}
    return false;
  }

  var miss = (window.__capyZhCnMiss = window.__capyZhCnMiss || {});
  function record(s) {
    if (!s) return;
    s = s.trim();
    if (s.length < 2 || s.length > 120) return;
    if (!/[A-Za-z]{2}/.test(s)) return;
    if (/[\u4e00-\u9fff]/.test(s)) return;
    if (/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(s)) return;
    if (/^[a-z0-9_]+$/.test(s)) return;
    if (/^[\x20-\x7e\u00a0-\u024f]+$/.test(s) === false) return;
    if (miss[s] === undefined) {
      if (Object.keys(miss).length > 800) return;
      miss[s] = 0;
    }
    miss[s]++;
  }

  function lookupRules(t) {
    for (var i = 0; i < RULES.length; i++) {
      var m = t.match(RULES[i][0]);
      if (m) return typeof RULES[i][1] === "function" ? RULES[i][1](m) : t.replace(RULES[i][0], RULES[i][1]);
    }
    return null;
  }

  function lookup(t) {
    if (Object.prototype.hasOwnProperty.call(DICT, t)) return DICT[t];
    var low = t.toLowerCase();
    if (low !== t && Object.prototype.hasOwnProperty.call(DICT, low)) return DICT[low];
    return lookupRules(t);
  }

  /** 返回替换后的完整字符串；无命中返回 null */
  function translate(raw) {
    if (!raw) return null;
    if (!/[A-Za-z]/.test(raw)) return null;
    var lead = raw.match(/^\s*/)[0];
    var tail = raw.match(/\s*$/)[0];
    var core = raw.trim();
    if (!core) return null;
    if (core === "for") return lead ? lead + "用时" + tail : "：";
    var hit = lookup(core);
    if (hit === null) {
      // 处理尾部省略号/冒号差异
      var m = core.match(/^(.*?)(\.\.\.|…|:)$/);
      if (m && m[1]) {
        var h2 = lookup(m[1]);
        if (h2 !== null) {
          hit = h2 + (m[2] === ":" ? "：" : "…");
        }
      }
    }
    if (hit === null) { record(core); return null; }
    return lead + hit + tail;
  }

  function doText(node) {
    if (!node || node.nodeType !== 3) return;
    var parent = node.parentElement;
    if (!parent || blocked(parent)) return;
    var out = translate(node.nodeValue);
    if (out !== null && out !== node.nodeValue) node.nodeValue = out;
  }

  function doAttrs(el) {
    if (!el || el.nodeType !== 1 || blocked(el, true)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute || !el.hasAttribute(a)) continue;
      var v = el.getAttribute(a);
      var out = translate(v);
      if (out !== null && out !== v) {
        try { el.setAttribute(a, out); } catch (e) {}
      }
    }
  }

  var queue = [];
  var queued = new Set();
  var scheduled = false;

  function push(fn) { queue.push(fn); schedule(); }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    var run = function () {
      scheduled = false;
      var batch = queue;
      queue = [];
      for (var i = 0; i < batch.length; i++) {
        try { batch[i](); } catch (e) {}
      }
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
    else setTimeout(run, 16);
  }

  var MAX_NODES = 5000;

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    doAttrs(root);
    if (blocked(root)) return;
    var walker;
    try {
      walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    } catch (e) { return; }
    var count = 0, n = walker.currentNode;
    while (n && count++ < MAX_NODES) {
      if (n.nodeType === 3) doText(n);
      else if (n.nodeType === 1) doAttrs(n);
      n = walker.nextNode();
    }
  }

  function scanAll() {
    walk(document.body);
    try { doAttrs(document.documentElement); } catch (e) {}
  }

  var mo = new MutationObserver(function (records) {
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "characterData") {
        var t = r.target;
        if (queued.has(t)) continue;
        queued.add(t);
        push(function (node) { return function () { queued.delete(node); doText(node); }; }(t));
      } else if (r.type === "attributes") {
        var el = r.target;
        push(function (node) { return function () { doAttrs(node); }; }(el));
      } else if (r.type === "childList") {
        for (var j = 0; j < r.addedNodes.length; j++) {
          var a = r.addedNodes[j];
          push(function (node) { return function () { walk(node); }; }(a));
        }
      }
    }
  });

  function start() {
    scanAll();
    try {
      mo.observe(document.documentElement, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ATTRS
      });
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

  try {
    var reseed = function () { push(scanAll); };
    window.addEventListener("hashchange", reseed);
    window.addEventListener("popstate", reseed);
    setInterval(function () { if (document.visibilityState === "visible") reseed(); }, 8000);
  } catch (e) {}

  window.__capyZhCn = {
    version: VERSION,
    translate: translate,
    scan: scanAll,
    dictSize: Object.keys(DICT).length,
    dumpMiss: function () { return JSON.stringify(miss); }
  };
})();
