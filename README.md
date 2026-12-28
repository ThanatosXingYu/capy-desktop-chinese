# Capy Desktop 简体中文汉化补丁

为 Capy Desktop（Windows）提供简体中文界面：运行时词典注入 + 主进程引导 + Chromium 中文语言包。**不修改业务 JS bundle**，支持一键安装与还原。

- 适配版本：Capy Desktop **0.14.1**（主支持，Electron 45.3.3 / Chromium 156），兼容 **0.13.3**
- 补丁版本：v1.1.0
- 词条规模：渲染进程 13127 条词条 + 247 条动态规则；主进程 248 条词条 + 40 条规则
- 安装方式：解压后双击 `install.bat`（PowerShell 实现，**无需 Node、无需下载 exe**）
- 还原方式：双击 `restore.bat`

## 快速使用

### 安装

1. 下载本仓库（`Code -> Download ZIP`）并解压。
2. 双击 `install.bat`。
   - 脚本会自动查找默认安装目录 `%LOCALAPPDATA%\Programs\Capy`，也会尝试注册表和其他常见路径；
   - 找不到时会提示输入目录（可直接把 `Capy.exe` 拖进窗口）；
   - 如果 Capy 仍在运行，会提示“是否关闭 Capy 并继续安装？(Y/n)”，**默认直接回车或输入 `Y` 即关闭 Capy 并继续**；
   - 汉化完成后脚本会自动重新启动 Capy，启动成功后提示按任意键关闭安装窗口；启动失败时窗口会保留并显示错误。

安装器做的事情：

1. 读取 `app.asar` 中的 `package.json` 确认版本（0.14.1 / 0.13.3）；
2. 备份原始 `_shell.html`、`app.asar` 到 `%LOCALAPPDATA%\Capy-ZH-CN\backup`；
3. 复制 `payload/zh-cn.js` 到 `resources/renderer/assets/zh-cn.js`；
4. 在 `_shell.html` 的 `</head>` 前注入脚本标签；
5. 解析原始 `app.asar`，在 `out/main/main.js` 顶部前置主进程引导并重打包；
6. 复制 `payload/zh-CN.pak` 到 `locales/zh-CN.pak`；
7. 校验注入结果并记录 `installed.json`；
8. 自动启动 Capy，等待主窗口就绪后提示按任意键关闭安装窗口。

### 还原

双击 `restore.bat`，脚本会：

- 从备份恢复 `_shell.html` 与 `app.asar`；
- 删除 `resources/renderer/assets/zh-cn.js`；
- 如果安装前没有 `zh-CN.pak`，则一并删除；
- 校验恢复后的文件 SHA-256 与备份一致。

> 如果 Capy 已经升级到新版本，脚本检测到当前版本与备份版本不一致时会拒绝直接还原，避免用旧文件覆盖新版本；此时重新安装原版 Capy 或重新运行 `install.bat` 即可。

### 命令行参数

`install.bat` / `restore.bat` 会把参数透传给 PowerShell 脚本，也可以直接运行：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1 -AppDir "D:\Apps\Capy"
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1 -Force -Yes
powershell -NoProfile -ExecutionPolicy Bypass -File .\restore.ps1 -Force
```

| 参数 | 说明 |
| --- | --- |
| `-AppDir <目录>` | 指定 Capy 安装目录（也支持直接传 `Capy.exe` 路径） |
| `-Force` | 自动关闭正在运行的 Capy，不再询问 |
| `-Yes` | 对版本未验证、关闭 Capy 等提示自动回答“是” |
| `-SkipRunningCheck` | 跳过运行检测（仅供沙盒/自动化测试使用） |

### 升级与卸载

- **Capy 升级后**：自动更新会覆盖 `resources`，补丁会失效并恢复英文。重新双击新版 `install.bat` 即可（脚本会检测版本并在未验证时提醒）。
- **卸载**：运行 `restore.bat` 还原；备份目录 `%LOCALAPPDATA%\Capy-ZH-CN` 可手动删除。

## 特性

- **不改业务 JS**：渲染进程只在 `_shell.html` 中注入一个同源脚本 `/assets/zh-cn.js`，通过词典 + 正则规则 + `MutationObserver` 在运行时翻译文本节点和 `placeholder`、`aria-label`、`title`、`alt` 等属性。
- **安全跳过**：聊天消息正文、引用、代码块、终端（xterm/ghostty）、Monaco/CodeMirror 编辑器、Shiki、KaTeX、Mermaid、`contenteditable` 区域不会被翻译，避免误伤用户内容；聊天行内的操作按钮、状态与活动文案仍会正常汉化。
- **主进程汉化**：在 `app.asar` 的 `out/main/main.js` 顶部前置一小段 bootstrap，包装 `Menu.buildFromTemplate`、`dialog.*`、`Notification.prototype.show`，翻译应用菜单、托盘菜单、对话框和系统通知。
- **中文语言包**：安装 `locales/zh-CN.pak` 并追加 `--lang=zh-CN`，让 Chromium 原生控件和日期格式跟随中文。
- **可回滚**：安装前自动备份原始 `_shell.html` 和 `app.asar` 到 `%LOCALAPPDATA%\Capy-ZH-CN\backup`，`restore.bat` 一键还原。
- **版本保护**：只对已验证的 Capy 版本静默安装；其他版本会给出警告并要求确认；还原时若检测到版本已变化会拒绝覆盖，避免损坏更新后的应用。

## 工作原理

```mermaid
flowchart LR
  A["resources/renderer/_shell.html"] -->|"注入 &lt;script&gt;"| B["/assets/zh-cn.js"]
  B --> C["DOM 文本/属性翻译<br/>MutationObserver 增量扫描"]
  D["resources/app.asar<br/>out/main/main.js"] -->|"前置 bootstrap"| E["Menu / dialog / Notification"]
  F["locales/zh-CN.pak"] --> G["Chromium 原生格式与日期"]
```

| 部分 | 改动 | 说明 |
| --- | --- | --- |
| 渲染进程 | `_shell.html` 注入 `<script src="/assets/zh-cn.js"></script>`；写入 `assets/zh-cn.js` | 现有 CSP 为 `script-src 'self'`，同源外部脚本可正常加载 |
| 主进程 | 重打包 `app.asar`，在 `out/main/main.js` 顶部前置 bootstrap | 0.14.1 与 0.13.3 的 asar 完整性校验 fuse 未开启，重打包后可正常启动 |
| 语言包 | 复制 `locales/zh-CN.pak`，启动时追加 `--lang=zh-CN` | 使用 Electron 45.3.3 对应的 Chromium 中文语言包 |

## 目录结构

```text
capy-desktop-chinese/
├─ install.bat            # 双击安装（调用 install.ps1）
├─ restore.bat            # 双击还原（调用 restore.ps1）
├─ install.ps1            # 安装逻辑：定位目录、备份、注入、重打包 asar、校验
├─ restore.ps1            # 还原逻辑
├─ payload/               # 预构建产物（安装器直接使用）
│  ├─ zh-cn.js            # 渲染进程词典引擎（由 source 构建生成）
│  ├─ main-bootstrap.js   # 主进程引导（由 source 构建生成）
│  ├─ build-info.json     # 版本与词条统计
│  └─ zh-CN.pak           # Chromium 中文语言包（Electron 45.3.3）
└─ source/                # 源码与词典（维护者使用）
   ├─ engine.js           # 渲染进程引擎模板
   ├─ main-bootstrap.js   # 主进程引导模板
   ├─ build.mjs           # 构建脚本：词典 -> payload
   ├─ apply.mjs           # Node 版安装（可选）
   ├─ restore.mjs         # Node 版还原（可选）
   ├─ verify.mjs          # Node 版校验（可选）
   ├─ status.mjs          # Node 版状态查看（可选）
   ├─ audit.mjs           # 词典覆盖率审计（可选）
   ├─ lib/asar.mjs        # asar 解析/重打包
   ├─ lib/patch.mjs       # 补丁核心逻辑
   ├─ dictionary/         # 词典与规则
      ├─ source.tsv        # 核心词条（英文<TAB>中文）
      ├─ batch-02..32.tsv  # 分批词条
      ├─ rules.json        # 渲染进程动态规则
      ├─ main.json         # 主进程词条
      └─ main-rules.json   # 主进程动态规则
```

## 已知限制

- 跳过规则覆盖了聊天消息正文、引用、代码、终端、Monaco/CodeMirror、Shiki、KaTeX、Mermaid、`contenteditable`，但极少数由 canvas 绘制或主进程拼接的动态文本可能仍是英文。
- 词典是运行时精确匹配 + 正则规则；新版本 Capy 新增的文案需要补充词典（见下文“维护词典”）。
- 自动更新不可禁用，每次升级后需重新安装补丁。
- 仅支持 Windows（安装器为 PowerShell）；核心词典与引擎本身与平台无关。
- `payload/zh-CN.pak` 必须与 Electron 大版本匹配（当前为 45.3.3）。如果未来 Capy 升级 Electron，需要替换为对应版本的 `zh-CN.pak`（不影响界面词典，仅影响原生格式/日期本地化）。

## 开发者：维护词典与脚本

### 修改词典

词典文件位于 `source/dictionary/`：

- `source.tsv` 与 `batch-*.tsv`：每行 `英文<TAB>中文`，`#` 开头为注释；
- `rules.json`：数组，每项为 `["正则", "替换"]` 或 `["正则", "标志", "替换"]`，按顺序匹配完整文本节点；
- `main.json`：主进程词条（对象：`英文 -> 中文`）；
- `main-rules.json`：主进程正则规则，格式同 `rules.json`。

修改后重新构建 `payload/`：

```bash
node source/build.mjs           # 生成 payload/zh-cn.js、main-bootstrap.js、build-info.json
node source/build.mjs --check   # 只检查 payload 是否与 source 一致，不写文件
```

构建脚本会校验：词条无空值/无冲突、正则可编译、模板占位符已全部替换。

### Node 版脚本（可选）

仓库同时提供 Node 版补丁脚本，逻辑与 PowerShell 安装器一致（共享同一备份目录），需要 Node.js 18+：

```bash
node source/apply.mjs --dry-run                 # 只显示版本与词条统计
node source/apply.mjs --app-dir "C:\Path\To\Capy" --kill
node source/verify.mjs --app-dir "C:\Path\To\Capy"
node source/status.mjs
node source/restore.mjs --kill
```

也可以通过环境变量 `CAPY_APP_DIR` 指定安装目录。`--no-strict` 可跳过版本白名单限制。

### 审计词典覆盖率

```bash
node source/audit.mjs --app-dir "C:\Path\To\Capy" --out audit-missing.tsv
node source/audit.mjs --json --no-write
```

审计脚本会扫描安装目录的渲染进程与主进程 bundle，统计词典覆盖率，并把未覆盖的候选 UI 字符串输出为 TSV；`--json` 输出机器可读摘要。

### 渲染进程引擎说明

- 引擎（`source/engine.js`）使用 `TreeWalker` 批量翻译文本节点和属性，通过 `MutationObserver` 监听动态渲染，并每 8 秒重扫可见页面；
- `SKIP_TAGS` 与 `SKIP_SEL` 控制跳过区域；
- 命中失败的英文文本会记录在 `window.__capyZhCnMiss`，可在开发者工具控制台用 `window.__capyZhCn.dumpMiss()` 查看漏翻列表，用于补充词典。

### 主进程引导说明

- 引导（`source/main-bootstrap.js`）以 ESM `import { Menu, dialog, Notification, app } from "electron"` 开头，前置在 `out/main/main.js` 顶部；
- 通过 `app.commandLine.appendSwitch("lang", "zh-CN")` 让 Chromium 使用中文语言环境；
- 包装 `Menu.buildFromTemplate`（含菜单 role 的默认文案）、`dialog.showMessageBox/showOpenDialog/showSaveDialog` 系列、`Notification.prototype.show`；
- 引导有 `/* CAPY-ZH-CN-BOOTSTRAP-END */` 结束标记，重新应用时可幂等剥离旧引导。

## 免责声明

- 本项目与 Capy 官方无关，未获得官方认可或授权。
- 源码与词典按现状提供，不对因使用本补丁导致的任何问题承担责任；使用前请确认已备份原始文件。
- 仓库不包含 Capy 的任何原始业务代码；`payload/zh-CN.pak` 来自 Electron 45.3.3 的 Chromium 语言包。
- 本仓库未附带开源许可证（All rights reserved）。
