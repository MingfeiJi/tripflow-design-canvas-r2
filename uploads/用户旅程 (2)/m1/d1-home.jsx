// m1/d1-home.jsx · D1 爆款抓取主页
// Push P0 banner + 3×3 video grid + state cycler

const { useState: useStateD1 } = React;

function D1Home() {
  const [state, setState] = useStateD1("normal"); // empty / loading / normal / error / timeout
  const [dark, setDark] = useStateD1(false);
  const [filter, setFilter] = useStateD1("7d");

  return (
    <div className={"tf" + (dark ? " tf-dark" : "")} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active="D1"/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-primary)" }}>
          {/* Domain header */}
          <div className="tf-domain-head">
            <div className="tf-vstack">
              <div className="tf-domain-title">D1 爆款抓取</div>
              <div className="tf-domain-sub">142 条新 · 02:14 自动抓取 · 来源 抖音 / 小红书 / TK</div>
            </div>
            <div style={{ flex: 1 }}/>
            <div className="tf-chip-row">
              {["7d","14d","30d"].map(f => (
                <span key={f} className={"tf-chip" + (filter === f ? " tf-on" : "")} onClick={() => setFilter(f)}>{f}</span>
              ))}
            </div>
            <div style={{ width: 1, height: 16, background: "var(--border-tertiary)" }}/>
            <div className="tf-chip-row">
              <Chip on>意铁</Chip><Chip>英铁</Chip><Chip>美铁</Chip>
            </div>
            <div style={{ flex: 1 }}/>
            {/* State cycler */}
            <div className="tf-chip-row" style={{ border: "0.5px dashed var(--border-secondary)", padding: 3, borderRadius: 8, background: "var(--bg-secondary)" }}>
              {["normal","loading","empty","error","timeout"].map(s => (
                <span key={s} onClick={() => setState(s)}
                      className={"tf-chip" + (state === s ? " tf-on" : "")}
                      style={{ fontSize: 10 }}>{s}</span>
              ))}
            </div>
            <button className="tf-icon-btn" onClick={() => setDark(!dark)} title="切换暗色">
              <Icon name={dark ? "sun" : "moon"} size={14}/>
            </button>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflow: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>

            {state === "error" && <DegradeBanner kind="error"/>}
            {state === "timeout" && <DegradeBanner kind="timeout"/>}

            {state !== "empty" && state !== "error" && state !== "timeout" && <PushBanner state={state}/>}
            {(state === "error" || state === "timeout") && <PushBanner state="normal"/>}

            <SectionLabel>今日值得看 · 9 条</SectionLabel>

            {state === "empty" ? <EmptyState/> :
             state === "loading" ? <SkeletonGrid/> :
             <VideoGrid/>}

            <div style={{ height: 8 }}/>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return <div style={{ fontSize: 11, color: "var(--text-tertiary)", letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 500 }}>{children}</div>;
}

function PushBanner({ state }) {
  const items = [
    { rank: 1, title: "阿尔卑斯夜卧 · 凌晨 3 点的反差", q: 8.7, note: "仅小红书 1 篇 · 跨业务线机会" },
    { rank: 2, title: "米兰中央站 24 小时", q: 8.4, note: "趋势 ↑ 7d · 关键词暴涨" },
    { rank: 3, title: "5 欧穿越欧洲屋脊", q: 8.2, note: "钩子 hk_023 复用 · ROI 1.4×" },
  ];
  return (
    <div className="tf-push-p0">
      <div className="tf-push-tag">P0 PUSH</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--warning-fg)", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
          今日 3 条最值得看
          <span style={{ fontSize: 11, color: "var(--warning-fg)", opacity: 0.7, fontWeight: 400 }}>· 因为符合「业务线 + 钩子库 + 时段」三条策略</span>
        </div>
        <div className="tf-vstack" style={{ gap: 6 }}>
          {items.map(it => (
            <div key={it.rank} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--warning-fg)" }}>
              <span style={{ fontFamily: "var(--font-mono)", opacity: 0.6, width: 14 }}>{it.rank}.</span>
              <span style={{ flex: 1, fontWeight: 500 }}>{it.title}</span>
              <Badge kind="warning" style={{ background: "rgba(255,255,255,0.5)" }}>q {it.q}</Badge>
              <span style={{ opacity: 0.7, fontSize: 11 }}>{it.note}</span>
            </div>
          ))}
        </div>
      </div>
      <Btn kind="warning" size="sm" iconRight={<Icon name="arrow-r" size={12}/>}>全部看</Btn>
    </div>
  );
}

function DegradeBanner({ kind }) {
  const cfg = {
    error:   { msg: "实时源延迟",  detail: "已切到 14 天缓存 · 结果可能比平时少 10-15%" },
    timeout: { msg: "源平台延迟", detail: "已展示部分结果 · 后台继续中 · ETA 30s" },
  }[kind];
  return (
    <div style={{
      border: "0.5px solid var(--info-line)", background: "var(--info-bg)",
      borderRadius: "var(--r-md)", padding: "10px 14px",
      display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--info-fg)"
    }}>
      <Icon name="info" size={14}/>
      <span style={{ fontWeight: 500 }}>{cfg.msg}</span>
      <span style={{ opacity: 0.85 }}>· {cfg.detail}</span>
      <div style={{ flex: 1 }}/>
      <Btn size="sm" kind="ghost">手动重试</Btn>
      <Btn size="sm" kind="ghost">反馈</Btn>
    </div>
  );
}

const VIDEOS = [
  { q: 8.7, biz: "意铁", title: "凌晨 3 点的阿尔卑斯卧铺", who: "@eurail_diary", up: "↑ 3.2×", thumb: "linear-gradient(135deg,#1a3050 0%,#3d5a8a 60%,#9ab8d8 100%)" },
  { q: 8.4, biz: "意铁", title: "米兰中央站 24 小时", who: "@milan_local",  up: "↑ 2.8×", thumb: "linear-gradient(135deg,#3d2a1a 0%,#7a5a3a 60%,#d8b88a 100%)" },
  { q: 8.2, biz: "英铁", title: "5 欧穿越欧洲屋脊",   who: "@five_euro",    up: "↑ 2.4×", thumb: "linear-gradient(135deg,#0d2818 0%,#2a5a3a 60%,#8acba0 100%)" },
  { q: 7.9, biz: "意铁", title: "罗马 → 那不勒斯 90min", who: "@south_train", up: "↑ 1.9×", thumb: "linear-gradient(135deg,#3a1a1a 0%,#7a3a3a 60%,#d88a8a 100%)" },
  { q: 7.6, biz: "英铁", title: "苏格兰夜火车的窗外",  who: "@scotnight",   up: "↑ 1.7×", thumb: "linear-gradient(135deg,#1a1a3a 0%,#3a3a7a 60%,#8a8acb 100%)" },
  { q: 7.4, biz: "意铁", title: "维罗纳到威尼斯 · 黄昏", who: "@veneto_rail", up: "↑ 1.5×", thumb: "linear-gradient(135deg,#3a2a1a 0%,#a07050 60%,#f0c8a0 100%)" },
  { q: 7.1, biz: "美铁", title: "Coast Starlight 头等",  who: "@us_amtrak",   up: "↑ 1.3×", thumb: "linear-gradient(135deg,#1a3a3a 0%,#3a7a7a 60%,#8acbcb 100%)" },
  { q: 6.9, biz: "意铁", title: "意铁亲子 · 6 岁第一次",  who: "@small_eu",   up: "↑ 1.2×", thumb: "linear-gradient(135deg,#3a1a3a 0%,#7a3a7a 60%,#cb8acb 100%)" },
  { q: 6.7, biz: "英铁", title: "London Euston 早 6 点",  who: "@uk_dawn",    up: "↑ 1.1×", thumb: "linear-gradient(135deg,#2a2a2a 0%,#5a5a5a 60%,#a0a0a0 100%)" },
];

function VideoGrid() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
      {VIDEOS.map((v, i) => <VideoCard key={i} v={v} hover={i === 0}/>)}
    </div>
  );
}

function VideoCard({ v, hover }) {
  const bizCls = v.biz === "意铁" ? "d1" : v.biz === "英铁" ? "d2" : "d4";
  return (
    <div className="tf-card" style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ aspectRatio: "16/9", background: v.thumb, position: "relative" }}>
        <div style={{ position: "absolute", top: 8, left: 8, display: "flex", gap: 4 }}>
          <Badge kind="neutral" style={{ background: "rgba(0,0,0,0.55)", color: "white", border: "none", backdropFilter: "blur(4px)" }}>q {v.q}</Badge>
          <Badge kind={bizCls} style={{ background: `var(--${bizCls}-bg)` }}>{v.biz}</Badge>
        </div>
        <div style={{ position: "absolute", bottom: 8, right: 8, fontSize: 10, color: "white", opacity: 0.85, fontFamily: "var(--font-mono)" }}>00:42</div>
      </div>
      <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.35, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{v.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "var(--text-tertiary)" }}>
          <span>{v.who}</span><span>·</span><span>24h</span>
          <div style={{ flex: 1 }}/>
          <span style={{ color: "var(--success-fg)", fontWeight: 500 }}>{v.up}</span>
        </div>
        {hover && (
          <div style={{ display: "flex", gap: 4, marginTop: 6, paddingTop: 8, borderTop: "0.5px solid var(--border-tertiary)" }}>
            <Btn size="sm" kind="primary" iconRight={<Icon name="arrow-ur" size={11}/>}>写仿写</Btn>
            <Btn size="sm">归因</Btn>
            <Btn size="sm" kind="ghost"><Icon name="tag" size={12}/></Btn>
          </div>
        )}
      </div>
    </div>
  );
}

function SkeletonGrid() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="tf-card" style={{ display: "flex", flexDirection: "column" }}>
          <div className="tf-skel" style={{ aspectRatio: "16/9", borderRadius: 0 }}/>
          <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 6 }}>
            <div className="tf-skel" style={{ height: 12, width: "85%" }}/>
            <div className="tf-skel" style={{ height: 12, width: "60%" }}/>
            <div className="tf-skel" style={{ height: 10, width: "40%", marginTop: 4 }}/>
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="tf-card" style={{ padding: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ width: 40, height: 40, borderRadius: 8, background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-tertiary)" }}>
        <Icon name="search" size={18}/>
      </div>
      <div style={{ fontSize: 14, fontWeight: 500 }}>今天还没抓到爆款</div>
      <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>通常 09:00 后会刷新 · 你也可以试试这些</div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <Btn size="sm" kind="primary">立即触发抓取</Btn>
        <Btn size="sm">看历史 7 天</Btn>
        <Btn size="sm" kind="ghost">切到 D2 选题</Btn>
      </div>
    </div>
  );
}

window.D1Home = D1Home;
