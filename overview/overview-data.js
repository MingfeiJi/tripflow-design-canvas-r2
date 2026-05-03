// overview-data.js · 数据模型: pages × cross-domain edges × user-journey timeline
// Loaded as plain script before the JSX renderers.
(function() {

// ─── 时间轴 (横轴) — 璐璐周二一整天 ───
// X 坐标按"时间段"切片;每个时间段是 1 列。
const TIME_COLS = [
  { id: "T0", label: "前夜", time: "23:00 (周一)", x: 60,    w: 320 },
  { id: "T1", label: "晨间",  time: "08:30",        x: 420,  w: 380 },
  { id: "T2", label: "立项",  time: "09:30",        x: 840,  w: 380 },
  { id: "T3", label: "脚本",  time: "10:00 - 12:00", x: 1260, w: 420 },
  { id: "T4", label: "素材",  time: "13:00 - 15:00", x: 1720, w: 480 },
  { id: "T5", label: "剪辑",  time: "15:30 - 17:00", x: 2240, w: 420 },
  { id: "T6", label: "审核",  time: "17:30 - 18:30", x: 2700, w: 400 },
  { id: "T7", label: "发布",  time: "19:00",         x: 3140, w: 320 },
  { id: "T8", label: "次日",  time: "+24h",          x: 3500, w: 360 },
];

// ─── 泳道 (纵轴) — 6 业务域 + 系统 + 记忆 ───
// 每条泳道有 fixed Y range; 标签贴在最左侧。
const LANES = [
  { id: "sys", label: "系统层 · 主控台 · Teammates",   color: "var(--c-sys)", y: 70,   h: 220 },
  { id: "d1",  label: "D1 · 爆款数据", color: "var(--c-d1)", y: 320,  h: 280 },
  { id: "d2",  label: "D2 · 选题洞察", color: "var(--c-d2)", y: 630,  h: 280 },
  { id: "d3",  label: "D3 · 脚本创作", color: "var(--c-d3)", y: 940,  h: 280 },
  { id: "d4",  label: "D4 · 素材召回", color: "var(--c-d4)", y: 1250, h: 280 },
  { id: "d5",  label: "D5 · 剪辑生产", color: "var(--c-d5)", y: 1560, h: 280 },
  { id: "d6",  label: "D6 · 审核发布", color: "var(--c-d6)", y: 1870, h: 280 },
  { id: "mem", label: "记忆层 · 钩子库 · 风格库 · 选题模板 · max", color: "var(--c-mem)", y: 2180, h: 200 },
];

const STAGE_W = 3920;
// Section A (旅程图) 0–2440.  Section B (handoff strip) 2520–3680.  Section C (real hi-fi UI · 30 M2 iframes) 3760 → ~10500.
const HANDOFF_STRIP = { top: 2520, bottom: 3680, headerH: 60 };
const REAL_STRIP = { top: 3760, bottom: 10500, headerH: 60 };
const STAGE_H = 10500;

// ─── 每个 page node ───
// id, lane, col (T*), x/y override 可选, w/h
// title/sub, route (M2 hash), kp 标记, mockup 是 React 渲染 fn (在 pages.jsx 里)
const PAGE_W_DEFAULT = 280;
const PAGE_H_DEFAULT = 218;

const PAGES = [
  // ─── 系统层 ───
  { id: "sys-home",    lane: "sys", col: "T1", route: "home",      kp: true,
    title: "主控台 · KP1", sub: "意图调度中心",
    mockup: "SysHome" },
  { id: "sys-teammates", lane: "sys", col: "T2", x: 850, y: 100, w: 270, h: 200,
    title: "AI Teammates", sub: "5 个 agent 在岗",
    route: "teammates", mockup: "SysTeammates" },
  { id: "sys-skills",  lane: "sys", col: "T7", x: 3140, y: 100, w: 280, h: 200,
    title: "Skills · Memory", sub: "技能 / 规则 / 记忆 三栏",
    route: "skills", mockup: "SysSkills" },
  { id: "sys-inbox",   lane: "sys", col: "T6", x: 2710, y: 100, w: 270, h: 200,
    title: "Inbox", sub: "AI 询问队列 · 3 待处理",
    route: "inbox", mockup: "SysInbox" },

  // ─── D1 · 爆款数据 ───
  { id: "d1-home", lane: "d1", col: "T0", route: "d1",
    title: "D1 主页 · 爆款抓取", sub: "I1.1 · 142 条入库",
    mockup: "D1Home" },
  { id: "d1-rewrite", lane: "d1", col: "T1",
    title: "I1.2 仿写候选", sub: "粘链接 → 脚本质量分",
    route: "d1-rewrite", mockup: "D1Rewrite" },
  { id: "d1-trends", lane: "d1", col: "T1", x: 720, y: 350, w: 270, h: 218,
    title: "I1.3 趋势聚类 · 词云", sub: "「夜卧」+62%",
    route: "d1-trends", mockup: "D1Trends" },
  { id: "d1-attrib", lane: "d1", col: "T2",
    title: "I1.6 单条归因", sub: "为什么火 · 4 维分解",
    route: "d1-attrib", mockup: "D1Attrib" },
  { id: "d1-hooks", lane: "d1", col: "T8",
    title: "I1.5 钩子库", sub: "hk_023 升 S 级",
    route: "d1-hooks", mockup: "D1Hooks" },

  // ─── D2 · 选题洞察 ───
  { id: "d2-home", lane: "d2", col: "T2",
    title: "D2 主页 · 选题列表", sub: "6 选题 · 1 P0",
    route: "d2", mockup: "D2Home" },
  { id: "d2-topic", lane: "d2", col: "T2", x: 1140, y: 660, w: 290, h: 240, kp: true,
    title: "KP2 选题详情", sub: "t_002 · 4 维归因",
    route: "d2-topic", mockup: "D2Topic" },
  { id: "d2-cal", lane: "d2", col: "T1", x: 720, y: 660, w: 270, h: 218,
    title: "I2.5 营销日历", sub: "T-3w 黄金周窗口",
    route: "d2-cal", mockup: "D2Cal" },
  { id: "d2-migrate", lane: "d2", col: "T0", x: 60, y: 660, w: 290, h: 218,
    title: "I2.7 跨业务线迁移", sub: "英铁 → 意铁 推荐",
    route: "d2-migrate", mockup: "D2Migrate" },

  // ─── D3 · 脚本创作 ───
  { id: "d3-editor", lane: "d3", col: "T3",
    title: "D3 脚本编辑器", sub: "sc_45s_pov_v3 · 5 段",
    route: "d3", mockup: "D3Editor" },
  { id: "d3-hooks", lane: "d3", col: "T3", x: 1560, y: 970, w: 270, h: 240,
    title: "I3.4 多钩子 A/B", sub: "5 候选 · 数据型最优",
    route: "d3-hooks", mockup: "D3Hooks" },
  { id: "d3-accounts", lane: "d3", col: "T3", x: 1280, y: 1230, w: 270, h: 80,
    title: "I3.7 多账号风格", sub: "默认 · 实用 · 文艺",
    route: "d3-accounts", mockup: "D3Accounts" },
  { id: "d3-audit", lane: "d3", col: "T3", x: 1565, y: 1230, w: 270, h: 80,
    title: "I3.6 脚本预审", sub: "合规 · 事实 · 风险扫描",
    route: "d3-audit", mockup: "D3Audit" },

  // ─── D4 · 素材召回 ───
  { id: "d4-home", lane: "d4", col: "T4",
    title: "D4 召回主页", sub: "5 段并行 · 段④缺口",
    route: "d4", mockup: "D4Home" },
  { id: "d4-gap", lane: "d4", col: "T4", x: 2030, y: 1280, w: 280, h: 240, kp: true,
    title: "KP3 缺口决策", sub: "降级 / 补采 / 等待",
    route: "d4-gap", mockup: "D4Gap" },
  { id: "d4-supply", lane: "d4", col: "T4", x: 1740, y: 1525, w: 290, h: 80,
    title: "补采清单 sup_417", sub: "6 镜位 · ETA 18h",
    route: "d4-supply", mockup: "D4Supply" },
  { id: "d4-upload", lane: "d4", col: "T0", x: 60, y: 1280, w: 270, h: 218,
    title: "I4.5 入库打标", sub: "自动归类 + 5 种用法",
    route: "d4-upload", mockup: "D4Upload" },

  // ─── D5 · 剪辑生产 ───
  { id: "d5-editor", lane: "d5", col: "T5",
    title: "D5 剪辑工程", sub: "max · 14 clips · 4 轨",
    route: "d5", mockup: "D5Editor" },
  { id: "d5-cover", lane: "d5", col: "T5", x: 2540, y: 1590, w: 280, h: 218,
    title: "I5.4 封面 3 候选", sub: "数据型 / 情绪型 / 信息型",
    route: "d5-cover", mockup: "D5Cover" },

  // ─── D6 · 审核发布 ───
  { id: "d6-home", lane: "d6", col: "T6",
    title: "D6 审核 · 发布", sub: "3 平台错峰排程",
    route: "d6", mockup: "D6Home" },
  { id: "d6-metrics", lane: "d6", col: "T8", kp: true,
    title: "I6.5 +24h 数据回流", sub: "归因 · 钩子升级",
    route: "d6-metrics", mockup: "D6Metrics" },

  // ─── 记忆层 ───
  { id: "mem-hooks", lane: "mem", col: "T0", x: 60, y: 2210, w: 270, h: 160,
    title: "钩子库", sub: "324 条 · S 级 18 · A 级 76",
    mockup: "MemHooks" },
  { id: "mem-style", lane: "mem", col: "T2", x: 940, y: 2210, w: 270, h: 160,
    title: "风格库", sub: "意铁默认 · 实用 · 文艺",
    mockup: "MemStyle" },
  { id: "mem-topic", lane: "mem", col: "T3", x: 1340, y: 2210, w: 270, h: 160,
    title: "选题模板库", sub: "T-3w / 反差 / 攻略",
    mockup: "MemTopic" },
  { id: "mem-max", lane: "mem", col: "T4", x: 1820, y: 2210, w: 270, h: 160,
    title: "max 素材库", sub: "1247 条 · 5 维标签",
    mockup: "MemMax" },
  { id: "mem-perf", lane: "mem", col: "T8", x: 3500, y: 2210, w: 290, h: 160,
    title: "表现指纹", sub: "钩子 × 平台 × 主题 矩阵",
    mockup: "MemPerf" },
];

// auto-place pages that didn't override x/y — based on lane + column center
function placePages() {
  const colMap = Object.fromEntries(TIME_COLS.map(c => [c.id, c]));
  const laneMap = Object.fromEntries(LANES.map(l => [l.id, l]));
  // group pages by lane+col to stack them if multiple
  const groups = {};
  for (const p of PAGES) {
    if (p.x !== undefined && p.y !== undefined) continue;
    const k = p.lane + "::" + p.col;
    (groups[k] = groups[k] || []).push(p);
  }
  for (const k in groups) {
    const arr = groups[k];
    const [laneId, colId] = k.split("::");
    const col = colMap[colId];
    const lane = laneMap[laneId];
    arr.forEach((p, i) => {
      p.w = p.w || PAGE_W_DEFAULT;
      p.h = p.h || PAGE_H_DEFAULT;
      // single page: center in col
      p.x = col.x + 20 + i * 30;
      p.y = lane.y + 30 + i * 30;
    });
  }
  // ensure all pages have w/h set even if x/y were given
  for (const p of PAGES) {
    p.w = p.w || PAGE_W_DEFAULT;
    p.h = p.h || PAGE_H_DEFAULT;
  }
}
placePages();

// ─── 边 (跳转关系) ───
// kind: "main" 主干流程 (实线) / "branch" 分支 (实线但标支线) / "cross" 跨域 (实线粗) / "loop" 回流 (紫虚线) / "ref" 引用 (灰虚线)
// when: 触发条件
// from / to: page id
// fromAnchor/toAnchor: { side: "r"/"l"/"t"/"b", t: 0..1 }; default 视情况
const EDGES = [
  // === 系统层启动 ===
  { from: "sys-home", to: "d2-topic", kind: "cross", when: "P0 卡片 · 立即进入选题", label: "→ 立项" },
  { from: "sys-home", to: "d1-home",  kind: "ref",  when: "stat 卡 · 142 爆款",    label: "查爆款" },
  { from: "sys-home", to: "d6-home",  kind: "ref",  when: "stat 卡 · 3 待发布",    label: "查发布" },
  { from: "sys-teammates", to: "sys-home", kind: "ref", when: "topbar · 全部 5 agents", label: "→ 主控台" },

  // === D1 内部 ===
  { from: "d1-home", to: "d1-rewrite", kind: "branch", when: "粘链接 → 仿写", label: "I1.1 → I1.2" },
  { from: "d1-home", to: "d1-trends",  kind: "branch", when: "趋势聚类",       label: "I1.1 → I1.3" },
  { from: "d1-home", to: "d1-attrib",  kind: "branch", when: "点击单条 · 为什么火", label: "I1.1 → I1.6" },

  // === D1 → D2 (跨域) ===
  { from: "d1-attrib", to: "d2-topic", kind: "cross", when: "归因 → 立项", label: "→ 进入 D2 选题" },
  { from: "d1-rewrite", to: "d3-editor", kind: "cross", when: "脚本质量≥0.7", label: "→ 直接进 D3" },

  // === D2 内部 ===
  { from: "d2-home", to: "d2-topic",   kind: "branch", when: "点击 P0 卡",     label: "选题列表 → 详情" },
  { from: "d2-home", to: "d2-cal",     kind: "branch", when: "切换营销日历视图", label: "I2.1 → I2.5" },
  { from: "d2-home", to: "d2-migrate", kind: "branch", when: "跨业务线迁移",   label: "I2.1 → I2.7" },
  { from: "d2-migrate", to: "d2-topic", kind: "branch", when: "选 1 条 → 立项", label: "迁移 → 详情" },

  // === D2 → D3 (KP2 主干) ===
  { from: "d2-topic", to: "d3-editor", kind: "cross", when: "Confirm → 写脚本", label: "→ 进入 D3" },

  // === D3 内部 ===
  { from: "d3-editor", to: "d3-hooks",    kind: "branch", when: "钩子段重写", label: "→ I3.4 A/B" },
  { from: "d3-editor", to: "d3-accounts", kind: "branch", when: "切账号风格", label: "→ I3.7" },
  { from: "d3-editor", to: "d3-audit",    kind: "branch", when: "提交前预审", label: "→ I3.6" },
  { from: "d3-hooks",  to: "d3-editor",   kind: "ref",    when: "选定 hk_023 回填", label: "回填 → 编辑器" },

  // === D3 → D4 (主干) ===
  { from: "d3-editor", to: "d4-home", kind: "cross", when: "脚本定稿 → 找素材", label: "→ 进入 D4" },

  // === D4 内部 ===
  { from: "d4-home",   to: "d4-gap",    kind: "branch", when: "段 ④ 召回分=0", label: "→ KP3 缺口决策" },
  { from: "d4-gap",    to: "d4-supply", kind: "branch", when: "选「补采」",     label: "→ 派单 sup_417" },
  { from: "d4-gap",    to: "d3-editor", kind: "cross",  when: "选「降级 · 改钩子」", label: "← 回 D3 改写" },
  { from: "d4-home",   to: "d4-upload", kind: "branch", when: "上传新素材",     label: "→ I4.5 入库" },
  { from: "d4-upload", to: "mem-max",   kind: "loop",   when: "归类入 max 库",  label: "↻ 写入记忆层" },

  // === D4 → D5 (主干) ===
  { from: "d4-home",   to: "d5-editor", kind: "cross", when: "5 段 ≥0.6 召回 → 装配", label: "→ 进入 D5" },
  { from: "d4-supply", to: "d5-editor", kind: "cross", when: "「不等了」先去剪辑", label: "→ 跳过等待" },

  // === D5 内部 ===
  { from: "d5-editor", to: "d5-cover", kind: "branch", when: "封面候选", label: "→ I5.4" },

  // === D5 → D6 (主干) ===
  { from: "d5-editor", to: "d6-home", kind: "cross", when: "导出多比例 → 审核", label: "→ 进入 D6" },

  // === D6 内部 + 跳转 ===
  { from: "d6-home", to: "d6-metrics", kind: "branch", when: "+24h 触发", label: "→ I6.5 数据回流" },

  // === D6 → 记忆层 (回流) ===
  { from: "d6-metrics", to: "d1-hooks",  kind: "loop", when: "钩子 hit_rate 升级", label: "↻ 钩子库升级" },
  { from: "d6-metrics", to: "mem-perf",  kind: "loop", when: "写入表现矩阵",      label: "↻ 表现指纹" },
  { from: "d6-metrics", to: "mem-hooks", kind: "loop", when: "hk_023 → S 级",     label: "↻ 钩子升级" },
  { from: "d6-metrics", to: "d1-home",   kind: "loop", when: "次日新数据 + 启动", label: "↻ 闭环" },

  // === 记忆层引用 ===
  { from: "mem-hooks", to: "d3-editor", kind: "ref", when: "脚本调用钩子", label: "钩子 → D3" },
  { from: "mem-style", to: "d3-accounts", kind: "ref", when: "切账号风格调用", label: "风格 → D3.7" },
  { from: "mem-topic", to: "d2-home",  kind: "ref",   when: "立项调用模板",  label: "模板 → D2" },
  { from: "mem-max",   to: "d4-home",  kind: "ref",   when: "召回查询 max",  label: "max → D4" },

  // === Inbox / Skills 横切 ===
  { from: "sys-inbox", to: "d4-gap", kind: "ref", when: "AI 询问段④缺口 → 跳到决策", label: "Inbox 询问" },
  { from: "sys-skills", to: "mem-hooks", kind: "ref", when: "管理钩子规则", label: "Skills → Memory" },
];

window.OV_DATA = { TIME_COLS, LANES, PAGES, EDGES, STAGE_W, STAGE_H, HANDOFF_STRIP, REAL_STRIP };
// expose individually too (some modules read them off OV_DATA, some off window)
})();
