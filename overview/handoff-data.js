// overview/handoff-data.js · Dev handoff specs for the 9 critical pages.
// Loaded after overview-data.js. Each entry pairs with a PAGE id, lives in the
// "B 详情区" below the旅程图.
(function() {

const HANDOFF = [
  {
    pageId: "sys-home",
    label: "KP1 · 主控台",
    icon: "★",
    route: "#home",
    state: "user.intentResolved == false",
    inputs: [
      "JOURNEY[1] (T1 · 08:55)",
      "Inbox.queue.unresolved",
      "D1.crawl.completed (cron @ 02:14)",
      "D6.metrics.yesterday (auto sync 09:00)",
    ],
    outputs: [
      { to: "#d2-topic", trigger: "P0 立即进入选题" },
      { to: "#d1",       trigger: "stat 卡 · 142 爆款" },
      { to: "#d6",       trigger: "stat 卡 · 3 待发布" },
    ],
    schema: [
      "p0Cards: PushCard[1..N]",
      "stats: { d1: {n,delta}, d2: {n,p0}, d6: {n,scheduled[]} }",
      "jobPipeline: Job[]",
      "yesterdayMetrics: { dy, xhs, tt }",
    ],
    notes: "璐璐每天进入产品的第一个屏。P0 卡是 KP1,只要 1 分钟决定。",
  },
  {
    pageId: "d1-attrib",
    label: "I1.6 · 单条归因",
    icon: "🔍",
    route: "#d1-attrib",
    state: "viral.attributed",
    inputs: [
      "params: viralId (e.g. v_001)",
      "viral.timeline (4 维分解)",
      "memory.hooks (匹配 hk_*)",
    ],
    outputs: [
      { to: "#d1-rewrite", trigger: "→ 写仿写" },
      { to: "#d2-topic",   trigger: "→ 加入选题候选" },
    ],
    schema: [
      "viral: { id, q, src, biz, views, timeline: Seg[5] }",
      "Seg: { t, label, score, evidence, hookLib? }",
      "crossBiz: { detected, target, confidence }",
    ],
    notes: "「为什么火」的解释。4 维分解(钩子 / 结构 / 信息 / 情感)+ 钩子库匹配。",
  },
  {
    pageId: "d2-topic",
    label: "KP2 · 选题立项",
    icon: "★",
    route: "#d2-topic",
    state: "topic.draft → topic.confirmed",
    inputs: [
      "params: topicId (e.g. t_002)",
      "signals: 4 维归因 (D1.attrib, keywords, history.gap, marketing.cal)",
      "hookSuggest: 5 候选 (按风格)",
    ],
    outputs: [
      { to: "#d3", trigger: "→ 写脚本" },
      { to: "#d1-attrib", trigger: "原始信号 →" },
      { to: "#d2-cal",    trigger: "营销日历 →" },
    ],
    schema: [
      "topic: { id, title, biz, fresh, win, sources[], p0 }",
      "signal: { domain: 'd1'|'d2'|'d4'|'d6', evidence, link }[4]",
      "hooks: HookCandidate[5]",
    ],
    notes: "1 屏看完 4 维归因。选题立项即生成 D3 作业、并把钩子建议带过去。",
  },
  {
    pageId: "d3-editor",
    label: "D3 · 脚本编辑器",
    icon: "✎",
    route: "#d3",
    state: "script.draft (auto-save v1..vN)",
    inputs: [
      "params: scriptId (e.g. sc_45s_pov_v3)",
      "topic: t_002 (from D2)",
      "memory.hooks (hk_023 锁定)",
      "memory.style (账号风格指纹)",
    ],
    outputs: [
      { to: "#d4",          trigger: "脚本定稿 → 找素材" },
      { to: "#d3-hooks",    trigger: "钩子 A/B" },
      { to: "#d3-accounts", trigger: "多账号风格" },
      { to: "#d3-audit",    trigger: "预审" },
    ],
    schema: [
      "script: { id, topicId, segs: Seg[5], score: Score5, audit: Issue[] }",
      "Seg: { i, label, t, n, note, materialNeed?, gap?: bool }",
      "Score5: { hook, struct, pace, info, emotion }",
    ],
    notes: "5 段结构 · 7.6/10 · 段 ④ 标素材缺口 → 进 D4 后触发 KP3。",
  },
  {
    pageId: "d4-home",
    label: "D4 · 召回主页",
    icon: "📂",
    route: "#d4",
    state: "recall.parallel.5segs",
    inputs: [
      "params: scriptId",
      "memory.max (1247 条 max 库)",
      "external: 公共素材库",
    ],
    outputs: [
      { to: "#d4-gap",    trigger: "段 ④ 召回 < 0.6" },
      { to: "#d4-upload", trigger: "上传新素材" },
      { to: "#d5",        trigger: "5 段 ≥ 0.6 → 装配" },
    ],
    schema: [
      "recall: { segs: SegRecall[5] }",
      "SegRecall: { i, kw[], topK: Clip[5], score, gap?: bool }",
      "Clip: { id, src, score, dur }",
    ],
    notes: "并行召回 5 段。任一段平均 < 0.6 阈值即触发硬缺口决策。",
  },
  {
    pageId: "d4-gap",
    label: "KP3 · 缺口决策",
    icon: "★",
    route: "#d4-gap",
    state: "gap.detected → user.choice (A|B|C)",
    inputs: [
      "params: scriptId, segIdx (e.g. 4)",
      "recall.score (0.42)",
      "alternatives: 3 candidates (A: 替代 / B: 派单 / C: 删段)",
    ],
    outputs: [
      { to: "#d4-supply", trigger: "选 B · 派单 18h" },
      { to: "#d3",        trigger: "选 A · 替代 / 选 C · 删段 → 回 D3" },
      { to: "#d5",        trigger: "选 B 后 · 不等了 · 先去 D5" },
    ],
    schema: [
      "gap: { scriptId, segIdx, recallScore, threshold }",
      "options: GapOption[3]",
      "GapOption: { p:'A'|'B'|'C', cost, eta, score, recommended? }",
    ],
    notes: "三选一互斥。30min 内可撤销。最关键的 1 次结构性 trade-off。",
  },
  {
    pageId: "d5-editor",
    label: "D5 · 剪辑工程",
    icon: "✂",
    route: "#d5",
    state: "edit.timeline.compiled",
    inputs: [
      "params: projectId (e.g. max_proj_a8c12f)",
      "clips: 14 from D4",
      "subtitle.ai (word-level align)",
      "agent.suggestions[3] (5s 撤销窗)",
    ],
    outputs: [
      { to: "#d5-cover", trigger: "封面候选" },
      { to: "#d6",       trigger: "导出 → 审核" },
    ],
    schema: [
      "project: { id, scriptId, tracks: Track[4], dur }",
      "Track: { lab, kind: 'V'|'A'|'sub'|'bgm', clips: Clip[] }",
      "suggestions: AgentSug[]",
    ],
    notes: "4 轨时间线 · 字幕生成 · 3 项 Agent 主动建议都有 5s 撤销窗。",
  },
  {
    pageId: "d6-home",
    label: "D6 · 审核 · 排程",
    icon: "📤",
    route: "#d6",
    state: "audit.passed → schedule.locked",
    inputs: [
      "params: projectId",
      "audit.checks[6]",
      "platforms[3]: dy / xhs / tt",
      "schedule.window (错峰 19:00 / 19:10 / 19:20)",
    ],
    outputs: [
      { to: "#d6-metrics", trigger: "+24h 触发(自动)" },
    ],
    schema: [
      "audit: AuditCheck[6]",
      "platforms: PlatformPost[3]",
      "PlatformPost: { name, time, caption, tags[], emoji }",
    ],
    notes: "合规 5/6 通过 + 1 自动修。三平台文案差异化 + 错峰排程。30min 内可撤。",
  },
  {
    pageId: "d6-metrics",
    label: "+24h · 数据回流",
    icon: "★",
    route: "#d6-metrics",
    state: "metrics.synced → memory.persist",
    inputs: [
      "params: yesterday.publishedId",
      "platforms.metrics: { views, completion, save, share }",
      "agent.draft: 3 延伸方案",
    ],
    outputs: [
      { to: "#mem-hooks", trigger: "↻ hk_023 A → S" },
      { to: "#mem-style", trigger: "↻ 风格指纹" },
      { to: "#mem-topic", trigger: "↻ 选题模板入库" },
      { to: "#mem-max",   trigger: "↻ max 偏好向量" },
      { to: "#d2-home",   trigger: "→ 立项延伸" },
    ],
    schema: [
      "metrics: { dy, xhs, tt }",
      "Metric: { now, base, delta, trend[7], star? }",
      "memoryWrites: MemWrite[4]",
      "extensions: ExtensionDraft[3]",
    ],
    notes: "闭环最后一站。4 路写记忆层 + 起草延伸方案。",
  },
];

window.OV_HANDOFF = HANDOFF;
})();
