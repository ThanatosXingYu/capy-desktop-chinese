/* CAPY-ZH-CN-BOOTSTRAP v1.1.0 — 由 capy-zh-cn 生成，勿手改 */
import { Menu as __ZhMenu, dialog as __ZhDialog, Notification as __ZhNotification, app as __ZhApp } from "electron";
(function () {
  "use strict";
  var DICT = {"Check for Updates":"检查更新","Preferences":"偏好设置","File":"文件","New Thread":"新建线程","Add a Computer…":"添加电脑…","Pair with Your Other Computer…":"与你的另一台电脑配对…","New Window":"新建窗口","New Tab":"新建标签页","Unpin Tab":"取消固定标签页","Pin Tab":"固定标签页","Copy URL":"复制 URL","Reopen Closed Tab":"重新打开已关闭的标签页","Close Tab":"关闭标签页","Close Other Tabs":"关闭其他标签页","Close Window":"关闭窗口","View":"视图","Actual Size":"实际大小","Zoom In":"放大","Zoom Out":"缩小","History":"历史记录","Back":"后退","Forward":"前进","Window":"窗口","Next Tab":"下一个标签页","Previous Tab":"上一个标签页","Help":"帮助","Edit":"编辑","Services":"服务","Hide Capy":"隐藏 Capy","Hide Others":"隐藏其他","Show All":"全部显示","Quit Capy":"退出 Capy","About Capy":"关于 Capy","Minimize":"最小化","Zoom":"缩放","Close":"关闭","Bring All to Front":"全部置于顶层","Reload":"重新加载","Force Reload":"强制重新加载","Toggle Developer Tools":"切换开发者工具","Toggle Full Screen":"切换全屏","Undo":"撤销","Redo":"重做","Cut":"剪切","Copy":"复制","Paste":"粘贴","Paste and Match Style":"粘贴并匹配样式","Delete":"删除","Select All":"全选","Start Speaking":"开始朗读","Stop Speaking":"停止朗读","Needs you":"需要你处理","Unread":"未读","View all threads…":"查看所有线程…","Computer Use":"电脑操作","Permissions granted":"已授予权限","Two permissions needed":"需要两项权限","Permission needed":"需要权限","Stop computer use":"停止电脑操作","Keeping awake · recent activity":"保持唤醒 · 最近有活动","Untitled thread":"未命名线程","Open Capy":"打开 Capy","Capy is not responding":"Capy 未响应","The window stopped answering. You can keep waiting or reload it.":"窗口没有响应。你可以继续等待或重新加载。","Reload window":"重新加载窗口","Keep waiting":"继续等待","Show logs":"显示日志","Quit":"退出","Relaunch Capy":"重新启动 Capy","Continue":"继续","Later":"稍后","Move Capy to Applications?":"将 Capy 移到“应用程序”文件夹？","Capy works best from your Applications folder. Move it there and Capy will reopen.":"Capy 在“应用程序”文件夹中运行效果最佳。将它移到那里后 Capy 会重新打开。","Move to Applications":"移到“应用程序”","Not Now":"暂不","Remove this pairing from this PC?":"从这台电脑移除配对？","This PC holds a pairing for this organization, which isn't in your organization list. Removing it forgets the pairing on this PC only.":"这台电脑保存了某个组织的配对，但该组织不在你的组织列表中。移除后只会忘记这台电脑上的配对。","Remove Pairing":"移除配对","Cancel":"取消","A new version of Capy is ready to install":"Capy 新版本已准备好安装","A new version of Capy is downloading":"正在下载 Capy 新版本","An update check is already running":"更新检查已在运行","You're using the latest version of Capy":"你正在使用最新版本的 Capy","Restart Now":"立即重启","Choose where Capy creates worktrees":"选择 Capy 创建工作树的位置","Capy keeps running in the tray":"Capy 将继续在托盘中运行","Threads can still use this PC. Quit from the tray menu.":"线程仍可使用这台电脑。请从托盘菜单退出。","No Guesses Found":"未找到拼写建议","Open in Capy browser":"在 Capy 浏览器中打开","Copy Link":"复制链接","Config":"配置","Command":"命令","Sign-in is not configured":"未配置登录","Sign in before verifying":"请先登录再验证","You're already signed in":"你已经登录","Start again from your email":"从邮箱重新开始","Sign in before changing two-step verification":"请先登录再更改两步验证","Sign in before adding a passkey":"请先登录再添加通行密钥","Sign in again to add a passkey":"请重新登录以添加通行密钥","GitHub CLI (gh) is not installed on this computer":"这台电脑上未安装 GitHub CLI (gh)","Git folder inspection timed out after 15 seconds, check the folder and try again":"检查 Git 文件夹超时（15 秒），请检查文件夹后重试","Linked folder limit reached, unlink a folder first: 64":"已达到关联文件夹上限，请先取消关联一个文件夹：64","This device has no worktree folder":"此设备没有工作树文件夹","The page window did not load":"页面窗口未加载","Drive disk thread stopped":"Drive 磁盘线程已停止","Plugin bundle":"插件包","Drive":"Drive","Trust state was removed outside Capy: reset trust on this computer first":"信任状态已在 Capy 外部被移除：请先重置这台电脑的信任状态","No session token available":"没有可用的会话令牌","No identity provider configured":"未配置身份提供商","No Capy API origin configured":"未配置 Capy API 源","No web origin configured":"未配置 Web 源","Clerk frontend API request timed out":"Clerk 前端 API 请求超时","unreadable credential":"无法读取凭据","Connection already failed":"连接已失败","no identity provider":"没有身份提供商","The drive folder is not a folder Capy can adopt":"该 Drive 文件夹不是 Capy 可以接管的文件夹","The staged folder is not a folder Capy made":"暂存文件夹不是 Capy 创建的文件夹","The drive folder holds files and no sidecar that names this drive":"Drive 文件夹中有文件，但没有标明此 Drive 的附属文件","The staged folder holds files and no sidecar that names this drive":"暂存文件夹中有文件，但没有标明此 Drive 的附属文件","Files arrived in the drive folder during the cutover":"切换期间有文件到达 Drive 文件夹","Files arrived in the staging folder during the cutover":"切换期间有文件到达暂存文件夹","The engine journal holds unsent work":"引擎日志中有未发送的工作","Unexpected commit answer:":"意外的提交响应：","Unexpected tree answer:":"意外的树响应：","Unexpected changes answer:":"意外的变更响应：","Invalid snapshot id":"无效的快照 ID","no connected gateway accepts presigned uploads":"没有已连接的网关接受预签名上传","the upload did not complete in time":"上传未及时完成","The program name of a command cannot be Redacted":"命令的程序名不能是 Redacted","Template part 0 contains an invalid escape sequence":"模板部分 0 包含无效的转义序列","Screen & System Audio Recording":"屏幕与系统音频录制","System & App Protection Override":"系统与应用保护覆盖","Device Control and Data Access":"设备控制与数据访问","Accessibility":"辅助功能","Grant":"授予","Stop":"停止","Stop ·":"停止 ·","Keeping awake ·":"保持唤醒 ·","workspace running":"个工作区运行中","workspaces running":"个工作区运行中","This Mac":"这台 Mac","This PC":"这台电脑","This computer":"这台电脑","Remove this pairing from this Mac?":"从这台 Mac 移除配对？","Remove this pairing from this computer?":"从这台电脑移除配对？","This Mac holds a pairing for this organization, which isn't in your organization list. Removing it forgets the pairing on this Mac only.":"这台 Mac 保存了某个组织的配对，但该组织不在你的组织列表中。移除后只会忘记这台 Mac 上的配对。","This computer holds a pairing for this organization, which isn't in your organization list. Removing it forgets the pairing on this computer only.":"这台电脑保存了某个组织的配对，但该组织不在你的组织列表中。移除后只会忘记这台电脑上的配对。","A new update is ready to install":"新更新已准备好安装","Check your connection and try again":"检查连接后重试","Could not check for updates":"无法检查更新","Free up space, then check for updates again":"释放空间后再检查更新","Capy changed on disk":"Capy 在磁盘上已更改","Capy hit an internal error":"Capy 遇到内部错误","Capy's window failed to start":"Capy 窗口启动失败","Capy's files were replaced or removed while it was running, so some pages can't load. Relaunch Capy to continue.":"Capy 运行期间其文件被替换或删除，因此部分页面无法加载。请重新启动 Capy 以继续。","Device enrollment timed out":"设备注册超时","Sign in to pair this computer":"登录以配对这台电脑","Sign in and pair this computer before using its device key":"使用设备密钥前，请先登录并配对这台电脑","The pairing expired: start it again":"配对已过期：请重新开始","Your other computer did not accept the digits":"你的另一台电脑未接受验证码","The digits did not match. Start again in the browser.":"验证码不匹配。请在浏览器中重新开始。","The digits did not match. Start again on both computers.":"验证码不匹配。请在两台电脑上重新开始。","No browser is waiting to sign in. Start in the browser first.":"没有浏览器正在等待登录。请先在浏览器中开始。","No new computer asked to pair within 5 minutes":"5 分钟内没有新电脑请求配对","Pair is unknown or expired, or the code is wrong: start a new pair":"配对未知或已过期，或验证码错误：请开始新的配对","Pair is unknown, expired or already joined":"配对未知、已过期或已加入","This computer is waiting for the server's record of its trust state":"这台电脑正在等待服务器记录其信任状态","This computer's trust state changed while you confirmed: try again":"在你确认期间，这台电脑的信任状态已更改：请重试","This computer's trust state needs no reset":"这台电脑的信任状态无需重置","Lowering protection needs this computer connected to Capy: try again when it is online":"降低保护需要这台电脑连接到 Capy：请在其在线时重试","Capy did not record the lower setting for this computer: check that it is online and its key list is stored, then try again":"Capy 未记录这台电脑的较低设置：请检查其是否在线且密钥列表已存储，然后重试","Update refused: trust state was removed outside Capy and is not reset":"更新被拒绝：信任状态已在 Capy 外部移除且未重置","Update feed read timed out":"读取更新源超时","Update names a key list this computer does not hold":"更新指定了这台电脑没有的密钥列表","Tool failed":"工具失败","Unreadable ShipIt job":"无法读取 ShipIt 任务","This build has no pin for its tunnel host":"此版本未固定其隧道主机","This build pins no environment for its tunnel host":"此版本未为其隧道主机固定环境","This build pins no platform key for its tunnel host":"此版本未为其隧道主机固定平台密钥","This build pins no platform key for its tunnel host, so the switch stays off":"此版本未为其隧道主机固定平台密钥，因此开关保持关闭","This computer pairs only while its list has never held a key but its own: reset it in person first":"这台电脑仅在其列表从未包含除自身密钥之外的密钥时才能配对：请先亲自重置","The new computer's key list does not start with the key whose code was typed":"新电脑的密钥列表不是以输入验证码对应的密钥开头","The device that answered is not a browser":"响应的设备不是浏览器","The device that answered is not a computer":"响应的设备不是电脑","Folder linking is not available on this machine":"此机器不支持文件夹链接","Local pull reads are not available on this machine":"此机器不支持本地拉取读取","worktree management is not available on this machine":"此机器不支持工作树管理","handoff is not available on this machine":"此机器不支持交接","The connection dropped after the request was sent; the call may have taken effect":"请求发送后连接断开；该调用可能已生效","The server exited after receiving the request; its effect is unknown":"服务器收到请求后退出；其效果未知","No response frame matched the request":"没有响应帧匹配该请求","Malformed response frame":"响应帧格式错误","Method not found":"未找到方法","Invalid bearer token":"无效的 Bearer 令牌","Bad request":"错误请求","Not found":"未找到","The response exceeded the byte response limit":"响应超过字节限制","The diff exceeds the byte limit":"差异超过字节限制","Grant Screen & System Audio Recording…":"授予屏幕与系统音频录制权限…","Grant System & App Protection Override…":"授予系统与应用保护覆盖权限…","Grant Device Control and Data Access…":"授予设备控制与数据访问权限…","Grant Accessibility…":"授予辅助功能权限…","Install Git for Windows to run commands on this PC":"安装 Git for Windows 以在此电脑上运行命令","Sign in with SSO to reconnect":"使用 SSO 登录以重新连接","The desktop app is quitting":"桌面应用正在退出","This machine does not run the drive engine":"此机器不运行 Drive 引擎","Capy's window stopped working":"Capy 的窗口已停止工作","No published versions on GitHub":"GitHub 上没有已发布的版本","Nothing ran: computer use is not allowed for this thread on this machine yet":"未运行任何内容：此机器上的此线程尚不允许使用电脑操作","Pages open only from a Capy window":"页面只能从 Capy 窗口打开","No presentation is stored for this request":"此请求没有存储的演示文稿","Editor launch failed":"编辑器启动失败","Changed since the previous tree:":"自上一个目录树以来的更改：","No change since the previous tree.":"自上一个目录树以来没有更改。","Running actions":"正在运行操作","Authentication failed":"认证失败","No session":"没有会话","No API origin configured":"未配置 API 源","Could not open your browser, try again":"无法打开你的浏览器，请重试","Could not create a Chrome profile":"无法创建 Chrome 配置文件","Could not remove staged edit":"无法移除暂存的编辑","Checking for update":"正在检查更新","Closing proxy server":"正在关闭代理服务器","Drive client did not start":"Drive 客户端未启动","Drive client started":"Drive 客户端已启动","Drive download failed":"Drive 下载失败","Drive bundle download failed":"Drive 包下载失败","Drive bundle upload failed":"Drive 包上传失败","Drive object upload failed":"Drive 对象上传失败","Drive feed: server unreachable":"Drive 源：服务器不可达","Drive feed: read refused":"Drive 源：读取被拒绝","Drive feed: this client is too old, and its tree stays":"Drive 源：此客户端过旧，其目录树保留","Drive flush: state unavailable":"Drive 刷新：状态不可用","Drive download: attempt failed":"Drive 下载：尝试失败","Drive download: slow object":"Drive 下载：对象缓慢","Drive download: staged file not closed":"Drive 下载：暂存文件未关闭","A link inside Capy's drive state is not followed":"不跟随 Capy Drive 状态内的链接","Capy does not start programs from there":"Capy 不会从那里启动程序","Capy Lite annual":"Capy Lite 年付","Capy Pro annual":"Capy Pro 年付","The initialize and refresh scripts for this repository.":"此仓库的初始化与刷新脚本。","Update hunk does not contain any lines":"更新块不包含任何行","Could not find gpg outside the workspace":"在工作区外找不到 gpg","Could not read the kernel's ephemeral port range":"无法读取内核的临时端口范围","Could not release the CDP port probe":"无法释放 CDP 端口探测","Checking for arm64 in uname":"正在 uname 中检查 arm64","Checking for macOS Rosetta environment":"正在检查 macOS Rosetta 环境"};
  var RULES = [["^Tab (\\d)$","标签页 $1"],["^Stop · (.+)$","停止 · $1"],["^Keeping awake · (\\d+) workspaces? running$","保持唤醒 · $1 个工作区运行中"],["^Version (.+) installs when the app restarts$","版本 $1 将在应用重启时安装"],["^Current version: (.+)$","当前版本：$1"],["^Remove this pairing from this (PC|Mac|computer)\\?$","从这台$1移除配对？"],["^This (PC|Mac|computer) holds a pairing for (.+), which isn't in your organization list\\. Removing it forgets the pairing on this (PC|Mac|computer) only\\.$","这台$1持有 $2 的配对，但该组织不在你的组织列表中。移除后只会忘记这台$1上的配对。"],["^A new version of (.+) is ready to install$","$1 新版本已准备好安装"],["^A new version of (.+) is downloading$","正在下载 $1 新版本"],["^You're using the latest version of (.+)$","你正在使用最新版本的 $1"],["^Move (.+) to Applications\\?$","将 $1 移到“应用程序”文件夹？"],["^(.+) works best from your Applications folder\\. Move it there and (.+) will reopen\\.$","$1 在“应用程序”文件夹中运行效果最佳。将它移到那里后，$2 会重新打开。"],["^(.+) keeps running in the tray$","$1 将继续在托盘中运行"],["^Threads can still use this (PC|Mac|computer)\\. Quit from the tray menu\\.$","线程仍可使用这台$1。请从托盘菜单退出。"],["^Not enough disk space to update \\(needs (\\d+) MB\\)$","磁盘空间不足，无法更新（需要 $1 MB）"],["^The pairing was (.+): start it again$","配对状态为 $1：请重新开始"],["^Unknown editor: (.+)$","未知编辑器：$1"],["^No (.+) installer in the latest release$","最新版本中没有 $1 安装程序"],["^The preload script failed: (.+)$","预加载脚本失败：$1"],["^The worktree folder could not be saved: (.+)$","无法保存工作树文件夹：$1"],["^Could not create the clone folder: (.+)$","无法创建克隆文件夹：$1"],["^Could not initialize git in the folder: (.+)$","无法在该文件夹中初始化 git：$1"],["^Could not inspect this folder with git (.+): (.+)$","无法使用 git $1 检查此文件夹：$2"],["^Could not remove the worktree row: (.+)$","无法移除工作树记录：$1"],["^Could not write the worktree row: (.+)$","无法写入工作树记录：$1"],["^Folder already exists at (.+)$","文件夹已存在于 $1"],["^Folder was not found: (.+)$","未找到文件夹：$1"],["^Folder is not shared from this device: (.+)$","此设备未共享该文件夹：$1"],["^Folder is outside the reachable folders: (.+)$","文件夹超出可访问范围：$1"],["^Folder is inside a managed worktree and cannot be linked: (.+)$","文件夹位于受管工作树内，无法链接：$1"],["^Clone destination must be an absolute path: (.+)$","克隆目标必须是绝对路径：$1"],["^Workspace root must be absolute with no trailing slash and no relative segments: (.+)$","工作区根目录必须是绝对路径，且不能有尾部斜杠或相对路径段：$1"],["^The diff of (.+) exceeds (.+) bytes$","$1 的差异超过 $2 字节"],["^The response exceeded the (.+) byte response limit$","响应超过 $1 字节的限制"],["^The batch exceeds the (.+) ms duration limit on this Windows desktop; split long waits, drags, or key holds across awaits$","此批次超过此 Windows 桌面的 $1 毫秒时长限制；请将长时间等待、拖动或按键拆分到多个 await 中"],["^The batch exceeds the (.+) desktop event limit on this Windows desktop; split it across awaits or shorten long drags, scrolls, and repeats$","此批次超过此 Windows 桌面的 $1 个桌面事件限制；请拆分到多个 await 中，或缩短拖动、滚动和重复操作"],["^The test render did not finish within (.+)ms$","测试渲染未在 $1 毫秒内完成"],["^The drive folder was replaced while it was staged; what was staged is kept at (.+)$","Drive 文件夹在暂存期间被替换；已暂存的内容保留在 $1"],["^A drive file this release cannot read is kept, so the drive is held: (.+)$","此版本无法读取的 Drive 文件已保留，因此 Drive 被挂起：$1"],["^Queued since (.+)$","自 $1 起排队"]];
  var VERSION = "1.1.0";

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
