/* Capy Desktop 简体中文汉化层 (capy-zh-cn) — 渲染进程页面注入脚本
 * 运行在 capy://app 主世界：词典精确替换 + 正则规则 + MutationObserver 增量翻译。
 * 由 capy-zh-cn 的 apply 脚本生成，请勿直接修改安装目录里的副本。
 */
(function () {
  "use strict";
  if (window.__capyZhCnInstalled) return;
  window.__capyZhCnInstalled = true;

  var DICT = {"Cancel":"取消","Retry":"重试","Close":"关闭","Delete":"删除","New thread":"新建线程","Confirm":"确认","Threads":"线程","Files":"文件","Draft":"草稿","Failed":"失败","Approve":"批准","Decline":"拒绝","Skills":"技能","New side thread":"新建侧边线程","Devices":"设备","Medium":"中","Switch":"切换","MCP servers":"MCP 服务器","Upload attachment":"上传附件","Name":"名称","Email":"邮箱","Copy link":"复制链接","Models":"模型","Organization":"组织","Review":"审查","Back":"返回","Decode":"解码","Open thread":"打开线程","Repositories":"仓库","Open diffs":"打开差异","Instructions":"指令","None":"无","Search":"搜索","Members":"成员","Clear search":"清除搜索","Sign out":"退出登录","New tab":"新建标签页","Two-step verification":"两步验证","Activity":"活动","Password":"密码","Memory":"记忆","Last used":"最近使用","Unpack":"解包","The initialize and refresh scripts for this repository.":"此仓库的初始化与刷新脚本。","Something went wrong":"出错了","History":"历史记录","Environment variables":"环境变量","Integrations":"集成","Import":"导入","Docks":"Dock","Billing":"账单","Usage":"用量","Forward":"前进","Copy URL":"复制 URL","This device":"此设备","Reviewed":"已审查","Mark as unread":"标记为未读","Change status":"更改状态","Change labels":"更改标签","Mode":"模式","Profile":"个人资料","Reload Capy":"重新加载 Capy","Export logs":"导出日志","Close tab":"关闭标签页","Close other tabs":"关闭其他标签页","Close tabs to the left":"关闭左侧标签页","Close tabs to the right":"关闭右侧标签页","Update":"更新","Email me a code instead":"改为通过邮箱发送验证码","Recovery code":"恢复代码","Stop run":"停止运行","Open settings":"打开设置","New terminal":"新建终端","Next match":"下一个匹配项","Open in editor":"在编辑器中打开","Thread actions":"线程操作","Reopen closed tab":"重新打开已关闭的标签页","Pin tab":"固定标签页","Next tab":"下一个标签页","Previous tab":"上一个标签页","Change priority":"更改优先级","Change assignees":"更改负责人","Large":"大","Select":"选择","Combobox":"组合框","Explore":"探索","General":"通用","Appearance":"外观","Invitations":"邀请","Cloud credentials":"云凭据","Generic OIDC":"通用 OIDC","Title instructions":"标题指令","Delete organization":"删除组织","Balance":"余额","Settings":"设置","Service":"服务","Config":"配置","This device is not paired here":"此设备未在此处配对","Guide":"指南","Search files":"搜索文件","Open in GitHub":"在 GitHub 中打开","Sidebar pages":"侧边栏页面","Delete account":"删除账号","Referrals":"推荐","Invite by email":"通过邮箱邀请","Credits added":"额度已添加","Shortcuts":"快捷键","Projects & setup":"项目与设置","MCP & plugins":"MCP 与插件","Service users":"服务用户","API keys":"API 密钥","Default model":"默认模型","Guides":"指南","Identity & access":"身份与访问","Something went wrong!":"出错了！","Not Found":"未找到","Duplicate tab":"复制标签页","Move to new window":"移到新窗口","Importing threads":"正在导入线程","This Linux desktop has no keyring, so Capy stores your session with weaker protection. Install GNOME Keyring or KWallet for full protection.":"此 Linux 桌面没有密钥环，因此 Capy 会以较弱的保护存储你的会话。安装 GNOME Keyring 或 KWallet 以获得完整保护。","Download the desktop app":"下载桌面应用","Open command menu":"打开命令菜单","Toggle sidebar":"切换侧边栏","Switch Captains and Threads":"切换 Captain 与线程","Toggle pane full screen":"切换窗格全屏","Focus next pane":"聚焦下一个窗格","Focus previous pane":"聚焦上一个窗格","Open model picker":"打开模型选择器","Open browser":"打开浏览器","Focus composer":"聚焦输入框","Comment on selected text":"对选中文本评论","Allow request":"允许请求","Submit request":"提交请求","Focus terminal":"聚焦终端","Find in terminal":"在终端中查找","Find in chat":"在聊天中查找","Find in diff":"在差异中查找","Copy preview image":"复制预览图片","Download preview image":"下载预览图片","Annotate preview":"标注预览","Send media comments":"发送媒体评论","Save file":"保存文件","Previous thread tab":"上一个线程标签页","Next thread tab":"下一个线程标签页","Back to opening tab":"返回打开时的标签页","Previous sidebar thread":"上一个侧边栏线程","Next sidebar thread":"下一个侧边栏线程","Next unread Captain or thread":"下一个未读 Captain 或线程","Next item in list":"列表中的下一项","Previous item in list":"列表中的上一项","Select item in list":"选择列表中的项","Archive or unarchive":"归档或取消归档","Settle or un-settle":"结算或取消结算","Copy tab URL":"复制标签页 URL","Copy pull request link":"复制拉取请求链接","Show pull request overview":"显示拉取请求概览","Show pull request guide":"显示拉取请求指南","Show pull request diff":"显示拉取请求差异","Next issue that needs you":"下一个需要你处理的问题","This page stopped rendering. Reload to continue, other tabs are unaffected.":"此页面已停止渲染。重新加载以继续，其他标签页不受影响。","New members":"新成员","Auto-reload receipts":"自动充值收据","Failed payments":"失败的付款","Shared by teammates":"队友共享","Paired devices":"已配对设备","Default project":"默认项目","Human feedback":"人工反馈","Your pull requests":"你的拉取请求","Agent config":"代理配置","Review tiers":"审查层级","PR filters":"PR 筛选器","Ignore paths":"忽略路径","Custom instructions":"自定义指令","Private work":"私有工作","Issue states":"问题状态","Plan":"计划","Sponsored allowance":"赞助额度","Workspace type":"工作区类型","Billing activity":"账单活动","Audit log":"审计日志","Invalid input":"无效输入","Unable to clear storage":"无法清除存储","Unable to get size":"无法获取大小","Unable to get keys":"无法获取密钥","non 2xx status code":"非 2xx 状态码","Capy can't confirm your sign-in":"Capy 无法确认你的登录","Confirm it's you to make this change":"确认是你本人以进行此更改","Verification did not go through, sign out and back in":"验证未通过，请退出登录后重新登录","Drive not syncing on this machine":"此机器上的 Drive 未同步","Sapphire Blue":"蓝宝石蓝","Galaxy Purple":"银河紫","Blushing Pink":"腮红粉","Capy Brown":"Capy 棕","Godmode Red":"上帝模式红","Pelican Orange":"鹈鹕橙","Yuzu Yellow":"柚子黄","Olive Hay":"橄榄干草","Grass Green":"草绿","Envious Emerald":"羡慕翡翠","Browser key is not readable":"浏览器密钥不可读","Revoke storage is unavailable":"撤销存储不可用","Revoke storage is unreadable":"撤销存储不可读","Revoke storage is full or unavailable":"撤销存储已满或不可用","The device read failed":"设备读取失败","Check for Updates":"检查更新","New Window":"新建窗口","Zoom In":"放大","Zoom Out":"缩小","Actual Size":"实际大小","Show Capy":"显示 Capy","Quit Capy":"退出 Capy","All Threads":"所有线程","New Thread":"新建线程","Computer Permissions":"电脑权限","Stop agent input":"停止代理输入","Copy Link":"复制链接","Open Link in Browser":"在浏览器中打开链接","File link":"文件链接","Toggle right pane":"切换右侧窗格","Hold to talk":"按住说话","Toggle pane":"切换窗格","Voice input":"语音输入","The app stopped rendering. Reload to continue.":"应用已停止渲染。重新加载以继续。","in progress":"进行中","Ultra":"超大","Hyper":"超强","Waiting on checks":"等待检查","Recently merged":"最近合并","Recently closed":"最近关闭","Installing update":"正在安装更新","Import did not finish":"导入未完成","Confirm organization action":"确认组织操作","You are in superadmin mode and this isn't your organization":"你处于超级管理员模式，且这不是你的组织","Confirm it's you":"确认是你本人","Continue in browser":"在浏览器中继续","Copy the link and open it in your browser":"复制链接并在浏览器中打开","Sidebar layout":"侧边栏布局","Pages at top":"页面置顶","Open links in desktop app":"在桌面应用中打开链接","Open PR links in":"拉取请求链接打开方式","Switch to existing tab":"切换到现有标签页","Open preview links in":"预览链接打开方式","Open external links in":"外部链接打开方式","Open files in":"文件打开方式","Search engine":"搜索引擎","Start at login":"登录时启动","At login":"登录时","Show in menu bar":"在菜单栏中显示","Menu bar organization":"菜单栏组织","Menu bar item":"菜单栏项目","Enter behavior":"回车行为","Microphone":"麦克风","Dashboard background":"仪表盘背景","Code font size":"代码字体大小","Diff view":"差异视图","Markdown view":"Markdown 视图","Hidden in pull requests":"在拉取请求中隐藏","Profile picture":"头像","User ID":"用户 ID","Sign-in methods":"登录方式","Authenticator app":"身份验证器应用","Recovery codes":"恢复代码","Referral link":"推荐链接","System notifications":"系统通知","Completion sound":"完成提示音","Sound volume":"音量","Custom sound":"自定义提示音","Test notification":"测试通知","Subscribe when you write":"你写入时订阅","Slack direct messages":"Slack 私信","PR merged":"PR 已合并","Review finished":"审查完成","All marketing email":"所有营销邮件","Voice input shortcut":"语音输入快捷键","Use Option as Meta key":"将 Option 用作 Meta 键","Zero data retention models only":"仅零数据保留模型","Default models":"默认模型","Slack default model":"Slack 默认模型","Linear default model":"Linear 默认模型","Organization default model and effort":"组织默认模型与推理强度","Your connections":"你的连接","Organization connections":"组织连接","When a subscription or key runs out":"当订阅或密钥用完时","When included usage runs out":"当包含的用量用完时","Setup & snapshot":"设置与快照","Set up with Capy":"使用 Capy 设置","Explore the marketplace":"探索市场","Add your own":"添加你自己的","Plugins and MCP servers on for everyone":"对所有人启用的插件和 MCP 服务器","Plugins and MCP servers you connect yourself":"你自己连接的插件和 MCP 服务器","Plugins and MCP servers you added":"你添加的插件和 MCP 服务器","Cloud checkpoints":"云端检查点","Let Capy move threads between this device and the cloud":"允许 Capy 在此设备与云端之间移动线程","Computer use":"电脑操作","Keep awake while agents are running":"代理运行时保持唤醒","Clone new projects into":"克隆新项目到","Worktree folder":"工作树文件夹","Import history":"导入历史","Channel projects":"频道项目","Offer to save a default project":"提示保存默认项目","Mute new threads by default":"默认静音新线程","Post confirmations":"发布确认","Link to the Capy thread":"链接到 Capy 线程","Aside prefix":"旁注前缀","Pull request links":"拉取请求链接","Quiet automation posts":"静默自动化帖子","Loaded before the first message":"在第一条消息之前加载","Skills in Drive":"Drive 中的技能","Regenerate the title when":"重新生成标题的时机","Archive idle threads":"归档空闲线程","Concurrent subagents":"并发子代理","Nested subagent depth":"嵌套子代理深度","Git & pull requests":"Git 与拉取请求","Commit author":"提交作者","Commit email":"提交邮箱","Signed commits":"签名提交","Branch prefix":"分支前缀","Open pull requests as":"拉取请求创建身份","Open in Capy button":"在 Capy 中打开按钮","Review bot feedback":"审查机器人反馈","Bot list":"机器人列表","Conflict response":"冲突响应","CI results":"CI 结果","Merge-conflict max thread age":"合并冲突线程最长保留时间","Review repositories":"审查仓库","Repository settings":"仓库设置","Review agent config":"审查代理配置","Logo":"标志","Organization ID":"组织 ID","Issue prefix":"问题前缀","My default for new threads and Captains":"我新建线程和 Captain 时的默认值","New work starts as":"新工作以何种方式开始","Domains":"域名","Require two-step verification":"要求两步验证","Machine memory":"机器内存","Auto-reload":"自动充值","Payment method":"付款方式","Email receipts":"邮件收据","Credit sources":"额度来源","Agent":"代理","Agent settings":"代理设置","Review settings":"审查设置","Organization settings":"组织设置","Launches and what's new in Capy":"Capy 的新功能与发布","Stop getting product news?":"停止接收产品新闻？","Your week in Capy":"你在 Capy 的一周","Stop getting the weekly recap?":"停止接收每周回顾？","Getting started in your first weeks":"最初几周的上手指南","Stop getting onboarding tips?":"停止接收新手指引？","A note after time away":"离开一段时间后的提醒","Stop getting check-ins?":"停止接收回访提醒？","When a computer is added to your account":"当有电脑添加到你的账号时","Turn off new sign-in alerts?":"关闭新登录提醒？","You won't hear about a computer you didn't add":"你不会收到未添加的电脑的通知","When someone invites you to an organization":"当有人邀请你加入组织时","When partner credits are waiting to be claimed":"当合作伙伴额度待领取时","When someone joins your organization":"当有人加入你的组织时","Each time credits reload":"每次额度充值","When an auto-reload card is declined":"当自动充值银行卡被拒绝时","Turn off failed payment alerts?":"关闭付款失败提醒？","Credits can run out and threads stop without warning":"额度可能用完，线程会在没有警告的情况下停止","When partner or promo credits land":"当合作伙伴或促销额度到账时","Save":"保存","Done":"完成","Remove":"移除","Project":"项目","Continue":"继续","Undo":"撤销","Access":"访问权限","Connected":"已连接","Off":"关","Not now":"暂不","Cloud":"云端","Custom":"自定义","Key":"键","Value":"值","Switch account":"切换账号","Filter":"筛选","Rename":"重命名","Turn on":"开启","Add":"添加","Issues":"问题","Machine":"机器","Model":"模型","Default":"默认","Optional":"可选","No results":"无结果","Pin":"固定","Pull requests":"拉取请求","Available to":"可用对象","Reconnect needed":"需要重新连接","Archive":"归档","Needs you":"需要你处理","Shared":"已共享","Capy credits":"Capy 额度","Find member":"查找成员","Turn off":"关闭","Added":"已添加","Archived":"已归档","Folder":"文件夹","Recommended":"推荐","Unlink":"取消关联","Skip":"跳过","Code":"代码","Search repositories":"搜索仓库","Automations":"自动化","Delete thread":"删除线程","All":"全部","Subagents":"子代理","Projects":"项目","People":"成员","Sign in with GitHub":"使用 GitHub 登录","Connecting":"正在连接","Resets":"重置","In use":"使用中","Hand over":"移交","Loading":"加载中","Paused":"已暂停","Ready":"就绪","Pending":"待处理","Merged":"已合并","Tags":"标签","Captains":"Captain","Got it":"知道了","Subscriptions":"订阅","Switch to a free model":"切换到免费模型","Private":"私有","Replace":"替换","Retry loading":"重试加载","Grant access":"授予访问权限","Search projects":"搜索项目","Approved":"已批准","Find project":"查找项目","Fable left":"Fable 剩余","Annual":"年付","Machine minutes":"机器分钟","Current":"当前","Payment secured via Stripe":"付款由 Stripe 保障安全","Origin":"来源","Back to Capy":"返回 Capy","Workspace":"工作区","Apply":"应用","Unsubscribed":"已取消订阅","New Captain":"新建 Captain","View":"查看","No folders yet":"还没有文件夹","Open System Settings":"打开系统设置","Everyone":"所有人","Loading file":"正在加载文件","Review credits":"审查额度","Keep":"保留","New folder":"新建文件夹","Selected":"已选择","Add balance":"添加余额","Pull request":"拉取请求","Inbox":"收件箱","Automation":"自动化","Reasoning":"推理","Subscribe":"订阅","Settled":"已结算","Closed":"已关闭","Loading threads":"正在加载线程","Filters":"筛选器","Loading diff":"正在加载差异","No models found":"未找到模型","Open Models":"打开模型","Save 20%":"节省 20%","Ask an organization admin to add credits or pick a plan":"请组织管理员添加额度或选择计划","Get the desktop app":"获取桌面应用","View invoice":"查看发票","Switch to the new plan":"切换到新计划","Choose to switch at renewal or now":"选择在续订时切换或立即切换","Cancel plan":"取消计划","Purchase status unknown, retry this plan or check invoices":"购买状态未知，请重试此计划或查看发票","Complete your subscription":"完成订阅","No project":"无项目","Clone":"克隆","No folders":"无文件夹","Blocked by infrastructure policy":"被基础设施策略阻止","No repositories found":"未找到仓库","Emojis":"表情符号","Options":"选项","No tags match":"没有匹配的标签","Create":"创建","No folders match":"没有匹配的文件夹","More actions":"更多操作","No people match":"没有匹配的成员","No tags yet":"还没有标签","High":"高","Switch now":"立即切换","Machine size":"机器规格","Unsubscribe":"取消订阅","Background":"后台","Search tags":"搜索标签","Update card":"更新银行卡","New project":"新建项目","No projects found":"未找到项目","Crew":"团队","Could not load devices":"无法加载设备","Uploading":"正在上传","Can't open this thread":"无法打开此线程","Rename thread":"重命名线程","Service user":"服务用户","Search models":"搜索模型","Low":"低","Choose a plan":"选择计划","Flag":"标记","Upload":"上传","Warning":"警告","Participants":"参与者","Search folders":"搜索文件夹","Archive thread":"归档线程","Deleted project":"已删除项目","Plugins":"插件","This thread":"此线程","Free version isn't available in your region":"你所在的地区无法使用免费版","Pick another model":"选择其他模型","Older models":"旧模型","Logged by Morph for safety, not ZDR":"由 Morph 记录以确保安全，非零数据保留","Off with Pro":"Pro 版关闭","Fast mode":"快速模式","Update favorite":"更新收藏","Remove from favorites":"从收藏中移除","Could not load models":"无法加载模型","Use this model":"使用此模型","Use":"使用","Choose what happens when included usage runs out":"选择包含的用量用完时的处理方式","Plans":"计划","Or pay as you go":"或按量付费","Download desktop app":"下载桌面应用","Per minute":"每分钟","Per review":"每次审查","How usage counts":"用量如何计算","About":"关于","a month less at your recent usage":"按你最近的用量，每月少花","You'd have saved last month":"你上个月本可节省","machine minutes":"机器分钟","Changed your mind?":"改变主意了？","Every month, on us":"每月由我们承担","See your plan":"查看你的计划","Nice":"不错","Payment failed":"付款失败","Open invoice":"打开发票","Open Stripe page":"打开 Stripe 页面","Use a different card":"使用其他银行卡","Your plan":"你的计划","Usage credits":"用量额度","Balance after":"充值后余额","Total due":"应付总额","Edit when Capy refills your balance":"编辑 Capy 为余额充值的时间","When balance goes below":"当余额低于","Reload to":"充值至","Cap monthly reloads":"限制每月自动充值次数","Limit automatic charges each month":"限制每月自动扣款金额","Monthly cap":"每月上限","Receipt email":"收据邮箱","Payment receipts and invoices go to this address":"付款收据和发票将发送到此地址","Cancel plan?":"取消计划？","Add single sign-on?":"添加单点登录？","Due today":"今日应付","Then":"之后","Needs":"需要","Your projects":"你的项目","Other projects":"其他项目","Line count by file category":"按文件类别统计行数","Git details":"Git 详情","Use anyway":"仍然使用","Could not list this folder":"无法列出此文件夹","Clone to":"克隆到","Use this folder":"使用此文件夹","Initialize git":"初始化 Git","Capy will start in an empty folder on the device":"Capy 将在此设备上的空文件夹中启动","New worktree":"新建工作树","Current checkout":"当前检出","Add environment variables":"添加环境变量","For this thread only":"仅用于此线程","or paste a .env anywhere":"或在任意位置粘贴 .env","Variable name":"变量名","Store for this thread":"仅存储在此线程","Paste as is":"原样粘贴","Local":"本地","No emoji match":"没有匹配的表情符号","Rotate left":"向左旋转","Rotate right":"向右旋转","Making this private makes you its owner":"设为私有后你将拥有它","Adding":"正在添加","You stay on it":"你仍保留在其中","It leaves your sidebar and stops notifying you":"它会从侧边栏移除并停止通知你","View people":"查看成员","No branches found":"未找到分支","Hex":"十六进制","Any image, cropped to fill the tile":"任意图片，裁剪以填满图块","Only this Captain wears it":"仅此 Captain 使用","Remove from library":"从库中移除","Transparent PNG or WebP, up to 5 MB":"透明 PNG 或 WebP，最大 5 MB","Every Captain in the organization can wear it":"组织中的每个 Captain 都可以使用","Everyone on this thread stays a member":"此线程中的所有人仍是成员","A Captain invites at most 200 people":"一个 Captain 最多邀请 200 人","Stays out of the crew":"不加入团队","Close filter":"关闭筛选","No open threads":"没有打开的线程","No matching threads":"没有匹配的线程","Runs a crew of threads for you":"为你运行一组线程","Ask Capy to build or fix something":"让 Capy 构建或修复某些东西","No messages yet":"还没有消息","Create tag":"创建标签","No Captains yet":"还没有 Captain","Reload page":"重新加载页面","Capy lists your repositories and opens pull requests as you":"Capy 会列出你的仓库并以你的身份打开拉取请求","Could not load the repositories you can access":"无法加载你有权访问的仓库","Want a second pair of eyes on these?":"想让别人帮忙看看这些吗？","Needs GitHub App access":"需要 GitHub App 访问权限","When the URL stops accepting the upload.":"当 URL 停止接受上传时。","Flex":"弹性","Collapsible":"可折叠","Scheduled":"已计划","Stopped":"已停止","Alert":"提醒","Question":"问题","Loading preview":"正在加载预览","Cloning":"正在克隆","Enter a value":"输入值","Google API key":"Google API 密钥","Slack token":"Slack 令牌","xAI API key":"xAI API 密钥","JSON Web Token":"JSON Web 令牌","Make owner":"设为所有者","Access updated":"访问权限已更新","Add people":"添加成员","Web":"网页","Find channel":"查找频道","Created by":"创建者","PR status":"PR 状态","Rename folder":"重命名文件夹","Folder name":"文件夹名称","Settle":"结算","Un-settle":"取消结算","Reference another thread":"引用另一个线程","Skills available to the agent":"代理可用的技能","Encrypted and never shown in the conversation":"已加密，绝不会显示在对话中","Key rejected":"密钥被拒绝","Out of usage":"用量已用完","The file name shown on the attachment.":"附件上显示的文件名。","Usage limit":"用量限制","Claude plan":"Claude 计划","Your organization is out of credits":"你的组织额度已用完","Cloud machines need credits or a plan":"云机器需要额度或计划","Added when you finish setup":"完成设置时添加","Both start when you finish setup":"完成设置时两者都会启动","No automatic reviews":"不自动审查","Once":"一次","First review only, when a pull request opens":"仅在拉取请求打开时进行首次审查","Every push":"每次推送","Each opening and every later push":"每次打开及之后的每次推送","Lowest cost, flags only high-confidence issues":"成本最低，仅标记高置信度问题","Balanced cost and intelligence":"成本与智能均衡","Highest intelligence, most thorough coverage":"智能最高，覆盖最全面","Capy auto routes review for you":"Capy 会自动为你安排审查","machine minutes a month":"每月机器分钟","review credits a month":"每月审查额度","of model usage a month":"每月模型用量","The new Max":"新的 Max","Machine minutes that would have been included":"原本包含的机器分钟","Reviews that would have been included":"原本包含的审查","Fewer monthly model credits":"更少的每月模型额度",", at today's rates":"按当前费率","Switch at renewal":"续订时切换","When to switch":"切换时机","Swarms and goals for Captains, and a redesigned Capy":"面向 Captain 的集群与目标，以及重新设计的 Capy","Captains v2 and a smoother, faster Capy":"Captain v2 以及更流畅、更快的 Capy","Token efficiency and one Needs you card":"令牌效率与统一的“需要你处理”卡片","Issues board, Drive editing, and a faster Capy":"问题看板、Drive 编辑以及更快的 Capy","Thread previews by project, and two-step sign-in on desktop":"按项目预览线程，以及桌面端两步登录","Captains and threads in one sidebar":"Captain 与线程合并在一个侧边栏","A Captains-first sidebar and a model picker with favorites":"以 Captain 为先的侧边栏，以及带收藏的模型选择器","Dock CLI on macOS, Linux, and Windows":"macOS、Linux 和 Windows 上的 Dock CLI","The Dock CLI now installs on macOS, Linux, and Windows":"Dock CLI 现可在 macOS、Linux 和 Windows 上安装","Captains and Issues are GA":"Captain 和问题功能正式发布","Explore, Themes, and Drive files":"探索、主题和 Drive 文件","Claude plan usage and OIDC cloud access":"Claude 计划用量与 OIDC 云访问","Spreadsheets, 3D files, and projects from any machine":"电子表格、3D 文件以及来自任意机器的项目","Private threads and projects":"私有线程与项目","Plugins and guided review":"插件与引导式审查","Subagents and the full GPT-6 context on Codex":"子代理以及 Codex 上的完整 GPT-6 上下文","Push notifications, free models on This Mac, and fixes":"推送通知、此 Mac 上的免费模型以及修复","Fixes and shortcuts":"修复与快捷键","Model connections and pull request reviews":"模型连接与拉取请求审查","Desktop notifications":"桌面通知","Linux fixes":"Linux 修复","Linux window, sign-in, and update fixes":"Linux 窗口、登录和更新修复","Sign-in without a keyring, and a relaunch after an update":"无需密钥环的登录，以及更新后重新启动","Capy for Desktop":"Capy 桌面版","Threads on cloud machines":"云机器上的线程","Capy Desktop":"Capy 桌面版","Past this, reviews are paid from your credits":"超出部分，审查将从你的额度中扣除","of model usage":"模型用量","Past this, model usage is pay as you go":"超出部分，模型用量按量付费","concurrent RAM":"并发内存","Machines up to":"机器规格最高","drive storage":"Drive 存储","Ask an organization admin to choose a plan or add balance":"请组织管理员选择计划或添加余额","Ask an organization admin to add balance":"请组织管理员添加余额","Reload threshold in dollars":"充值阈值（美元）","Reload target in dollars":"充值目标（美元）","Monthly reload cap in dollars":"每月充值上限（美元）","What made you cancel":"取消的原因","Tests":"测试","Database":"数据库","Generated":"已生成","Dashed circle":"虚线圆","Empty circle":"空心圆","Half circle":"半圆","Ring with progress":"带进度的圆环","Check circle":"对勾圆","X circle":"叉号圆","Clock":"时钟","Hourglass":"沙漏","Snoozed":"已延后","Blocked":"已阻止","Waiting on customer":"等待客户","Needs answer":"需要回答","Waiting on external":"等待外部","Dormant":"休眠","Eye":"眼睛","Test tube":"试管","Magnifying glass":"放大镜","Shield check":"盾牌对勾","Clipboard":"剪贴板","Rocket":"火箭","Box":"盒子","Package":"包裹","Shipping":"运输","Truck":"卡车","Parachute":"降落伞","Bug":"漏洞","Fire":"火焰","Siren":"警报","Idea":"想法","Circle check":"圆形对勾","Checkmark":"对勾","Inbox done":"收件箱完成","Trophy":"奖杯","Minus circle":"减号圆","Won't do":"不做","Duplicate":"复制","Gray":"灰色","Blue":"蓝色","Purple":"紫色","Pink":"粉色","Red":"红色","Orange":"橙色","Yellow":"黄色","Lime":"青柠色","Green":"绿色","Linking":"正在关联","Locate":"定位","Scanning worktrees":"正在扫描工作树","Other devices":"其他设备","Existing worktree":"现有工作树","Opening folder":"正在打开文件夹","The quotes around this value are part of it":"此值两侧的引号也是值的一部分","Paste value":"粘贴值","When should Capy use this":"Capy 应在何时使用此值","embedded URL credentials":"嵌入的 URL 凭据","Database URL":"数据库 URL","API secret token":"API 密钥令牌","OpenRouter API key":"OpenRouter API 密钥","Anthropic API key":"Anthropic API 密钥","OpenAI API key":"OpenAI API 密钥","GitHub access token":"GitHub 访问令牌","GitHub token":"GitHub 令牌","GitHub personal access token":"GitHub 个人访问令牌","AWS access key":"AWS 访问密钥","AWS access key ID":"AWS 访问密钥 ID","Google OAuth token":"Google OAuth 令牌","Stripe restricted or webhook key":"Stripe 受限密钥或 Webhook 密钥","Stripe live key":"Stripe 正式密钥","Stripe webhook secret":"Stripe Webhook 密钥","Slack app token":"Slack 应用令牌","Linear API key":"Linear API 密钥","PlanetScale token":"PlanetScale 令牌","Resend API key":"Resend API 密钥","Modal token ID":"Modal 令牌 ID","Modal token secret":"Modal 令牌密钥","Groq API key":"Groq API 密钥","GitLab access token":"GitLab 访问令牌","private key block":"私钥块","Private key":"私钥","Authorization credential header":"Authorization 凭据头","hardcoded secret assignment":"硬编码密钥赋值","Environment variable":"环境变量","No reasoning levels":"无推理级别","Fast":"快速","Ultrafast":"极速","Plan mode":"计划模式","Worktree base":"工作树基础分支","Prompt variant":"提示词变体","404 Page not found":"404 页面未找到","Frequently used":"常用","Free":"免费","Original":"原始","Window":"窗口","Change undone":"更改已撤销","Loading branches":"正在加载分支","Search branches":"搜索分支","Remove for everyone?":"为所有人移除？","Adjust Captain picture":"调整 Captain 图片","Follows project or organization default":"跟随项目或组织默认值","Use default":"使用默认值","Turn them on to hear back when a thread needs you or fails":"开启后，当线程需要你或失败时会通知你","Push reaches your phone only from the installed app":"推送仅从已安装的应用发送到你的手机","Show me":"带我看看","Thread list":"线程列表","Any":"任意","Not settled":"未结算","No PR":"无 PR","Filter threads":"筛选线程","Slack channel":"Slack 频道","Density":"密度","Sort by":"排序方式","Group by":"分组方式","Hidden folders":"隐藏的文件夹","Add to Captain":"添加到 Captain","Delete folder":"删除文件夹","Tag name":"标签名称","Search people":"搜索成员","No machine sizes":"无机器规格","Offline, signed out":"离线，已退出登录","Organization access lost":"组织访问权限丢失","Paired to another account":"已配对到其他账号","Tag someone in the org":"在组织中提及某人","Hand work to a Captain and its crew":"将工作交给 Captain 及其团队","Paired computers Capy can use":"Capy 可使用的已配对电脑","Agents this thread spawns":"此线程生成的代理","Plugins available to the agent":"代理可用的插件","Slack channels":"Slack 频道","Channels Capy can read and post in":"Capy 可读取和发帖的频道","Open and recent pull requests":"打开和最近的拉取请求","Reach this thread's machines when it starts":"线程启动时可访问其机器","Saved to the project for every thread when this one starts":"此线程启动时保存到项目供所有线程使用","Loading example":"正在加载示例","Add people or service users":"添加成员或服务用户","Status":"状态","Try again":"重试","Verify":"验证","Connect":"连接","Disconnect":"断开连接","Sign in":"登录","Role":"角色","Description":"描述","Next":"下一个","Source":"来源","Repository":"仓库","Reconnect":"重新连接","Active":"活跃","Change":"更改","Edit":"编辑","Share":"分享","Open":"打开","Use another method":"使用其他方式","Discard":"放弃","Member":"成员","Audience":"受众","Reply":"回复","Reload":"重新加载","Org":"组织","Unavailable":"不可用","Not connected":"未连接","Thread":"线程","Disabled":"已禁用","Refresh":"刷新","Previous":"上一个","Dismiss":"忽略","Display":"显示","Revoke":"撤销","See plans":"查看计划","Command":"命令","Link":"链接","Details":"详情","All files":"所有文件","Restore":"恢复","Manage":"管理","Connection":"连接","Sign up":"注册","No matches":"无匹配项","Close panel":"关闭面板","You":"你","Device":"设备","Use a different model":"使用其他模型","Created":"已创建","Start building":"开始构建","Check now":"立即检查","Today":"今天","Desktop":"桌面端","Chat":"聊天","Starting":"正在启动","Owner":"所有者","Output":"输出","Open in new tab":"在新标签页中打开","Download":"下载","Single sign-on":"单点登录","Copy to Drive":"复制到 Drive","New issue":"新建问题","Verified":"已验证","Send":"发送","Deny":"拒绝","No agent time in selected period":"所选时间段内没有代理时间","Open Capy":"打开 Capy","Move to cloud":"移到云端","Accept":"接受","Version":"版本","Tokens":"令牌","Comment":"评论","Preview":"预览","Copy":"复制","Label":"标签","Clear":"清除","Project deleted":"项目已删除","Disable":"禁用","Disconnecting":"正在断开连接","Read-only":"只读","Add plugin":"添加插件","Expires after 15 minutes, refreshed by Capy":"15 分钟后过期，由 Capy 自动刷新","Diff":"差异","Used up":"已用完","Expired":"已过期","Total":"总计","Platform":"平台","Me":"我","API key":"API 密钥","Branch":"分支","Move to":"移动到","Machines":"机器","Agent hours":"代理小时","Opening preview":"正在打开预览","Scope":"范围","Grouping":"分组","More":"更多","Tools":"工具","Theme":"主题","Capy Review":"Capy 审查","Organization default":"组织默认","Open plugin":"打开插件","Coming soon":"即将推出","On":"开","New automation":"新建自动化","Sign in with single sign-on":"使用单点登录","Trust Capy":"信任 Capy","Terminal":"终端","Inactive":"未激活","Invited":"已邀请","Error":"错误","Running low":"即将用完","Prune dead stacking tokens":"清理失效的堆叠令牌","Labels":"标签","Budget":"预算","Limits":"限制","Title":"标题","Changes":"更改","Always allow":"始终允许","Running":"运行中","Reconnect required":"需要重新连接","Updated":"已更新","Allow":"允许","MCP server":"MCP 服务器","Device access":"设备访问","New":"新建","Reset to default":"重置为默认值","Captain only":"仅 Captain","Image":"图片","Close pull request":"关闭拉取请求","Open pull request":"打开拉取请求","Check again":"再次检查","Advanced":"高级","Remove condition":"移除条件","Matching":"匹配","Assignee":"负责人","Searching":"正在搜索","Ordering":"排序","Invite":"邀请","Load anyway":"仍然加载","No matching repositories":"没有匹配的仓库","Domain":"域名","Changed":"已更改","Expires":"过期时间","Subject":"主题","No usage this period":"此时间段内无用量","Only you":"仅你","No results found":"未找到结果","Reconnecting":"正在重新连接","Unpin":"取消固定","Amount":"金额","Start a thread":"开始线程","Admin":"管理员","Setup guide":"设置指南","Link account":"关联账号","Not reached":"未达到","Automate":"自动化","Steer":"引导","Interrupt":"中断","Queue":"排队","Back to sign in":"返回登录","Overview":"概览","Folders":"文件夹","PRs merged":"已合并 PR","In review":"审查中","Monday":"星期一","Icons":"图标","Failure":"失败","Your account":"你的账号","Checks":"检查","Offline":"离线","Estimate":"预估","Take over":"接管","Zoom out":"缩小","Zoom in":"放大","Waking machine":"正在唤醒机器","Compact at":"压缩阈值","Account":"账号","Input":"输入","Squash and merge":"压缩并合并","Headers":"请求头","Reason":"原因","Trigger":"触发器","Filtered":"已筛选","No assignee":"无负责人","Loading drives":"正在加载 Drive","File":"文件","Personal":"个人","Never":"从不","System":"系统","Type":"类型","Via":"通过","Removed":"已移除","State":"状态","Create organization":"创建组织","Choose a project":"选择项目","No builds yet":"还没有构建","No repositories":"无仓库","Snapshot":"快照","Client ID":"客户端 ID","Enable":"启用","Port":"端口","Empty":"空","Credential":"凭据","Test sign-in":"测试登录","Outline":"大纲","Entry":"条目","Cached":"已缓存","Unreachable":"无法访问","Thread options":"线程选项","Replay":"重放","Joined":"已加入","Change profile picture":"更改头像","Adjust profile picture":"调整头像","Search threads":"搜索线程","Add a description":"添加描述","Edit comment":"编辑评论","Markdown":"Markdown","Usage balance":"用量余额","Feedback loops":"反馈循环","Open in Capy":"在 Capy 中打开","Private to Capy":"仅 Capy 可见","Preview unavailable":"预览不可用","Signing you in to the preview":"正在为你登录预览","Checking your session":"正在检查会话","Run Setup again":"重新运行设置","Wake machine":"唤醒机器","This goal is no longer tracked":"此目标不再跟踪","Cancelling":"正在取消","Results":"结果","That drive doesn't exist or you don't have access to it":"该 Drive 不存在或你无权访问","Withdraw":"撤回","Send now":"立即发送","Unarchive":"取消归档","Taking over moves this thread and its billing to you":"接管会将此线程及其计费转移给你","Required":"必填","OAuth client secret":"OAuth 客户端密钥","Open in Diff":"在差异中打开","Open terminal":"打开终端","Answered":"已回答","Icon":"图标","Comments":"评论","Context":"上下文","Crew usage unavailable":"团队用量不可用","Reviewing the latest changes":"正在审查最新更改","No checks yet":"还没有检查","Blocked on GitHub":"被 GitHub 阻止","Select method":"选择方式","Chat with Capy":"与 Capy 聊天","Loading issues":"正在加载问题","Edit message":"编辑消息","Interrupted":"已中断","Test connection":"测试连接","Loading connections":"正在加载连接","AI triage":"AI 分诊","Clear the legacy filter before changing AI triage":"更改 AI 分诊前请先清除旧筛选器","Event":"事件","Started":"已开始","Show more":"显示更多","Create automation":"创建自动化","Priority":"优先级","Text":"文本","Some thread titles not searched":"部分线程标题未搜索","No matching files":"没有匹配的文件","Purge name":"清除名称","Commands":"命令","view on GitHub":"在 GitHub 上查看","Use another email":"使用其他邮箱","Send a new code":"发送新验证码","Workspace name":"工作区名称","Home":"首页","Connect GitHub":"连接 GitHub","Live":"实时","Access changed":"访问权限已更改","Rule":"规则","Applies to":"适用于","All repositories":"所有仓库","Loading repositories":"正在加载仓库","Needs every member's GitHub account":"需要每个成员的 GitHub 账号","No pull requests merged in selected period":"所选时间段内没有合并的拉取请求","Set up":"设置","Not working":"不工作","Verification":"验证","Outdated":"已过时","Resolved":"已解决","Dismiss review":"忽略审查","Capy changed this file since you started editing":"自你开始编辑以来 Capy 已更改此文件","Open last version":"打开上一个版本","Linear issue":"Linear 问题","Linear read access expired":"Linear 读取权限已过期","Connect Linear":"连接 Linear","Plugin":"插件","Use a code":"使用验证码","Start again":"重新开始","Removal not confirmed":"移除未确认","Confirm a browser":"确认浏览器","Slack shortcuts":"Slack 快捷方式","Clear filters":"清除筛选器","Only organization admins and owners can view the audit log":"只有组织管理员和所有者可以查看审计日志","When":"时间","Actor":"操作者","Not visible to you":"对你不可见","By cost":"按成本","Usage analytics is temporarily unavailable":"用量分析暂时不可用","Item":"项目","Stop":"停止","New pull request":"新建拉取请求","Organization name":"组织名称","Refuse new threads":"拒绝新线程","Seen":"已读","Pool":"池","Send feedback":"发送反馈","Baked":"已烘焙","Let Capy write the setup":"让 Capy 编写设置","GitHub repository":"GitHub 仓库","Clear all":"全部清除","Enabled":"已启用","Add bot":"添加机器人","Finish setting up":"完成设置","Hidden":"隐藏","is":"是","are":"是"};
  var RULES = ([["^just now$","刚刚"],["^now$","现在"],["^in (\\d+)s$","$1 秒后"],["^in (\\d+)m$","$1 分钟后"],["^in (\\d+)h$","$1 小时后"],["^in (\\d+)d$","$1 天后"],["^in (\\d+)w$","$1 周后"],["^in (\\d+)y$","$1 年后"],["^(\\d+)s ago$","$1 秒前"],["^(\\d+)m ago$","$1 分钟前"],["^(\\d+)h ago$","$1 小时前"],["^(\\d+)d ago$","$1 天前"],["^(\\d+)w ago$","$1 周前"],["^(\\d+)y ago$","$1 年前"],["^in (\\d+) seconds?$","$1 秒后"],["^in (\\d+) minutes?$","$1 分钟后"],["^in (\\d+) hours?$","$1 小时后"],["^in (\\d+) days?$","$1 天后"],["^in (\\d+) weeks?$","$1 周后"],["^in (\\d+) months?$","$1 个月后"],["^in (\\d+) years?$","$1 年后"],["^(\\d+) seconds? ago$","$1 秒前"],["^(\\d+) minutes? ago$","$1 分钟前"],["^(\\d+) hours? ago$","$1 小时前"],["^(\\d+) days? ago$","$1 天前"],["^(\\d+) weeks? ago$","$1 周前"],["^(\\d+) months? ago$","$1 个月前"],["^(\\d+) years? ago$","$1 年前"],["^(\\d+) seconds?$","$1 秒"],["^(\\d+) minutes?$","$1 分钟"],["^(\\d+) hours?$","$1 小时"],["^(\\d+) days?$","$1 天"],["^(\\d+) weeks?$","$1 周"],["^(\\d+) months?$","$1 个月"],["^(\\d+) years?$","$1 年"],["^(\\d+) seconds? left$","剩余 $1 秒"],["^(\\d+) minutes? left$","剩余 $1 分钟"],["^(\\d+) hours? left$","剩余 $1 小时"],["^(\\d+) days? left$","剩余 $1 天"],["^(\\d+) seconds? remaining$","剩余 $1 秒"],["^(\\d+) minutes? remaining$","剩余 $1 分钟"],["^(\\d+) hours? remaining$","剩余 $1 小时"],["^(\\d+) days? remaining$","剩余 $1 天"],["^(\\d+) min$","$1 分钟"],["^(\\d+) ms$","$1 毫秒"],["^Retry in (\\d+)s$","$1 秒后重试"],["^Show (\\d+) more$","再显示 $1 项"],["^(\\d+) more$","还有 $1 项"],["^(\\d+) of (\\d+)$","$1 / $2"],["^Tab (\\d)$","标签页 $1"],["^Version (\\S+)$","版本 $1"],["^(\\d+) people$","$1 人"],["^(\\d+) (?:workspaces?) running$","$1 个工作区运行中"],["^Keeping awake · (\\d+) (?:workspaces?) running$","保持唤醒 · $1 个工作区运行中"],["^(\\d+) (?:threads?)$","$1 个线程"],["^(\\d+) (?:files?)$","$1 个文件"],["^(\\d+) (?:members?)$","$1 名成员"],["^(\\d+) (?:workspaces?)$","$1 个工作区"],["^(\\d+) (?:repos?|repositories)$","$1 个仓库"],["^(\\d+) (?:projects?)$","$1 个项目"],["^(\\d+) (?:issues?)$","$1 个问题"],["^(\\d+) (?:pull requests?)$","$1 个拉取请求"],["^(\\d+) (?:commits?)$","$1 个提交"],["^(\\d+) (?:branches?)$","$1 个分支"],["^(\\d+) (?:lines?)$","$1 行"],["^(\\d+) (?:credits?)$","$1 积分"],["^(\\d+) (?:tokens?)$","$1 个令牌"],["^(\\d+) (?:characters?)$","$1 个字符"],["^(\\d+) (?:results?)$","$1 个结果"],["^(\\d+) (?:actions?)$","$1 个操作"],["^(\\d+) (?:items?)$","$1 项"],["^(\\d+) (?:matches?)$","$1 个匹配"],["^(\\d+) (?:notifications?)$","$1 条通知"],["^(\\d+) (?:updates?)$","$1 个更新"],["^(\\d+) (?:changes?)$","$1 项更改"],["^(\\d+) (?:comments?)$","$1 条评论"],["^(\\d+) (?:replies?)$","$1 条回复"],["^(\\d+) (?:reviews?)$","$1 条评审"],["^(\\d+) (?:checks?)$","$1 项检查"],["^(\\d+) (?:tasks?)$","$1 个任务"],["^(\\d+) (?:steps?)$","$1 个步骤"],["^(\\d+) (?:subagents?)$","$1 个子代理"],["^(\\d+) (?:captains?)$","$1 个 Captain"],["^(\\d+) (?:automations?)$","$1 个自动化"],["^(\\d+) (?:devices?)$","$1 台设备"],["^(\\d+) (?:machines?)$","$1 台机器"],["^(\\d+) (?:computers?)$","$1 台电脑"],["^(\\d+) (?:servers?)$","$1 台服务器"],["^(\\d+) (?:plugins?)$","$1 个插件"],["^(\\d+) (?:skills?)$","$1 个技能"],["^(\\d+) (?:tools?)$","$1 个工具"],["^(\\d+) (?:models?)$","$1 个模型"],["^(\\d+) (?:connections?)$","$1 个连接"],["^(\\d+) (?:accounts?)$","$1 个账号"],["^(\\d+) (?:organizations?|orgs?)$","$1 个组织"],["^(\\d+) (?:folders?)$","$1 个文件夹"],["^(\\d+) (?:tags?|labels?)$","$1 个标签"],["^(\\d+) (?:attachments?)$","$1 个附件"],["^(\\d+) (?:images?)$","$1 张图片"],["^(\\d+) (?:messages?)$","$1 条消息"],["^(\\d+) selected$","已选择 $1 项"],["^(\\d+) (?:threads?|items?|files?) selected$","已选择 $1 项"],["^(\\d+) (?:unread)$","$1 条未读"],["^(\\d+) new$","$1 条新内容"],["^Remove (\\d+) selected$","移除已选的 $1 项"],["^Remove (\\d+)$","移除 $1"],["^Delete (\\d+) selected$","删除已选的 $1 项"],["^Delete (\\d+)$","删除 $1"],["^Add (\\d+)$","添加 $1"],["^Select (\\d+)$","选择 $1"],["^Open (\\d+)$","打开 $1"],["^Download (\\d+)$","下载 $1"],["^Uploading (\\d+)$","正在上传 $1"],["^Loading (\\d+)$","正在加载 $1"],["^Preview (\\d+)$","预览 $1"],["^Updated (\\d+)$","已更新 $1"],["^Installation (\\d+)$","安装 $1"],["^Port (\\d+)$","端口 $1"],["^Subagent (\\d+)$","子代理 $1"],["^Actions for (.+)$","$1 的操作"],["^Remove (.+)\\?$","移除 $1？"],["^Delete (.+)\\?$","删除 $1？"],["^Rename (.+)\\?$","重命名 $1？"],["^Archive (.+)\\?$","归档 $1？"],["^Unarchive (.+)\\?$","取消归档 $1？"],["^Pin (.+)\\?$","固定 $1？"],["^Unpin (.+)\\?$","取消固定 $1？"],["^Connect (.+)$","连接 $1"],["^Set up (.+)$","设置 $1"],["^Find (.+)$","查找 $1"],["^Waiting for (.+)$","正在等待 $1"],["^Enter the code sent to (.+)$","输入发送到 $1 的验证码"],["^Everyone at (.+)$","$1 的所有人"],["^Everyone in (.+)$","$1 中的所有人"],["^Organization access revoked: (.+)$","组织访问权限已撤销：$1"],["^(.+) refused the request$","$1 拒绝了请求"],["^(.+) connection failed$","$1 连接失败"],["^(.+) was rejected$","$1 被拒绝"],["^(.+) used up$","$1 已用完"],["^(.+) left$","剩余 $1"],["^(.+) added$","已添加 $1"],["^(.+) removed$","已移除 $1"],["^(.+) failed$","$1 失败"],["^(.+) connected$","$1 已连接"],["^(.+) selected$","已选择 $1"],["^(.+), and (.+)$","$1 和 $2"],["^(.+) of (.+) GB$","$1 / $2 GB"],["^(.+) of (.+) ready$","$1 / $2 已就绪"]]).map(function (r) {
    try {
      if (r.length === 2) return [new RegExp(r[0]), r[1]];
      return [new RegExp(r[0], r[1] || ""), r[2]];
    } catch (e) { return null; }
  }).filter(Boolean);
  var VERSION = "1.0.0";

  try { document.documentElement.setAttribute("lang", "zh-CN"); } catch (e) {}

  var SKIP_TAGS = {
    SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1,
    KBD: 1, SAMP: 1, SVG: 1, CANVAS: 1, IFRAME: 1, VIDEO: 1, AUDIO: 1, MATH: 1,
    TEMPLATE: 1, OPTION: 0
  };

  var SKIP_SEL = [
    "[contenteditable='']", "[contenteditable='true']", "[contenteditable='plaintext-only']",
    "[data-zhcn-skip]",
    "[data-chat-row-id]", "[data-bubble-body]", "[data-quote-source]",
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

  function blocked(el) {
    var start = el;
    var n = 0;
    while (el && el.nodeType === 1 && n++ < 60) {
      if (SKIP_TAGS[el.tagName]) return true;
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

  function lookup(t) {
    if (Object.prototype.hasOwnProperty.call(DICT, t)) return DICT[t];
    var low = t.toLowerCase();
    if (low !== t && Object.prototype.hasOwnProperty.call(DICT, low)) return DICT[low];
    for (var i = 0; i < RULES.length; i++) {
      var m = t.match(RULES[i][0]);
      if (m) return typeof RULES[i][1] === "function" ? RULES[i][1](m) : t.replace(RULES[i][0], RULES[i][1]);
    }
    return null;
  }

  /** 返回替换后的完整字符串；无命中返回 null */
  function translate(raw) {
    if (!raw) return null;
    if (!/[A-Za-z]/.test(raw)) return null;
    var lead = raw.match(/^\s*/)[0];
    var tail = raw.match(/\s*$/)[0];
    var core = raw.trim();
    if (!core) return null;
    if (/[\u4e00-\u9fff]/.test(core)) return null;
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
    if (!el || el.nodeType !== 1 || blocked(el)) return;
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
