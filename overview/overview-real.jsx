// overview-real.jsx · Section C — 30 真实高保真 UI 页面 (M2 iframe 直接复用)
// Each tile loads `TripFlow M2.html#<route>` so组件就是 M2 本身,不是简化卡。
(function() {
const { useState: rS, useEffect: rE, useRef: rR, useMemo: rM } = React;

const { PAGES, STAGE_W, REAL_STRIP } = window.OV_DATA;
const PAGES_BY_ID = Object.fromEntries(PAGES.map(p => [p.id, p]));

// ─── domain bands ───
const BANDS = [
  { id: "sys", label: "系统层 · 主控台 / Teammates / Inbox / Skills",  pages: ["sys-home", "sys-teammates", "sys-inbox", "sys-skills"] },
  { id: "d1",  label: "D1 · 爆款数据",  pages: ["d1-home", "d1-rewrite", "d1-trends", "d1-attrib", "d1-hooks"] },
  { id: "d2",  label: "D2 · 选题洞察",  pages: ["d2-home", "d2-topic", "d2-cal", "d2-migrate"] },
  { id: "d3",  label: "D3 · 脚本创作",  pages: ["d3-editor", "d3-hooks", "d3-accounts", "d3-audit"] },
  { id: "d4",  label: "D4 · 素材召回",  pages: ["d4-home", "d4-gap", "d4-supply", "d4-upload"] },
  { id: "d5",  label: "D5 · 剪辑生产",  pages: ["d5-editor", "d5-cover"] },
  { id: "d6",  label: "D6 · 审核 · 发布", pages: ["d6-home", "d6-metrics"] },
  { id: "mem", label: "记忆层 · 钩子库 / 风格库 / 选题模板 / max / 表现指纹", pages: ["mem-hooks", "mem-style", "mem-topic", "mem-max", "mem-perf"], placeholder: true },
];

const TILE_W = 1100;
const TILE_H = 720;
const BAND_GAP = 60;
const BAND_HEADER_H = 50;
const TILE_GAP = 36;
const PAD_X = 60;

// compute layout (mutable so canvas can read coords for jump nav)
function computeLayout() {
  const layout = {}; // pageId → {x, y, w, h, bandId}
  const bandPositions = {}; // bandId → {y, h, label}
  let cursorY = REAL_STRIP.top + 60; // strip header + padding
  for (const b of BANDS) {
    bandPositions[b.id] = { y: cursorY, label: b.label, pageIds: b.pages };
    const headerY = cursorY;
    const tilesY = cursorY + BAND_HEADER_H;
    b.pages.forEach((pid, i) => {
      layout[pid] = {
        x: PAD_X + i * (TILE_W + TILE_GAP),
        y: tilesY,
        w: TILE_W,
        h: TILE_H,
        bandId: b.id,
        placeholder: !!b.placeholder,
      };
    });
    bandPositions[b.id].h = BAND_HEADER_H + TILE_H;
    cursorY = tilesY + TILE_H + BAND_GAP;
  }
  return { layout, bandPositions, totalH: cursorY };
}

const LAYOUT = computeLayout();

// ─── iframe tile · lazy mount on demand (default = skeleton until user clicks "load") ───
function RealTile({ p, x, y, w, h, placeholder, scale }) {
  const ref = rR(null);
  const [mounted, setMounted] = rS(false);

  // Listen for "mount this band" broadcasts so jump-to-band can warm a band lazily
  rE(() => {
    function onMsg(e) {
      const d = e.detail || {};
      if (d.bandId && d.bandId === p.lane) setMounted(true);
      if (d.pageId && d.pageId === p.id) setMounted(true);
      if (d.all) setMounted(true);
    }
    window.addEventListener("ov-mount-real", onMsg);
    return () => window.removeEventListener("ov-mount-real", onMsg);
  }, [p.lane, p.id]);

  const lane = p.lane;

  return (
    <div className={`rt rt-${lane}`} style={{ left: x, top: y, width: w, height: h }} ref={ref}>
      <div className="rt-bar">
        <span className="rt-dots"><span/><span/><span/></span>
        <span className="rt-domain-tag">{lane.toUpperCase()}</span>
        <span className="rt-title">{p.title}</span>
        <span className="rt-url">tripflow.app/#{p.route || p.id}</span>
        <button className="rt-open" onClick={(e) => {
          e.stopPropagation();
          window.open("TripFlow M2.html#" + (p.route || ""), "_blank");
        }}>open in M2 ↗</button>
      </div>
      <div className="rt-frame">
        {placeholder ? (
          <PlaceholderMem p={p}/>
        ) : mounted ? (
          <iframe
            src={"TripFlow M2.html#" + (p.route || "")}
            title={p.title}
            loading="lazy"
            style={{ width: "100%", height: "100%", border: 0, background: "#f7f7f5" }}
          />
        ) : (
          <div className="rt-skeleton">
            <div className="rt-skeleton-spinner" style={{ animationPlayState: "paused", borderTopColor: "var(--line-2)" }}/>
            <button
              className="rt-load-btn"
              onClick={(e) => { e.stopPropagation(); setMounted(true); }}
            >点击载入 M2 实例</button>
            <span className="rt-skeleton-hint">tripflow.app/#{p.route || p.id}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// memory layer pages: build a hi-fi placeholder card (M2 没有这些路由)
function PlaceholderMem({ p }) {
  const data = MEM_DATA[p.id] || {};
  return (
    <div className="rt-mem-page">
      <div className="rt-mem-header">
        <div>
          <div className="rt-mem-title">{p.title}</div>
          <div className="rt-mem-sub">{p.sub}</div>
        </div>
        <span className="rt-mem-badge">记忆层 · MEMORY</span>
      </div>
      <div className="rt-mem-stats">
        {(data.stats || []).map((s, i) => (
          <div key={i} className="rt-mem-stat">
            <div className="rt-mem-stat-val">{s.v}</div>
            <div className="rt-mem-stat-lab">{s.k}</div>
          </div>
        ))}
      </div>
      <div className="rt-mem-list-h">{data.listTitle}</div>
      <div className="rt-mem-list">
        {(data.list || []).map((row, i) => (
          <div key={i} className="rt-mem-row">
            <code className="rt-mem-id">{row.id}</code>
            <span className="rt-mem-name">{row.name}</span>
            <span className="rt-mem-meta">{row.meta}</span>
            <span className={`rt-mem-tag tag-${row.grade?.toLowerCase()}`}>{row.grade}</span>
          </div>
        ))}
      </div>
      <div className="rt-mem-footer">
        <span className="rt-mem-foot-lab">最近写入</span>
        <span className="rt-mem-foot-val">{data.lastWrite || "—"}</span>
        <span className="rt-mem-foot-lab">关联业务域</span>
        <span className="rt-mem-foot-val">{data.linked || "—"}</span>
      </div>
    </div>
  );
}

const MEM_DATA = {
  "mem-hooks": {
    stats: [{ k: "总条数", v: "324" }, { k: "S 级", v: "18" }, { k: "A 级", v: "76" }, { k: "近 7d 命中", v: "61.2%" }],
    listTitle: "TOP 20 钩子 · 按 hit_rate × 增速",
    list: [
      { id: "hk_023", name: "「夜卧 1 小时省 80€」数据型", meta: "意铁 · 47 命中", grade: "S" },
      { id: "hk_017", name: "「这班车我 5 年只坐过 1 次」反差型", meta: "英铁 · 38 命中", grade: "S" },
      { id: "hk_044", name: "「没人告诉你的 3 件事」清单型", meta: "通用 · 31 命中", grade: "A" },
      { id: "hk_052", name: "「我差点错过这班车」叙事型", meta: "意铁 · 24 命中", grade: "A" },
      { id: "hk_089", name: "「凌晨 4:50 的米兰」氛围型", meta: "意铁 · 19 命中", grade: "A" },
      { id: "hk_106", name: "「连乘 3 国 vs 1 张通票」对比型", meta: "通用 · 17 命中", grade: "A" },
    ],
    lastWrite: "+24h 数据回流 · hk_023 升 S",
    linked: "D1.attrib · D3.editor · D6.metrics",
  },
  "mem-style": {
    stats: [{ k: "账号数", v: "3" }, { k: "风格指纹", v: "已锁定" }, { k: "迭代次数", v: "v7" }],
    listTitle: "意铁账号 × 3 风格指纹",
    list: [
      { id: "acc_default", name: "默认 · 数据驱动", meta: "句长 18-26 / 数字密度 高 / emoji ✗", grade: "A" },
      { id: "acc_practical", name: "实用 · 操作 first", meta: "句长 12-20 / 步骤 3-5 / 表情 ✓", grade: "A" },
      { id: "acc_emotional", name: "文艺 · 氛围画面", meta: "句长 22-32 / 比喻 高 / 标点 多停顿", grade: "B" },
    ],
    lastWrite: "+24h 数据回流 · 默认账号风格 v6 → v7",
    linked: "D3.accounts · D5.subtitle",
  },
  "mem-topic": {
    stats: [{ k: "模板数", v: "47" }, { k: "活跃", v: "12" }, { k: "近 30d 复用", v: "23 次" }],
    listTitle: "高频选题模板 · 按复用率",
    list: [
      { id: "tpl_t3w", name: "T-3w 节假日窗口", meta: "黄金周 / 春节 / 五一 / 国庆", grade: "S" },
      { id: "tpl_diff", name: "反差类 · 「我以为/没想到」", meta: "通用骨架,可填任何路线", grade: "S" },
      { id: "tpl_guide", name: "攻略类 · 3 件事/5 个坑", meta: "信息密度高,完播稳定", grade: "A" },
      { id: "tpl_atmo", name: "氛围类 · 凌晨/深夜/小镇", meta: "情感高,商业转化弱", grade: "B" },
    ],
    lastWrite: "立项 t_002 → tpl_t3w 命中 +1",
    linked: "D2.home · D2.cal · D2.migrate",
  },
  "mem-max": {
    stats: [{ k: "总条数", v: "1247" }, { k: "已打标", v: "1158" }, { k: "max 偏好向量", v: "v12" }],
    listTitle: "近期入库素材 · 自动归类",
    list: [
      { id: "max_8a12f", name: "卧铺车厢内饰 · 4K · 30s", meta: "光线 暖 / 人物 ✗ / 场景 室内", grade: "A" },
      { id: "max_7c204", name: "凌晨米兰中央站月台", meta: "光线 冷 / 人物 ✓ / 场景 室外", grade: "S" },
      { id: "max_3b8e0", name: "Trenitalia 检票口", meta: "光线 中 / 人物 ✓ / 场景 室内", grade: "A" },
      { id: "max_9d44a", name: "靴子地图特写 + 路线动画", meta: "图形 / 旁白 ✗ / 字幕 ✓", grade: "A" },
    ],
    lastWrite: "I4.5 入库打标 · sup_417 6 镜位",
    linked: "D4.home · D5.editor · I4.5",
  },
  "mem-perf": {
    stats: [{ k: "矩阵维度", v: "钩子 × 平台 × 主题" }, { k: "样本", v: "412 条" }, { k: "更新频率", v: "+24h" }],
    listTitle: "近 7 日表现指纹 · TOP",
    list: [
      { id: "perf_001", name: "hk_023 × dy × 卧铺", meta: "完播 +18% · 转化 +24%", grade: "S" },
      { id: "perf_002", name: "hk_017 × xhs × 反差", meta: "收藏 +31% · 完播 +9%", grade: "S" },
      { id: "perf_003", name: "hk_044 × tt × 攻略", meta: "完播 +14% · 转评 +12%", grade: "A" },
      { id: "perf_004", name: "hk_052 × dy × 叙事", meta: "完播 +6% · 商业转化 -4%", grade: "B" },
    ],
    lastWrite: "+24h · 写入 hk_023 × dy × 卧铺 +1",
    linked: "D6.metrics · D1.hooks · D2.topic",
  },
};

// ─── strip header + band labels ───
function StripHeader() {
  return (
    <div className="rt-strip-header" style={{ left: 60, top: REAL_STRIP.top + 14, width: STAGE_W - 120 }}>
      <div className="rt-strip-title">
        <span className="rt-strip-badge">C</span>
        <b>30 个真实高保真页面 · M2 实例直连</b>
        <span className="rt-strip-sub">每个 tile 都是真正的 M2 React 组件 (1100×720),不是简化卡 · 75% 缩放下文字按钮清晰可读</span>
      </div>
      <div className="rt-strip-divider"/>
    </div>
  );
}

function BandLabel({ band, y }) {
  return (
    <div className={`rt-band-label rt-band-${band.id}`}
      style={{ left: 60, top: y, width: STAGE_W - 120 }}>
      <span className="rt-band-dot"/>
      <b>{band.label}</b>
      <span className="rt-band-count">{band.pages.length} 页</span>
      <span className="rt-band-line"/>
    </div>
  );
}

// ─── main ───
function RealStrip() {
  return (
    <>
      <div className="rt-strip-bg" style={{
        left: 0, top: REAL_STRIP.top, width: STAGE_W,
        height: LAYOUT.totalH - REAL_STRIP.top + 40,
      }}/>
      <StripHeader/>
      {BANDS.map(b => {
        const bandPos = LAYOUT.bandPositions[b.id];
        return <BandLabel key={b.id} band={b} y={bandPos.y}/>;
      })}
      {BANDS.flatMap(b => b.pages.map(pid => {
        const p = PAGES_BY_ID[pid];
        const lay = LAYOUT.layout[pid];
        if (!p || !lay) return null;
        return <RealTile key={pid} p={p} x={lay.x} y={lay.y} w={lay.w} h={lay.h} placeholder={lay.placeholder}/>;
      }))}
    </>
  );
}

// expose layout so canvas jump-nav can target band centers
window.OV_REAL_LAYOUT = LAYOUT;
window.OV_REAL_BANDS = BANDS;
window.OV_RealStrip = RealStrip;
})();
