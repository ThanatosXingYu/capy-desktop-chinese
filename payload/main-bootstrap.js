/* CAPY-ZH-CN-BOOTSTRAP v1.0.0 — 由 capy-zh-cn 生成，勿手改 */
import { Menu as __ZhMenu, dialog as __ZhDialog, Notification as __ZhNotification, app as __ZhApp } from "electron";
(function () {
  "use strict";
  var DICT = {"Check for Updates":"检查更新","Preferences":"偏好设置","File":"文件","New Thread":"新建线程","Add a Computer…":"添加电脑…","Pair with Your Other Computer…":"与你的另一台电脑配对…","New Window":"新建窗口","New Tab":"新建标签页","Unpin Tab":"取消固定标签页","Pin Tab":"固定标签页","Copy URL":"复制 URL","Reopen Closed Tab":"重新打开已关闭的标签页","Close Tab":"关闭标签页","Close Other Tabs":"关闭其他标签页","Close Window":"关闭窗口","View":"视图","Actual Size":"实际大小","Zoom In":"放大","Zoom Out":"缩小","History":"历史记录","Back":"后退","Forward":"前进","Window":"窗口","Next Tab":"下一个标签页","Previous Tab":"上一个标签页","Help":"帮助","Edit":"编辑","Services":"服务","Hide Capy":"隐藏 Capy","Hide Others":"隐藏其他","Show All":"全部显示","Quit Capy":"退出 Capy","About Capy":"关于 Capy","Minimize":"最小化","Zoom":"缩放","Close":"关闭","Bring All to Front":"全部置于顶层","Reload":"重新加载","Force Reload":"强制重新加载","Toggle Developer Tools":"切换开发者工具","Toggle Full Screen":"切换全屏","Undo":"撤销","Redo":"重做","Cut":"剪切","Copy":"复制","Paste":"粘贴","Paste and Match Style":"粘贴并匹配样式","Delete":"删除","Select All":"全选","Start Speaking":"开始朗读","Stop Speaking":"停止朗读","Needs you":"需要你处理","Unread":"未读","View all threads…":"查看所有线程…","Computer Use":"电脑操作","Permissions granted":"已授予权限","Two permissions needed":"需要两项权限","Permission needed":"需要权限","Stop computer use":"停止电脑操作","Keeping awake · recent activity":"保持唤醒 · 最近有活动","Untitled thread":"未命名线程","Open Capy":"打开 Capy","Capy is not responding":"Capy 未响应","The window stopped answering. You can keep waiting or reload it.":"窗口没有响应。你可以继续等待或重新加载。","Reload window":"重新加载窗口","Keep waiting":"继续等待","Show logs":"显示日志","Quit":"退出","Relaunch Capy":"重新启动 Capy","Continue":"继续","Later":"稍后","Move Capy to Applications?":"将 Capy 移到“应用程序”文件夹？","Capy works best from your Applications folder. Move it there and Capy will reopen.":"Capy 在“应用程序”文件夹中运行效果最佳。将它移到那里后 Capy 会重新打开。","Move to Applications":"移到“应用程序”","Not Now":"暂不","Remove this pairing from this PC?":"从这台电脑移除配对？","This PC holds a pairing for this organization, which isn't in your organization list. Removing it forgets the pairing on this PC only.":"这台电脑保存了某个组织的配对，但该组织不在你的组织列表中。移除后只会忘记这台电脑上的配对。","Remove Pairing":"移除配对","Cancel":"取消","A new version of Capy is ready to install":"Capy 新版本已准备好安装","A new version of Capy is downloading":"正在下载 Capy 新版本","An update check is already running":"更新检查已在运行","You're using the latest version of Capy":"你正在使用最新版本的 Capy","Restart Now":"立即重启","Choose where Capy creates worktrees":"选择 Capy 创建工作树的位置","Capy keeps running in the tray":"Capy 将继续在托盘中运行","Threads can still use this PC. Quit from the tray menu.":"线程仍可使用这台电脑。请从托盘菜单退出。","No Guesses Found":"未找到拼写建议","Open in Capy browser":"在 Capy 浏览器中打开","Copy Link":"复制链接","Config":"配置","Command":"命令","Sign-in is not configured":"未配置登录","Sign in before verifying":"请先登录再验证","You're already signed in":"你已经登录","Start again from your email":"从邮箱重新开始","Sign in before changing two-step verification":"请先登录再更改两步验证","Sign in before adding a passkey":"请先登录再添加通行密钥","Sign in again to add a passkey":"请重新登录以添加通行密钥","GitHub CLI (gh) is not installed on this computer":"这台电脑上未安装 GitHub CLI (gh)","Git folder inspection timed out after 15 seconds, check the folder and try again":"检查 Git 文件夹超时（15 秒），请检查文件夹后重试","Linked folder limit reached, unlink a folder first: 64":"已达到关联文件夹上限，请先取消关联一个文件夹：64","This device has no worktree folder":"此设备没有工作树文件夹","The page window did not load":"页面窗口未加载","Drive disk thread stopped":"Drive 磁盘线程已停止","Plugin bundle":"插件包","Drive":"Drive","Trust state was removed outside Capy: reset trust on this computer first":"信任状态已在 Capy 外部被移除：请先重置这台电脑的信任状态","No session token available":"没有可用的会话令牌","No identity provider configured":"未配置身份提供商","No Capy API origin configured":"未配置 Capy API 源","No web origin configured":"未配置 Web 源","Clerk frontend API request timed out":"Clerk 前端 API 请求超时","unreadable credential":"无法读取凭据","Connection already failed":"连接已失败","no identity provider":"没有身份提供商","The drive folder is not a folder Capy can adopt":"该 Drive 文件夹不是 Capy 可以接管的文件夹","The staged folder is not a folder Capy made":"暂存文件夹不是 Capy 创建的文件夹","The drive folder holds files and no sidecar that names this drive":"Drive 文件夹中有文件，但没有标明此 Drive 的附属文件","The staged folder holds files and no sidecar that names this drive":"暂存文件夹中有文件，但没有标明此 Drive 的附属文件","Files arrived in the drive folder during the cutover":"切换期间有文件到达 Drive 文件夹","Files arrived in the staging folder during the cutover":"切换期间有文件到达暂存文件夹","The engine journal holds unsent work":"引擎日志中有未发送的工作","Unexpected commit answer:":"意外的提交响应：","Unexpected tree answer:":"意外的树响应：","Unexpected changes answer:":"意外的变更响应：","Invalid snapshot id":"无效的快照 ID","no connected gateway accepts presigned uploads":"没有已连接的网关接受预签名上传","the upload did not complete in time":"上传未及时完成","The program name of a command cannot be Redacted":"命令的程序名不能是 Redacted","Template part 0 contains an invalid escape sequence":"模板部分 0 包含无效的转义序列","Screen & System Audio Recording":"屏幕与系统音频录制","System & App Protection Override":"系统与应用保护覆盖","Device Control and Data Access":"设备控制与数据访问","Accessibility":"辅助功能","Grant":"授予","Stop":"停止","Stop ·":"停止 ·","Keeping awake ·":"保持唤醒 ·","workspace running":"个工作区运行中","workspaces running":"个工作区运行中","This Mac":"这台 Mac","This PC":"这台电脑","This computer":"这台电脑","Remove this pairing from this Mac?":"从这台 Mac 移除配对？","Remove this pairing from this computer?":"从这台电脑移除配对？","This Mac holds a pairing for this organization, which isn't in your organization list. Removing it forgets the pairing on this Mac only.":"这台 Mac 保存了某个组织的配对，但该组织不在你的组织列表中。移除后只会忘记这台 Mac 上的配对。","This computer holds a pairing for this organization, which isn't in your organization list. Removing it forgets the pairing on this computer only.":"这台电脑保存了某个组织的配对，但该组织不在你的组织列表中。移除后只会忘记这台电脑上的配对。"};
  var RULES = [["^Tab (\\d)$","标签页 $1"],["^Grant (.+)$","授予 $1"],["^Stop · (.+)$","停止 · $1"],["^Keeping awake · (\\d+) workspaces? running$","保持唤醒 · $1 个工作区运行中"],["^Version (.+) installs when the app restarts$","版本 $1 将在应用重启时安装"],["^Current version: (.+)$","当前版本：$1"],["^Remove this pairing from this (PC|Mac|computer)\\?$","从这台$1移除配对？"],["^This (PC|Mac|computer) holds a pairing for (.+), which isn't in your organization list\\. Removing it forgets the pairing on this (PC|Mac|computer) only\\.$","这台$1持有 $2 的配对，但该组织不在你的组织列表中。移除后只会忘记这台$1上的配对。"],["^A new version of (.+) is ready to install$","$1 新版本已准备好安装"],["^A new version of (.+) is downloading$","正在下载 $1 新版本"],["^You're using the latest version of (.+)$","你正在使用最新版本的 $1"],["^Move (.+) to Applications\\?$","将 $1 移到“应用程序”文件夹？"],["^(.+) works best from your Applications folder\\. Move it there and (.+) will reopen\\.$","$1 在“应用程序”文件夹中运行效果最佳。将它移到那里后，$2 会重新打开。"],["^(.+) keeps running in the tray$","$1 将继续在托盘中运行"],["^Threads can still use this (PC|Mac|computer)\\. Quit from the tray menu\\.$","线程仍可使用这台$1。请从托盘菜单退出。"],["^Quit (.+)$","退出 $1"],["^About (.+)$","关于 $1"],["^Hide (.+)$","隐藏 $1"]];
  var VERSION = "1.0.0";

  function lookup(t) {
    if (Object.prototype.hasOwnProperty.call(DICT, t)) return DICT[t];
    var low = t.toLowerCase();
    if (low !== t && Object.prototype.hasOwnProperty.call(DICT, low)) return DICT[low];
    for (var i = 0; i < RULES.length; i++) {
      var m = t.match(RULES[i][0]);
      if (m) return t.replace(RULES[i][0], RULES[i][1]);
    }
    return null;
  }

  function tr(raw) {
    if (typeof raw !== "string" || !raw) return raw;
    if (!/[A-Za-z]/.test(raw)) return raw;
    if (/[\u4e00-\u9fff]/.test(raw)) return raw;
    var lead = raw.match(/^\s*/)[0];
    var tail = raw.match(/\s*$/)[0];
    var core = raw.trim();
    if (!core) return raw;
    var hit = lookup(core);
    if (hit === null) {
      var m = core.match(/^(.*?)(\.\.\.|…|:)$/);
      if (m && m[1]) {
        var h2 = lookup(m[1]);
        if (h2 !== null) hit = h2 + (m[2] === ":" ? "：" : "…");
      }
    }
    if (hit === null) return raw;
    return lead + hit + tail;
  }

  try { __ZhApp.commandLine.appendSwitch("lang", "zh-CN"); } catch (e) {}

  var ROLE_LABELS = {
    about: "关于 Capy", services: "服务", hide: "隐藏 Capy", hideOthers: "隐藏其他", unhide: "全部显示",
    quit: "退出 Capy", undo: "撤销", redo: "重做", cut: "剪切", copy: "复制", paste: "粘贴",
    pasteAndMatchStyle: "粘贴并匹配样式", delete: "删除", selectAll: "全选", reload: "重新加载",
    forceReload: "强制重新加载", toggleDevTools: "切换开发者工具", resetZoom: "实际大小", zoomIn: "放大",
    zoomOut: "缩小", togglefullscreen: "切换全屏", window: "窗口", minimize: "最小化", zoom: "缩放",
    close: "关闭", help: "帮助", editMenu: "编辑", fileMenu: "文件", viewMenu: "视图", windowMenu: "窗口",
    appMenu: "Capy", startSpeaking: "开始朗读", stopSpeaking: "停止朗读", toggleSpellChecker: "切换拼写检查",
    toggleTabBar: "切换标签栏", selectNextTab: "选择下一个标签页", selectPreviousTab: "选择上一个标签页",
    showAllTabs: "显示所有标签页", mergeAllWindows: "合并所有窗口", moveTabToNewWindow: "将标签页移到新窗口",
    front: "全部置于顶层"
  };

  function trMenuItems(items) {
    if (!Array.isArray(items)) return items;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item || typeof item !== "object") continue;
      if (typeof item.label === "string") item.label = tr(item.label);
      else if (typeof item.role === "string" && Object.prototype.hasOwnProperty.call(ROLE_LABELS, item.role)) item.label = ROLE_LABELS[item.role];
      if (typeof item.sublabel === "string") item.sublabel = tr(item.sublabel);
      if (typeof item.toolTip === "string") item.toolTip = tr(item.toolTip);
      if (Array.isArray(item.submenu)) trMenuItems(item.submenu);
    }
    return items;
  }

  try {
    var origBuild = __ZhMenu.buildFromTemplate.bind(__ZhMenu);
    __ZhMenu.buildFromTemplate = function (template) {
      try { template = trMenuItems(template); } catch (e) {}
      return origBuild(template);
    };
  } catch (e) {}

  function trDialogOptions(opts) {
    if (!opts || typeof opts !== "object") return opts;
    if (typeof opts.title === "string") opts.title = tr(opts.title);
    if (typeof opts.message === "string") opts.message = tr(opts.message);
    if (typeof opts.detail === "string") opts.detail = tr(opts.detail);
    if (typeof opts.buttonLabel === "string") opts.buttonLabel = tr(opts.buttonLabel);
    if (typeof opts.nameFieldLabel === "string") opts.nameFieldLabel = tr(opts.nameFieldLabel);
    if (Array.isArray(opts.buttons)) opts.buttons = opts.buttons.map(function (b) { return tr(b); });
    return opts;
  }

  function wrapDialog(name) {
    try {
      var orig = __ZhDialog[name];
      if (typeof orig !== "function") return;
      __ZhDialog[name] = function (a, b) {
        if (arguments.length >= 2 && typeof a === "object" && a !== null && typeof a.isDestroyed === "function") {
          return orig.call(__ZhDialog, a, trDialogOptions(b));
        }
        return orig.call(__ZhDialog, trDialogOptions(a));
      };
    } catch (e) {}
  }
  ["showMessageBox", "showMessageBoxSync", "showOpenDialog", "showOpenDialogSync", "showSaveDialog", "showSaveDialogSync"].forEach(wrapDialog);

  try {
    var origShow = __ZhNotification.prototype.show;
    if (typeof origShow === "function") {
      __ZhNotification.prototype.show = function () {
        try {
          if (typeof this.title === "string") this.title = tr(this.title);
          if (typeof this.body === "string") this.body = tr(this.body);
        } catch (e) {}
        return origShow.call(this);
      };
    }
  } catch (e) {}

  try { global.__CAPY_ZH_CN__ = VERSION; } catch (e) {}
})();
/* CAPY-ZH-CN-BOOTSTRAP-END */
