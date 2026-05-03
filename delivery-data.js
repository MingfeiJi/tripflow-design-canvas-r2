/* TripFlow Delivery · 数据模型
 * Single source of truth for: persona, 9-stage story, 38 intents, 3 loops.
 *
 * Each intent: { id, domain, name, priority, kind, who, agent, ui, stage }
 *   stage: which of the 9 时段 it appears in (1..9, or [a,b] for spanning)
 *   kind:  P0 (must-have core) / P1 (should) / P2 (nice) / EMB (emergent) /
 *          INF (background) / NEW (new since brief) / MRG (merged with another)
 *   who/agent/ui: the "用户做什么 / Agent 做什么 / 前端长什么样" triplet
 *
 * Output to window.* so other Babel scripts see it.
 */

const STAGES = [
  { idx: 1, label: "晨间巡检",   time: "08:00–09:00", desc: "起床 → 推送 → 决策" },
  { idx: 2, label: "选题立项",   time: "09:00–10:00", desc: "把抓到的爆款变成自己的选题" },
  { idx: 3, label: "脚本创作",   time: "10:00–11:30", desc: "AI 生成 → 璐璐改 → AI 评分" },
  { idx: 4, label: "素材召回",   time: "11:30–14:00", desc: "回老素材 + 列补采清单" },
  { idx: 5, label: "下午外拍",   time: "14:00–17:00", desc: "外出拍摄 / 实拍补采" },
  { idx: 6, label: "粗剪初版",   time: "17:00–19:00", desc: "AI 时间线 + 璐璐微调" },
  { idx: 7, label: "字封 BGM",   time: "19:00–20:30", desc: "三件套生成与抉择" },
  { idx: 8, label: "审核排期",   time: "20:30–21:30", desc: "评审清单 + 一键发布" },
  { idx: 9, label: "夜间复盘",   time: "21:30–次晨",   desc: "数据回流 + 复盘结论" },
];

const DOMAINS = [
  {
    id: "d1", code: "D1", name: "爆款抓取与归因",
    color: "var(--d1)", route: "d1",
    one: "把对手发什么、为什么火,自动变成一份带分镜归因的早报。",
    intents: 6,
  },
  {
    id: "d2", code: "D2", name: "选题洞察与立项",
    color: "var(--d2)", route: "d2",
    one: "从 7 天滑窗里挑出 5 条值得做的选题,直接立项进入流水线。",
    intents: 5,
  },
  {
    id: "d3", code: "D3", name: "脚本创作",
    color: "var(--d3)", route: "d3",
    one: "AI 起稿 → 璐璐分段改 → 5 维评分 → KP6 透明日志。",
    intents: 8,
  },
  {
    id: "d4", code: "D4", name: "素材库管理",
    color: "var(--d4)", route: "d4",
    one: "脚本里说什么,系统就召回什么 + 自动列补采清单。",
    intents: 6,
  },
  {
    id: "d5", code: "D5", name: "剪辑生产",
    color: "var(--d5)", route: "d5",
    one: "时间线自动生成 → 字幕/封面/BGM 三件套同台决策。",
    intents: 7,
  },
  {
    id: "d6", code: "D6", name: "审核与发布",
    color: "var(--d6)", route: "d6",
    one: "评审清单 → 排期 → 24h 数据回流回到 D1/D2。",
    intents: 6,
  },
];

const PERSONA = {
  name: "璐璐",
  age: 26,
  role: "情感共鸣类博主 · 主理人 + 主创",
  scale: "助理 1 名,外协剪辑 1 名,粉丝 38w",
  device: "MacBook Air M2 + 索尼 ZV-E10,常态 3 端协作",
  ambient: "外婆家常去,女友/母女关系是高频题材",
  goals: [
    "稳定每周 3 条,爆款率 ≥ 1/10",
    "把'灵感→脚本→剪辑→发布'压到 1 个工作日",
    "每条片子的'我说了什么'要留痕",
  ],
  pains: [
    "刷竞品 2h 还想不出选题",
    "脚本改第 7 版,AI 又把我的口吻改没了",
    "找去年外婆做饭的素材要翻半小时",
    "字幕/封面/BGM 三件套来回切窗口",
    "发完不知道哪句钩子真的有用",
  ],
  quote: "我不要 AI 替我做决定,我要它把我做决定需要的东西摆好。",
};

/* The 38 intents. */
const INTENTS = [
  /* ─────────── D1 · 爆款抓取与归因 (6) ─────────── */
  {
    id: "I1.1", domain: "d1", stage: 1, kind: "P0",
    name: "今晨的爆款,我必须知道哪几条",
    who: "8:02 端起咖啡,只想 30 秒看完昨夜全网在我赛道里炸了什么。",
    agent: "夜间跑 12 个对标账号,按热度增速 × 我的相关度 排序,留 Top 10。",
    ui: "KP1 顶部「P0 推送」一句话 + 3 张缩略图 + Δ 涨幅。",
  },
  {
    id: "I1.2", domain: "d1", stage: 1, kind: "P0",
    name: "为什么这条火?给我分镜级归因",
    who: "点开一条,3 分钟内要知道:钩子在哪句、节奏断点、视觉符号、情绪曲线。",
    agent: "拆字幕 + 节拍 + 镜头切换 + 评论高频词,生成 4 维归因。",
    ui: "D1 详情:分镜时间线 + 4 卡归因 + 评论词云。",
  },
  {
    id: "I1.3", domain: "d1", stage: 1, kind: "P1",
    name: "把这条「仿写」一版给我",
    who: "看完归因,我会想:'如果让我做,会怎么不一样?'",
    agent: "保留钩子结构,替换我的人设/场景/口头禅,生成 3 个仿写候选。",
    ui: "「仿写」按钮 → 候选三联版,每张可一键转 D2 选题。",
  },
  {
    id: "I1.4", domain: "d1", stage: 1, kind: "P2",
    name: "把这条「拉黑」别再推",
    who: "和我赛道完全不沾边,以后别再出现在我视野里。",
    agent: "记入向量黑名单,扩散到 KOL/标签/视觉风格三维度。",
    ui: "右上角「不感兴趣」→ 浅色折叠 + 撤销提示。",
  },
  {
    id: "I1.5", domain: "d1", stage: 9, kind: "INF",
    name: "夜里偷偷把对手新发的也抓回来",
    who: "璐璐睡了。",
    agent: "Cron 每 4h 巡检,新爆款入库,涨速 > 3σ 再 P0 推送。",
    ui: "无前端;次日 KP1 看见结果。",
  },
  {
    id: "I1.6", domain: "d1", stage: 9, kind: "EMB",
    name: "我的爆款率到底比上周高了没?",
    who: "周日晚临睡前突然想看本周战绩。",
    agent: "汇总本周对标 vs 自己的命中率,生成趋势卡。",
    ui: "D1 周报弹层(emergent,非 brief 中初版需求)。",
  },

  /* ─────────── D2 · 选题洞察与立项 (5) ─────────── */
  {
    id: "I2.1", domain: "d2", stage: 2, kind: "P0",
    name: "这周到底该做哪 3 个选题?",
    who: "9:30,我有 60 分钟,要从 50 条候选里挑出 3 条今天就开干的。",
    agent: "7 天滑窗聚类 → 5 候选,每条标 ROI(预估爆款概率 × 制作成本)。",
    ui: "D2 主表:5 候选行 + ROI 柱 + 一键「立项」。",
  },
  {
    id: "I2.2", domain: "d2", stage: 2, kind: "P0",
    name: "立项 = 自动开一条流水线",
    who: "我点完「立项」就该出去喝水,不该填表。",
    agent: "建立 Job{选题, 截止, 责任人, D3-D6 工序},写入 Pipeline。",
    ui: "右侧 Job Pipeline 抽屉,新 Job 高亮上滑。",
  },
  {
    id: "I2.3", domain: "d2", stage: 2, kind: "P1",
    name: "这条选题和我之前哪条像?会撞车吗",
    who: "我怕做重复,粉丝会觉得我没东西。",
    agent: "向量比对历史 200 条,> 0.78 相似度告警。",
    ui: "立项前弹出「相似度提醒」+ 历史片对比缩略图。",
  },
  {
    id: "I2.4", domain: "d2", stage: 2, kind: "P2",
    name: "把这条选题改下角度,再算一次 ROI",
    who: "AI 给我的标题不够「我」,我换个口吻试试。",
    agent: "用户改写题面 → 重新跑 ROI 模型 → 实时刷新柱状图。",
    ui: "题面 inline 可编辑,ROI 柱实时滑动。",
  },
  {
    id: "I2.5", domain: "d2", stage: 2, kind: "MRG",
    name: "把竞品某条直接「抄一版」也算立项入口",
    who: "(从 D1 仿写过来,落到 D2 顶端)",
    agent: "I1.3 产物直接生成 Job。",
    ui: "D2 顶端「来自仿写」标签,跳转回 D1 详情可追溯。",
    mergedFrom: "I1.3",
  },

  /* ─────────── D3 · 脚本创作 (8) ─────────── */
  {
    id: "I3.1", domain: "d3", stage: 3, kind: "P0",
    name: "给我一版能直接拍的初稿",
    who: "10:05,我希望打开就有 4 段(钩子/铺垫/转折/落点)。",
    agent: "用立项信息 + 我历史口吻 → 4 段初稿。",
    ui: "D3 编辑器分段,每段独立卡片可改可重生成。",
  },
  {
    id: "I3.2", domain: "d3", stage: 3, kind: "P0",
    name: "钩子这段我要重写,别动其他段",
    who: "我对开头有自己的想法,但其他段还行。",
    agent: "段级重生成,只动当前 chunk;保留下游引用。",
    ui: "段右上「↻ 重生成」按钮 + 段级 diff 高亮。",
  },
  {
    id: "I3.3", domain: "d3", stage: 3, kind: "P0",
    name: "AI 改完别把我的口吻改没了",
    who: "上次它把「妈,我跟你说」改成「母亲,容我一言」,我崩溃。",
    agent: "Persona embedding lock + 用户改写优先采样。",
    ui: "顶部「锁定我的口吻」开关 + 风险词高亮。",
  },
  {
    id: "I3.4", domain: "d3", stage: 3, kind: "P0",
    name: "这版脚本到底打几分?",
    who: "我想知道它是不是够爆。",
    agent: "5 维评分:钩子强度 / 节奏 / 情绪密度 / 落点 / 复制风险。",
    ui: "右栏 5 维雷达 + 各维 0-5 + 一句改进建议。",
  },
  {
    id: "I3.5", domain: "d3", stage: 3, kind: "P1",
    name: "AI 你为啥这么改?给我看推理",
    who: "评分给我 3.2,我不服。",
    agent: "记录每次改动的 prompt + 评分变化。",
    ui: "KP6 透明日志抽屉(底部上滑),时间线流式。",
  },
  {
    id: "I3.6", domain: "d3", stage: 3, kind: "P1",
    name: "这句留着,但换 3 种说法给我挑",
    who: "我喜欢这句的意思,不喜欢用词。",
    agent: "句级 3 候选,保留语义不动结构。",
    ui: "句子右侧「同义换 3」浮动按钮。",
  },
  {
    id: "I3.7", domain: "d3", stage: 3, kind: "P2",
    name: "把脚本读一遍给我听",
    who: "我用耳朵比用眼睛挑得准。",
    agent: "TTS 用我历史音色生成预览音。",
    ui: "顶部 ▶︎ 试听 + 进度条。",
  },
  {
    id: "I3.8", domain: "d3", stage: 3, kind: "EMB",
    name: "把这段直接转成分镜",
    who: "改到第 3 段忽然想:这段画面感太强,直接给分镜吧。",
    agent: "段 → 分镜 6 格(机位/景别/动作/口播/字幕/参考)。",
    ui: "段右上「转分镜」→ 抽屉式分镜板。",
  },

  /* ─────────── D4 · 素材库管理 (6) ─────────── */
  {
    id: "I4.1", domain: "d4", stage: 4, kind: "P0",
    name: "脚本说啥,你就召回啥",
    who: "脚本提到「外婆切土豆」,我要立刻看到我有的所有相关镜头。",
    agent: "脚本句子 → 多模态检索(画面 + 字幕 + 音轨 + 标签)。",
    ui: "D4 左:句子树;右:召回栅格,Top12 + 命中关键词高亮。",
  },
  {
    id: "I4.2", domain: "d4", stage: 4, kind: "P0",
    name: "给我列出'还差什么没拍'",
    who: "我下午要出门外拍,不想到了现场才发现漏。",
    agent: "脚本句子 - 已召回 → 缺口清单(机位/光线/物件)。",
    ui: "右上「缺口」抽屉,可勾选生成拍摄单。",
  },
  {
    id: "I4.3", domain: "d4", stage: 4, kind: "P1",
    name: "这个素材给我打个时间点'外婆笑'",
    who: "我要的不是整段,是 0:23 那一笑。",
    agent: "片内打点 + 命名,落入向量库可二次召回。",
    ui: "素材预览条 ⟂ 打点 chips + 重命名。",
  },
  {
    id: "I4.4", domain: "d4", stage: 4, kind: "P1",
    name: "这两条素材是同一个场景,合并",
    who: "去年和今年两次拍外婆做饭,系统当成两组,我要合。",
    agent: "感知哈希 + 时间衰减聚类。",
    ui: "选两条 → 「合并为同场景」+ 历史时间轴叠加。",
  },
  {
    id: "I4.5", domain: "d4", stage: 5, kind: "NEW",
    name: "外拍现场把这些镜头补完",
    who: "我已经在外婆家厨房,要按拍摄单逐条打勾。",
    agent: "手机端拍摄单 + 实时上传 + 命中条目高亮。",
    ui: "D4 移动伴随视图(本设计未单独做,以注释标出)。",
  },
  {
    id: "I4.6", domain: "d4", stage: 9, kind: "INF",
    name: "夜里把今天新拍的素材自动打标",
    who: "璐璐睡了。",
    agent: "上传 → ASR + 物体识别 + 颜色直方图 → 自动入库。",
    ui: "无前端,次日 D4 顶部红点。",
  },

  /* ─────────── D5 · 剪辑生产 (7) ─────────── */
  {
    id: "I5.1", domain: "d5", stage: 6, kind: "P0",
    name: "把脚本和素材直接拼成时间线",
    who: "17:10,我不想从 0 开始拖时间轴。",
    agent: "句对镜→ 默认时间线 v0(节奏匹配脚本语义)。",
    ui: "D5 主时间线,蓝色片段 = 自动,空位 = 待补。",
  },
  {
    id: "I5.2", domain: "d5", stage: 6, kind: "P0",
    name: "这一段太拖,自动收紧 1 秒",
    who: "我不想数帧。",
    agent: "段级动态修剪(保留台词完整) + 节奏曲线刷新。",
    ui: "段右键「收紧 1s / 拉长 1s」+ 节奏曲线即时变化。",
  },
  {
    id: "I5.3", domain: "d5", stage: 7, kind: "P0",
    name: "字幕、封面、BGM 三件套一起决",
    who: "三件套互相影响,我不想来回切窗口。",
    agent: "同时生成 3×3 候选(字 3 / 封 3 / BGM 3),互斥提示。",
    ui: "D5 决策面板「KP3」:三轨候选并排,可锁可换。",
  },
  {
    id: "I5.4", domain: "d5", stage: 7, kind: "P1",
    name: "字幕样式我有偏好,记住别再问",
    who: "我永远用底部 28 号白字 + 黑描边。",
    agent: "Skill: subtitle_style.luu 持久化,默认应用。",
    ui: "「记住样式」开关 + 在 Skills 库可见。",
  },
  {
    id: "I5.5", domain: "d5", stage: 7, kind: "P1",
    name: "封面要露脸,但不要这张表情",
    who: "AI 默认挑了张我嘴歪的。",
    agent: "排除该帧 + 记入个人偏好(嘴形/光线)。",
    ui: "封面卡「× 不要这张」→ 浮窗解释扣分维度。",
  },
  {
    id: "I5.6", domain: "d5", stage: 7, kind: "P2",
    name: "BGM 要的是'轻松一点',不要'欢快'",
    who: "AI 总把'轻松'听成'蹦迪'。",
    agent: "情绪向量微调 + 重检索 3 候选。",
    ui: "BGM 卡下「微调情绪」滑块(沉静 ↔ 跳跃)。",
  },
  {
    id: "I5.7", domain: "d5", stage: 6, kind: "EMB",
    name: "把这段做成对比剪辑(我说一句 / 外婆说一句)",
    who: "改时间线时灵光一现。",
    agent: "对位剪辑模板 + 自动找对位素材。",
    ui: "段右上「转对比剪」→ A/B 双轨预览。",
  },

  /* ─────────── D6 · 审核与发布 (6) ─────────── */
  {
    id: "I6.1", domain: "d6", stage: 8, kind: "P0",
    name: "发布前给我一份'你必须看的 5 件事'",
    who: "我不想把成片再从头看一遍。",
    agent: "敏感词 / 版权 / 字幕错位 / 时长合规 / 封面合规 五维体检。",
    ui: "D6 评审清单 5 行,各项 ✓/⚠ + 可一键定位。",
  },
  {
    id: "I6.2", domain: "d6", stage: 8, kind: "P0",
    name: "排期到周二 19:00,跨平台一键发",
    who: "我不要 5 个 App 各发一遍。",
    agent: "调用 4 平台 API,失败重试 + 链接回写。",
    ui: "排期 picker + 平台 chips + 状态徽章。",
  },
  {
    id: "I6.3", domain: "d6", stage: 8, kind: "P1",
    name: "封面再换一张走人",
    who: "排期前最后一秒改主意。",
    agent: "热替换封面 + 不打断已排期。",
    ui: "排期面板内嵌封面 thumb 可点开。",
  },
  {
    id: "I6.4", domain: "d6", stage: 9, kind: "P0",
    name: "今早发的那条,2h 数据怎么样?",
    who: "8:30 起床第一件事就是看昨晚那条数据。",
    agent: "拉 2h/24h 数据 + 与历史均值对比 + 异常告警。",
    ui: "KP1 顶部「数据回流」卡 + 一句结论。",
  },
  {
    id: "I6.5", domain: "d6", stage: 9, kind: "P1",
    name: "数据告诉我,这次哪句钩子真有用",
    who: "完播曲线 + 评论关键词,我要因果。",
    agent: "句级完播率 + 评论关键词归因 → 钩子强度回写。",
    ui: "D6 复盘视图:句级红绿条 + 评论词云。",
  },
  {
    id: "I6.6", domain: "d6", stage: 9, kind: "EMB",
    name: "把这次复盘的钩子结构,沉淀进我的 Skills",
    who: "用过 3 次都涨,我想锁住这个套路。",
    agent: "提取 hook pattern → 写入 Skills.hooks。",
    ui: "「保存为技能」按钮 + Skills 库可见。",
  },
];

/* The 3 cross-domain loops. */
const LOOPS = [
  {
    n: "L1",
    name: "爆款 → 选题 → 立项 闭环",
    desc: "对手发 → 我看见 → 仿写 → 立项 → 进流水线。把'刷竞品 2h'压到 30s。",
    flow: [
      { code: "I1.1", domain: "d1" },
      { code: "I1.2", domain: "d1" },
      { code: "I1.3", domain: "d1" },
      { code: "I2.5", domain: "d2" },
      { code: "I2.2", domain: "d2" },
    ],
  },
  {
    n: "L2",
    name: "脚本 ⇋ 素材 双向循环",
    desc: "脚本句子驱动召回,召回结果反过来促使补采清单和分镜。",
    flow: [
      { code: "I3.1", domain: "d3" },
      { code: "I4.1", domain: "d4" },
      { code: "I4.2", domain: "d4" },
      { code: "I3.8", domain: "d3" },
      { code: "I4.5", domain: "d4" },
    ],
  },
  {
    n: "L3",
    name: "数据 → 复盘 → Skills 沉淀",
    desc: "发布之后 24h 数据回到 D1/D2/D3,把'有用的钩子'沉淀成可复用技能。",
    flow: [
      { code: "I6.4", domain: "d6" },
      { code: "I6.5", domain: "d6" },
      { code: "I6.6", domain: "d6" },
      { code: "I3.3", domain: "d3" },
      { code: "I1.1", domain: "d1" },
    ],
  },
];

/* The day-in-life of 璐璐 · 周二 */
const DAY = [
  { time: "08:00", actor: "luu", iid: "",      text: "起床喝咖啡,看到 KP1 顶部 P0 推送。" },
  { time: "08:02", actor: "agent", iid: "I1.1", text: "夜间已抓 12 个对标账号 187 条新增,排序后 Top 3 推到璐璐手机。", key: true },
  { time: "08:05", actor: "luu", iid: "I1.2", text: "点开第一条,看 4 维归因,记住「钩子句:'我妈居然...'」。" },
  { time: "08:30", actor: "agent", iid: "I6.4", text: "昨晚 21:00 发的那条,2h 完播 38%,高于均值 12%,推「数据回流」卡。", key: true },
  { time: "09:30", actor: "luu", iid: "I2.1", text: "进 D2,看 5 个候选选题,挑出 3 条 ROI 最高的。" },
  { time: "09:45", actor: "luu", iid: "I2.2", text: "点「立项」,3 条同时入 Pipeline。", key: true },
  { time: "10:05", actor: "agent", iid: "I3.1", text: "为「外婆切土豆」选题生成 4 段初稿。" },
  { time: "10:30", actor: "luu", iid: "I3.2", text: "重写第一段钩子,锁定我的口吻。" },
  { time: "10:50", actor: "luu", iid: "I3.5", text: "评分 3.2,打开 KP6 看 AI 推理。" },
  { time: "11:30", actor: "agent", iid: "I4.1", text: "脚本提到「外婆笑」,自动召回去年素材 12 条。" },
  { time: "11:45", actor: "agent", iid: "I4.2", text: "缺「特写切土豆 + 灶台火光」2 个补采项。" },
  { time: "14:00", actor: "luu", iid: "I4.5", text: "出门外拍,手机端拍摄单逐条打勾。", key: true },
  { time: "17:10", actor: "agent", iid: "I5.1", text: "新素材入库,默认时间线 v0 已生成。" },
  { time: "17:30", actor: "luu", iid: "I5.2", text: "段 03 太拖,右键收紧 1s。" },
  { time: "19:00", actor: "agent", iid: "I5.3", text: "字幕/封面/BGM 三件套 3×3 候选同台。", key: true },
  { time: "19:20", actor: "luu", iid: "I5.5", text: "封面排除「嘴歪那张」,记入个人偏好。" },
  { time: "20:30", actor: "agent", iid: "I6.1", text: "评审清单 5 项,1 项黄(字幕错位 02:31)。" },
  { time: "20:35", actor: "luu", iid: "I6.2", text: "排期周二 19:00,4 平台一键发布。", key: true },
  { time: "21:30", actor: "luu", iid: "",      text: "下班。" },
  { time: "夜间",  actor: "agent", iid: "I1.5", text: "继续巡检对标账号 + 自动打标新素材 + 跑 24h 数据。" },
  { time: "次晨",  actor: "agent", iid: "I6.5", text: "复盘:句级完播图,'我妈居然...'这句完播 +18%。" },
  { time: "次晨",  actor: "luu", iid: "I6.6", text: "「保存为技能」: hook_pattern.luu_06 写入 Skills 库。", key: true },
];

window.STAGES = STAGES;
window.DOMAINS = DOMAINS;
window.PERSONA = PERSONA;
window.INTENTS = INTENTS;
window.LOOPS = LOOPS;
window.DAY = DAY;
