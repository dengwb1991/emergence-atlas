// 日期为本站整理日期。按需修改 featured 中的文章 id，最多展示前三篇。
const site = {
  name: "涌现图谱", englishName: "Emergence Atlas",
  intro: "这里是我的 AI 阅读笔记。主要收集技术演讲、开源工具和工程实践，记录哪些观点有原始证据，哪些方法值得自己试一试。",
  featured: ["lauren-tan", "trust", "pstack"]
};

// 资源可以被多篇文章通过键名引用。
const sources = {
  wx1: ["一个人顶 20 人工程师团队？", "光复之路 · 微信文章", "https://mp.weixin.qq.com/s/a62TEnabKjcKzcecSAq5WQ"],
  wx2: ["Grok 一姐教你如何月提交 3000 个 PR", "量子位 · 微信文章", "https://mp.weixin.qq.com/s/DKdyv95tbi2WzzpomBCHQg"],
  wx3: ["Cursor 女工程师开源了自己的 AI 编程工作流", "数字芒果派 · 微信文章", "https://mp.weixin.qq.com/s/xupHqLKvYNYEOcbADzYf_A"],
  engineering: ["Coding is Dead, Long Live Engineering", "Lauren Tan · X", "https://x.com/poteto/status/2014823103239749881"],
  part1: ["The Complete Guide to pstack Pt. 1", "Lauren Tan · X", "https://x.com/poteto/status/2094457600259842065"],
  part2: ["The Complete Guide to pstack Pt. 2", "Lauren Tan · X", "https://x.com/poteto/status/2097732320606507506"],
  correctPost: ["Correct Skill", "Lauren Tan · X", "https://x.com/poteto/status/2106542593656111276"],
  talkPost: ["All Code Is Slop · 演讲分享", "Lauren Tan · X", "https://x.com/poteto/status/2121673563489140863"],
  launch: ["pstack 开源声明", "Lauren Tan · LinkedIn", "https://www.linkedin.com/posts/laurenelizabethtan_cursor-pstack-the-skills-behind-9000-activity-7465439429042737152-OznD"],
  ledger: ["Lauren Tan 资料索引", "poteto.fyi · 第三方资料站", "https://poteto.fyi/en/sources/"],
  market: ["pstack 插件页", "Cursor · 插件市场", "https://cursor.com/marketplace/cursor/pstack"],
  video: ["All Code Is Slop · 完整演讲", "AI Engineer · YouTube", "https://www.youtube.com/watch?v=O_zcc6Xl12g"],
  transcript: ["英文逐字稿 · Markdown", "AI Engineer · 大会实录", "https://ai.engineer/api/code/reading-download/transcripts/lauren-tan.md"],
  deck: ["下载演讲截图版 PPTX", "50 页 · 根据 BT Bytes 画面整理", "downloads/All-Code-Is-Slop.pptx"],
  offline: ["下载离线幻灯片与英文讲稿", "BT Bytes · ZIP 内含 HTML", "downloads/All-Code-Is-Slop-offline.zip"],
  t631: ["米其林厨房", "访谈定位 · 10:31", "https://www.youtube.com/watch?v=MN9dGgmLyso&t=631s"],
  t1975: ["规模化交付", "访谈定位 · 32:55", "https://www.youtube.com/watch?v=MN9dGgmLyso&t=1975s"],
  t2410: ["Grok Bot 与 Cursor", "访谈定位 · 40:10", "https://www.youtube.com/watch?v=MN9dGgmLyso&t=2410s"],
  t3568: ["从对话提取经验", "访谈定位 · 59:28", "https://www.youtube.com/watch?v=MN9dGgmLyso&t=3568s"],
  g2: ["Poteto Mode", "pstack 指南 · 第 2 章", "https://github.com/cursor/plugins/blob/main/pstack/docs/guide/02-poteto-mode.md"],
  g3: ["Understand", "pstack 指南 · 第 3 章", "https://github.com/cursor/plugins/blob/main/pstack/docs/guide/03-understand.md"],
  g4: ["Design", "pstack 指南 · 第 4 章", "https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md"],
  g5: ["Build And Clean", "pstack 指南 · 第 5 章", "https://github.com/cursor/plugins/blob/main/pstack/docs/guide/05-build-and-clean.md"],
  g7: ["Overnight", "pstack 指南 · 第 7 章", "https://github.com/cursor/plugins/blob/main/pstack/docs/guide/07-overnight.md"],
  g8: ["Principles", "pstack 指南 · 第 8 章", "https://github.com/cursor/plugins/blob/main/pstack/docs/guide/08-principles.md"],
  correct: ["/correct", "pstack · 把重复纠错写进代码库", "https://github.com/cursor/plugins/blob/21fd23b108e61ccfbc99f48a07a3168dbec8e052/pstack/skills/correct/SKILL.md"],
  behavior: ["Test Behavior, Not Implementation", "pstack · 检验测试是否有效", "https://github.com/cursor/plugins/blob/21fd23b108e61ccfbc99f48a07a3168dbec8e052/pstack/skills/principle-test-behavior-not-implementation/SKILL.md"],
  recall: ["/recall", "pstack · 从历史记录恢复工作上下文", "https://github.com/cursor/plugins/blob/21fd23b108e61ccfbc99f48a07a3168dbec8e052/pstack/skills/recall/SKILL.md"],
  talk: ["All Code Is Slop (Except Mine)", "AI Engineer · 大会原文与实录", "https://ai.engineer/code/2026/talks/lauren-tan"],
  slides: ["演讲幻灯片与逐页讲解", "BT Bytes · 第三方整理", "https://shared.btbytes.com/2026/all-code-is-slop-except-mine.html"],
  code: ["pstack", "Cursor · GitHub 官方仓库", "https://github.com/cursor/plugins/tree/main/pstack"],
  guide: ["pstack 使用指南", "Cursor · 使用文档", "https://github.com/cursor/plugins/tree/main/pstack/docs/guide"],
  interview: ["Matt Pocock × Lauren Tan", "YouTube · 完整访谈", "https://www.youtube.com/watch?v=MN9dGgmLyso"],
  release: ["How I shipped 2,500 PRs last month", "Lauren Tan · 原始分享", "https://x.com/poteto/status/2102050467505430555"],
  first: ["Add pstack plugin", "GitHub · 初始提交", "https://github.com/cursor/plugins/commit/24bd6eb895d63a6e76fabfea2cb344384d177d79"],
  how: ["How I Use Cursor", "Lauren Tan · 个人工作流", "https://x.com/poteto/status/2058975157503570132"],
  verify: ["Verify and Ship", "pstack · 验证与交付", "https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md"]
};

const posts = [
  {
    id:"lauren-tan", date:"2026-12-17", category:"AI 编程", art:"knot", color:"#e1eaff",
    title:"读懂 Lauren Tan，AI 编程如何规模化？",
    summary:"从三篇微信文章追到访谈、演讲和 pstack 源码。附十个时间节点、50 页幻灯片和本站实测。",
    toc:true, refs:[],
    sections:[
      ["三篇微信文章，三种一手材料", "一个人能抵二十名工程师吗？三篇中文报道把我带到同一个人面前。Lauren Tan 在 X 上叫 @poteto。沿着她的访谈、演讲和代码读下去，我更想知道一件事：当一个人交出去的任务多到自己看不过来，凭什么相信交回来的结果？", "如果只留十七分钟，我会先看大会演讲。如果明天就要改项目，我会直接打开 /correct。如果团队已有可靠的自动化验收，再去听 Matt Pocock 问她怎样同时推进多个项目。", "|微信文章|直接出处|能查清什么\n|[光复之路 · 50+ Bot 军团](wx1)|[Matt Pocock 完整访谈](interview)|如何分配工作，何时需要人做决定\n|[量子位 · 月交付 3,000 个 PR](wx2)|[大会演讲与实录](talk)|个人与团队的统计口径，以及工程约束\n|[数字芒果派 · pstack 工作流](wx3)|[插件源码](code)|每个 Skill 实际要求助手做什么", "第一篇提到的“一个人顶 20 人”和附带的提示词包，我没有在一手资料中找到等效人力测算或作者发布的同版配置。第三篇综合了项目文档和多篇帖子，仓库能用来核对实现，无法单独还原文章中的所有说法。"],
      ["演讲、PPT 和离线讲稿", "Lauren 在 2026 年 11 月 11 日的 AI Engineer CODE 主舞台讲了 All Code Is Slop (Except Mine)。[完整视频约 17 分 31 秒](video)。想看她怎样解释一个具体决定，可以在[逐页讲解](slides)里找到画面，再点时间戳回到原声。", "[下载 50 页 PPTX](deck)　·　[下载离线幻灯片和英文讲稿（ZIP）](offline)", "PPTX 包含开场和 49 张幻灯片，画面来自 BT Bytes 整理的演讲录像截图，文字不可单独编辑。离线包解压后用浏览器打开 HTML，可对照画面、整理稿和带时间戳的英文转录。暂未找到讲者发布的可编辑源文件，也未查到访谈或 pstack 项目另有独立课件。", "[大会官方英文逐字稿](transcript)　·　[Lauren 的演讲分享](talkPost)　·　[大会阅读版](talk)"],
      ["从一月到十一月的十个节点", "下面按 2026 年的公开记录排列。Git 采用提交者日期，X 和 LinkedIn 按 UTC 日期记录，YouTube 采用发布页日期，大会采用现场日期。它们与中文报道的发布时间各有区别。", "|日期|资料|回看时的问题\n|01.23|[Coding is Dead, Long Live Engineering](engineering)|当写代码的成本下降，工程师还要负责什么？\n|05.23|[pstack 首次提交](first)|最早进入公开仓库的文件有哪些？\n|05.25|[How I Use Cursor](how)|个人习惯如何组织成工作流？\n|05.27|[LinkedIn 开源声明](launch)|团队一周使用约一万次，统计的究竟是什么？\n|08.31|[pstack 指南上篇](part1)|任务从哪里进入？\n|09.09|[pstack 指南下篇](part2)|如何把工作流用到项目中？\n|09.21|[单月 2,500 个 PR 的分享](release)|十月访谈在追问哪次实践？\n|10.02|[Matt Pocock 访谈](interview)|哪些工作值得并行？\n|10.04|[Correct Skill](correctPost)|同一条审查意见出现两次后怎么办？\n|11.11|[All Code Is Slop (Except Mine)](talk)|怎样用工程约束支撑交付？", "开源声明里的约一万次，指工程团队一周内使用这些技能的次数。它与十月的团队 PR 数没有换算关系。要继续追访谈和原帖，可以从[第三方出处索引](ledger)找线索，再回到作者自己的记录。"],
      ["先看交付数字背后的条件", "九月和十一月的两次分享都用了“上个月”。把两个时间点拆开，数字就容易理解多了。", "|数据|统计对象|解读边界\n|2,500|九月分享中她个人的上月 PR|和十一月演讲覆盖不同月份\n|3,000|十一月演讲中她个人的上月 PR|个人是团队的一部分\n|11,000|同一场演讲中 Grok Bot 团队的上月 PR|不能再加上个人的 3,000\n|约 0.5%|团队报告的相对回滚率|没有计算通过后续补丁解决的所有缺陷\n|约六个月|她自述达到这一交付规模所花的准备时间|涵盖对开发环境和验证能力的投入", "同一次搜索改版，可以合成一个 PR，也可以按索引、界面和测试拆成三个。用户得到的功能没变。要判断自己的团队是否真的变快，我会选相近的需求，另外记录从确认需求到上线的时间、人工复核用时和上线后一周的返工次数。"],
      ["如何让代码值得信任", "Lauren 在演讲里举了一个 React 的例子。团队把 useEffect 的使用范围限制在部分框架代码里，给业务层提供更明确的接口，再用检查拦住绕过接口的写法。这个决定有具体的项目背景。直接把“禁用 useEffect”搬到另一个仓库，可能连合理用法也一起禁掉。", "pstack 的 /correct 把选择顺序写得更具体。同类错误出现两次，就值得归在一起看。先考虑能不能收掉容易走错的入口。仍有多种合法用法，就看类型能否排除非法组合。再往后，可以加一条能指出正确替代方案的静态检查，或用测试守住用户看得到的行为。需要人权衡取舍的部分，留在文档里。", "|常见问题|可执行的改法|验收证据\n|频繁误用 API|收窄入口，隐藏内部实现|旧调用无法通过构建\n|重复违反编码规范|写 Lint 规则，附正确用法|违规样例失败，合法样例通过\n|跳过 AGENTS.md 的要求|把可判定条件接入持续集成|缺少必要文件时检查会阻止合并\n|边界输入触发错误|用属性测试或模糊测试探索输入|保存可重放的最小失败样例\n|页面能打开却无法操作|用浏览器走完真实交互|点击后出现预期页面或状态\n|人工审查排队|把机械检查交给工具|人集中复核权限、数据和产品取舍", "表中最后一列是我给自己项目设计的验收方式。写规则也有成本。一次性的偏好可以留在讨论里；同类错误反复出现、有清楚的失败条件，再把它做成检查，收益更容易看出来。"],
      ["pstack 的七个阅读入口", "[官方源码](code)　·　[完整使用手册](guide)　·　[Cursor 插件市场](market)", "读插件仓库时，我会带着一个任务走一遍。假设要给博客加离线阅读，读者出门前存下文章，在地铁里切到飞行模式，重新打开后还能看到什么？下面右栏是我据此设计的练习。", "|指南章节|要解决的问题|离线阅读练习\n|[Poteto Mode](g2)|按目标选择工作流|分清调研、修复还是新功能\n|[Understand](g3)|理解陌生代码|找出正文、图片和链接来自哪里\n|[Design](g4)|让需求可验收|决定图片缺失时能否算保存成功\n|[Build and Clean](g5)|控制改动范围|先实现单篇保存，再清理重复路径\n|[Verify and Ship](verify)|验证实际结果|断网并重新打开，排除页面仍在内存的情况\n|[Overnight](g7)|安排长时任务|在隔离环境运行，写清停止条件和决策记录\n|[Principles](g8)|检查工程取舍|谁负责缓存状态？数据只有一个可信来源吗？", "其中最容易读反的是 Overnight。指南先要求你亲自做过或观察过同类工作，知道好结果长什么样。再给助手同样的日志、工具和验证条件。假如连“保存成功”都没定清楚，让任务跑一夜，早上仍然得逐篇检查。"],
      ["多 Agent 如何分工", "访谈里最值得反复听的，是从厨房比喻过渡到实际工作安排的那半小时。听的时候不妨把“该开多少个助手”换成“哪个助手在等谁的决定”。", "|跳转|访谈主题|值得记下的问题\n|[10:31](t631)|米其林厨房|谁决定一道菜能否端上桌？\n|[32:55](t1975)|规模化交付|哪些等待来自人，哪些来自工具？\n|[40:10](t2410)|Grok Bot 与 Cursor|反馈如何变成能交给助手的任务？\n|[59:28](t3568)|从历史对话提炼经验|哪些重复纠正可以写成 Skill 或 Lint？", "把这套思路套回离线阅读，我会让人先确定验收边界。协调助手把任务拆成三份，执行助手实现缓存，独立验证助手准备断网和存储空间不足的用例，后台助手整理历史反馈，找出最常见的失败场景。这是我的分工示例，不能据此还原 Lauren 当时实际运行的 Bot 数量。", "两个约束比并发数更重要。其一，同一个缓存模块只指定一个写入负责人，避免两份实现最后互相覆盖。其二，验证助手先看需求和失败样例，独立写出预期。让它直接照着实现猜需求，很容易连实现里的误解也一起接受。"],
      ["本站实测：手机导航为什么会自己收起", "搭这个博客时，手机导航出过一个小故障。点右上角的菜单图标，导航刚展开就收了回去。要是只检查页面上有没有“文章归档”这几个字，测试甚至可能通过。链接一直在页面里，读者却点不到它。", "下面是本站的例子。菜单按钮里有一张图标。点击图标时，按钮先展开导航，顺手把原来的三条横线换成关闭图标。接着，同一次点击传到了页面外层，外层负责在用户点到菜单以外时收起导航。", "麻烦在于，原来的图标已经被替换了。外层再从点击目标往上找按钮，找到的是一个已经脱离页面的节点。于是，明明点在按钮里面，却被当成点在外面。", "修复时，外层改用事件分发时确定的路径 event.composedPath()，检查路径里有没有菜单按钮。图标换了，点击发生时经过的按钮仍然在那条路径里。", "我在 390 像素宽的 Chromium 窗口里做了对照。先临时换回旧的判断，点击按钮中央的图标，导航不可见。然后恢复修复，点击同一个位置，导航保持展开，继续点击“文章归档”也能进入列表。", "这次验证只在本地运行。要把它留作长期的回归测试，我会写下三个动作。先点中图标，确认导航可见，再进入归档。至于内部用哪个函数判断，测试无需关心。将来如果把图标换成图片，点击位置仍然应该有效。", "这里有两个值得反复问的问题。把旧错误放回来，测试会失败吗？如果只换内部实现，读者的操作结果没变，测试还能通过吗？这正是 pstack 那份测试原则里最实用的部分。"],
      ["三份源码和一段可复用的提问", "我会优先收藏下面三份文件。链接固定到了阅读时的提交版本，方便日后和最新版比较。", "[一、/correct](correct)　当审查里又出现“上次已经说过”，读 Fix and prove 这一节。挑一条真实的旧错误，证明新加的检查能抓住它。", "[二、Test Behavior, Not Implementation](behavior)　先用读者能听懂的话写下预期。比如“点开菜单后，能进入文章归档”，给未来更换图标或重写菜单留出空间。", "[三、/recall](recall)　隔了一周重新接手任务时，把聊天里做过的决定和后来实际合入、撤回的改动放在一起核对。有人说过“准备修”，不代表线上已经修好。", "下面这段是我按上述方法整理的提问，可以交给 Codex 或其他编程助手。", "> 先从当前任务和相关提交里找出这类错误的具体例子。解释哪一步让它有机会发生，能否通过改接口消除这个入口。如果需要测试，请用用户能观察到的结果写验收条件。在隔离环境里，用同一条检查分别验证旧行为和修复后的行为。给我看两次的实际结果，标出没有验证的部分。", "如果要把这套做法带回团队，我会按这个顺序试。先找一条重复出现的审查意见，让自动检查能发现它。再把处理过程写成队友也能复用的 Skill。最后挑两项互不依赖的工作并行跑，比较人工复核时间和返工次数。第一步没有稳定的验收标准，第三步省下的时间，很容易又花在逐条复查上。"]
    ]
  },
  {
    id:"pstack", date:"2026-12-17", category:"开源工具", art:"blocks", color:"#ffdec1",
    title:"拆解 pstack：如何把工程经验写成 Skill",
    summary:"从 Cursor 的开源项目出发，看一个入口如何把不同的开发任务交给合适的工作流。",
    refs:["code","guide","first","how"],
    sections:[
      ["先看一个具体任务","假设要为一款应用加上离线阅读。写代码之前，有几件事得先问清楚。文章存在哪里？用户退出后要不要清除缓存？断网时，图片加载失败算不算功能不可用？","这些问题分属代码理解、产品决策和验收。把它们全塞进一段通用提示词，很难知道助手漏掉了哪一步。"],
      ["从入口读到交付","读 pstack 时，可以先看指南里的 poteto-mode，理解入口如何挑选工作流。然后沿着 Understand、Design、Build and Clean、Verify and Ship 这条线，分别找出每一步需要的输入和产出。","以离线阅读为例，理解阶段应该交出存储入口和已有的清理逻辑。设计阶段要写明缓存的生命周期。到了验证阶段，最有用的证据是一段断开网络、重启应用、重新打开文章的操作记录。"],
      ["只移植一条经验","试着翻出最近三次代码审查中的重复意见。如果每次都有人提醒退出账号后清理本地数据，就先写一条检查步骤。等它能稳定识别问题，再考虑做成自动化测试。","想区分最初的设计和后来加上的能力，可以对照下方首次提交和当前仓库。两者回答的是不同时间点的问题。"]
    ]
  },
  {
    id:"agents", date:"2026-12-16", category:"Agent", art:"waves", color:"#b4eddb",
    title:"多 Agent 协作，先从任务分工开始",
    summary:"重听 Matt Pocock 与 Lauren Tan 的对话，找出适合并行处理的任务和必须保留的人类判断。",
    refs:["interview","release"],
    sections:[
      ["厨房里谁来出菜","访谈约 10 分 31 秒处，Lauren 用厨房解释自己理想中的协作。这个比喻最有启发的地方在出菜前的最后一刻。每个人都可以准备食材，但总要有人判断一道菜能不能端上桌。"],
      ["把并行留给独立的问题","拿一个偶发的登录失败举例。一个助手整理失败日志，第二个助手从最近的变更里找线索，第三个助手尝试复现。它们可以并行，因为各自提交的证据独立，不必同时改动同一个文件。","等复现步骤确定后，再指定一个负责人修复。另一个助手按照原始步骤重试，并保留失败时的截图。这样更容易分辨修复有没有生效。"],
      ["把等待时间也记下来","访谈约 32 分 55 秒开始讨论工作规模，40 分 10 秒左右进入具体配置。重听时可以记录两件事，哪些任务需要人做决定，哪些任务只是在等环境。","如果耗时最长的是排队等测试机，多开几个编程助手很可能让队伍更长。先量出等待时间，才能决定应该增加并发，还是改善测试环境。"]
    ]
  },
  {
    id:"metrics", date:"2026-12-15", category:"阅读笔记", art:"orbit", color:"#dbd0ff",
    title:"一个月 3,000 个 PR，能说明什么？",
    summary:"把个人提交、团队交付和回滚率分开看，解读 AI 编程演讲里的数字。",
    refs:["talk","release","interview"],
    sections:[
      ["先对齐时间和统计对象","九月的公开分享提到上月交付 2,500 个 PR。到了十一月的大会演讲，Lauren 提到自己上月交付 3,000 个，团队约 11,000 个。两个“上月”指向不同时间，个人与团队的数字也不能相加。"],
      ["同样的功能能拆成多少次提交","想象一次按钮改版。有人把组件、样式和测试合在一个 PR 里，有人把它们拆成三份。用户看到的页面完全一样，统计表却会呈现三倍差距。","回滚率同样有边界。演讲提到团队相对回滚率约为 0.5%，线上问题也可能通过后续补丁解决。这个数本身无法告诉我们用户遇到了多少缺陷。"],
      ["试验时还该记录什么","在团队尝试新的工具时，可以选择一组相似任务，同时记录从需求确认到上线的时间、人工复核用时，以及上线后一周内的返工次数。保留任务规模和测试条件，复盘时更容易识别变化来自哪里。"]
    ]
  },
  {
    id:"trust", date:"2026-12-14", category:"AI 编程", art:"knot", color:"#e1eaff",
    title:"AI 编程的下一步，是让代码值得信任",
    summary:"从 Lauren Tan 的演讲出发，聊聊如何用架构和自动化测试，减少 AI 反复犯下的错误。",
    refs:["talk","slides","verify"],
    sections:[
      ["一个反复出现的错误","假设你给编程助手提过三次同样的意见，切换账号时，要记得清空上一个用户的草稿。第四次它又漏了。把提醒加粗或移到文档开头，也许能救下这一次提交。下一次换个入口，问题还可能再来。","Lauren Tan 在 AI Engineer CODE 大会上讨论了这种反复纠错的成本。她建议检查代码库和接口设计，看看能否让同一类错误更难发生。"],
      ["把一次提醒变成三道检查","第一步，把草稿的读取和写入集中到一个模块，要求调用者传入账号标识。这样，是否隔离用户数据就成了接口的一部分。","第二步，限制业务代码直接访问底层存储。可以用静态检查指出绕过模块的调用，并在报错信息里给出正确入口。","第三步，写一个从用户视角出发的回归测试。账号甲保存草稿，切换到账号乙，确认草稿不可见。再切回账号甲，确认草稿仍在。最后一步能发现一种看似通过测试的错误修复，即切换时把所有人的草稿都删掉。"],
      ["哪些判断仍然需要人","共享设备上是否应该保留草稿，是一个产品决定。不同场景下，用户对便利和隐私的期待可能相反。团队先明确承诺，测试才有办法判断实现是否符合预期。","上面是为解释演讲思路设计的示例。回到自己的项目，可以先挑一条在代码审查里出现过两次的意见，写出一个能稳定复现它的失败用例。"]
    ]
  },
  {
    id:"verify", date:"2026-12-13", category:"AI 编程", art:"focus", color:"#c5e5ff",
    title:"让编程助手交付一份可复查的测试记录",
    summary:"用一次搜索功能改造，练习把模糊的验收要求写成可重复的操作。",
    refs:["verify","guide"],
    sections:[
      ["从一句模糊的结论开始","“搜索功能测试通过”没有交代输入是什么，也没说搜到了哪些内容。换一个人接手时，往往只能从头再试。"],
      ["准备三篇小文章","第一篇的标题有 Agent，第二篇只在正文提到 agent，第三篇完全无关。输入大写的 AGENT，预期前两篇出现。再输入一个不存在的词，确认空状态出现。最后清空搜索框，确认三篇文章全部回来。"],
      ["保留可复查的结果","让助手列出每次输入、预期结果、实际结果和运行环境。没有执行的步骤明确标记为未验证。假如下次只剩一篇结果，团队就能迅速判断是大小写转换还是正文索引出了问题。"]
    ]
  },
  {
    id:"reading", date:"2026-12-12", category:"阅读笔记", art:"loop", color:"#ffdae4",
    title:"从一篇 AI 热文追到最初的英文分享",
    summary:"用演讲时间、代码提交和作者原帖，给收藏的文章补一条可以核查的来源记录。",
    refs:["first","how","interview","talk"],
    sections:[
      ["先问自己在找哪一种原文","一篇中文文章可能同时引用演讲、访谈和开源仓库。要还原讲者的原话，应该找视频和时间戳。要知道某项功能出现的时间，应该查提交记录。两种材料不能互相替代。"],
      ["沿着项目历史往回走","以 pstack 为例，先在 Cursor 的插件仓库定位 pstack 目录，再查看只涉及该目录的历史。找到 Add pstack plugin 之后，保留带完整提交编号的链接。它可以固定当时的文件内容。"],
      ["给未来的自己留一行备注","收藏时写下想核实的问题、支持这个结论的材料，以及材料无法证明的部分。比如首次提交可以说明仓库中的代码历史，却不能证明团队第一次在内部使用它的日期。"]
    ]
  }
];
