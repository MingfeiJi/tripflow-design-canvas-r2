// m1/d1-attribution.jsx · D1 归因详情页
const { useState: useStateD1A } = React;

function D1Attribution() {
  const [dark, setDark] = useStateD1A(false);
  return (
    <div className={"tf" + (dark ? " tf-dark" : "")} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active="D1"/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-primary)" }}>
          <div className="tf-domain-head">
            <div className="tf-vstack">
              <div style={{ fontSize: 11, color: "var(--text-tertiary)", display: "flex", alignItems: "center", gap: 4 }}>
                <span>D1 爆款抓取</span><Icon name="chevron-r" size={10}/>
                <span>归因</span><Icon name="chevron-r" size={10}/>
                <span style={{ color: "var(--text-secondary)" }}>凌晨 3 点的阿尔卑斯卧铺</span>
              </div>
              <div className="tf-domain-title">为什么这条 ↑3.2× · q-score 8.7</div>
            </div>
            <div style={{ flex: 1 }}/>
            <Btn size="sm" kind="ghost">原视频</Btn>
            <Btn size="sm" kind="primary" iconRight={<Icon name="arrow-ur" size={11}/>}>送 I1.2 仿写</Btn>
            <button className="tf-icon-btn" onClick={() => setDark(!dark)}><Icon name={dark ? "sun" : "moon"} size={14}/></button>
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: 24, display: "grid", gridTemplateColumns: "320px 1fr", gap: 20 }}>
            <div className="tf-vstack" style={{ gap: 16 }}>
              <div className="tf-card" style={{ overflow: "hidden" }}>
                <div style={{ aspectRatio: "9/16", background: "linear-gradient(135deg,#1a3050 0%,#3d5a8a 60%,#9ab8d8 100%)", position: "relative" }}>
                  <div style={{ position: "absolute", top: 8, left: 8, display: "flex", gap: 4 }}>
                    <Badge kind="neutral" style={{ background: "rgba(0,0,0,0.55)", color: "white", border: "none" }}>q 8.7</Badge>
                    <Badge kind="d1">意铁</Badge>
                  </div>
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 12, background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>
                    <div style={{ fontSize: 12, color: "white", opacity: 0.9 }}>@eurail_diary</div>
                    <div style={{ fontSize: 13, color: "white", fontWeight: 500, marginTop: 2 }}>凌晨 3 点的阿尔卑斯卧铺</div>
                  </div>
                </div>
                <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 6, fontSize: 12 }}>
                  <D1ARow label="发布" value="24h 前 · 04:18"/>
                  <D1ARow label="平台" value="抖音"/>
                  <D1ARow label="时长" value="00:42"/>
                  <D1ARow label="互动" value="赞 28.4w · 评 2.3w"/>
                  <D1ARow label="↑ 倍率" value={<span style={{ color: "var(--success-fg)", fontWeight: 500 }}>3.2× · 同号 30 天均值</span>}/>
                </div>
              </div>
            </div>
            <div className="tf-vstack" style={{ gap: 16, minWidth: 0 }}>
              <QScoreBreakdown/>
              <ReasonStack/>
              <HookCandidates/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function D1ARow({ label, value }) {
  return <div style={{ display: "flex", gap: 8 }}><span style={{ color: "var(--text-tertiary)", width: 50, flexShrink: 0 }}>{label}</span><span style={{ color: "var(--text-secondary)", flex: 1 }}>{value}</span></div>;
}

function QScoreBreakdown() {
  const dims = [
    { label: "新颖度", v: 9.2, w: 0.35, hint: "全网 14d 仅 1 条相似" },
    { label: "钩子强度", v: 8.5, w: 0.30, hint: "0-3s 反差 · hk_023" },
    { label: "业务相关", v: 8.8, w: 0.20, hint: "意铁卧铺 90% 命中" },
    { label: "可仿写", v: 7.1, w: 0.15, hint: "夜景素材库存 12 个" },
  ];
  return (
    <div className="tf-card" style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>q-score 拆解</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span style={{ fontSize: 24, fontWeight: 500, fontFamily: "var(--font-mono)", color: "var(--success-fg)" }}>8.7</span>
          <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>/ 10 · 阈值 7.0</span>
        </div>
      </div>
      <div className="tf-vstack" style={{ gap: 10 }}>
        {dims.map(d => (
          <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 70, fontSize: 11, color: "var(--text-secondary)" }}>{d.label}</div>
            <div style={{ flex: 1, height: 6, background: "var(--bg-secondary)", borderRadius: 3, overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, width: (d.v * 10) + "%", background: "var(--success-line)" }}/>
              <div style={{ position: "absolute", top: 0, bottom: 0, left: "70%", width: 1, background: "var(--text-tertiary)", opacity: 0.4 }}/>
            </div>
            <div style={{ width: 36, fontSize: 12, fontFamily: "var(--font-mono)", textAlign: "right", fontWeight: 500 }}>{d.v}</div>
            <div style={{ width: 36, fontSize: 10, color: "var(--text-tertiary)", textAlign: "right", fontFamily: "var(--font-mono)" }}>×{d.w}</div>
            <div style={{ width: 180, fontSize: 11, color: "var(--text-tertiary)" }}>{d.hint}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReasonStack() {
  const r = [
    { tag: "时段", body: "凌晨 4:18 发布 · 算法低谷期更宽容" },
    { tag: "反差", body: "「凌晨 3 点」+ 卧铺日常 · 预期错位" },
    { tag: "业务线", body: "意铁卧铺 · 7d 爆款 4 条同主题" },
    { tag: "稀缺", body: "全网 14d 仅 1 条 · 跨业务线机会" },
  ];
  return (
    <div className="tf-card" style={{ padding: 16 }}>
      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>为什么爆 · 4 条理由</div>
      <div className="tf-vstack" style={{ gap: 10 }}>
        {r.map((x, i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <div style={{ flexShrink: 0, width: 16, height: 16, borderRadius: 4, background: "var(--success-bg)", color: "var(--success-fg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600 }}>{i + 1}</div>
            <Badge kind="neutral" style={{ flexShrink: 0 }}>{x.tag}</Badge>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.55 }}>{x.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HookCandidates() {
  const h = [
    { id: "hk_023", line: "凌晨 3 点的车厢里,只有我醒着 ——", style: "反差", roi: "1.4×", best: true },
    { id: "hk_007", line: "今晚我花 ¥2400 睡了 8 小时", style: "数据", roi: "1.1×" },
    { id: "hk_041", line: "你猜哪一段是真的", style: "悬念", roi: "0.8×" },
  ];
  return (
    <div className="tf-card" style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>钩子库匹配 · 3 候选</div>
        <Btn size="sm" kind="ghost">看 24 条</Btn>
      </div>
      <div className="tf-vstack" style={{ gap: 8 }}>
        {h.map(x => (
          <div key={x.id} style={{ padding: 10, borderRadius: 6, border: x.best ? "1px solid var(--d3-line)" : "0.5px solid var(--border-tertiary)", background: x.best ? "var(--d3-bg)" : "var(--bg-primary)", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-tertiary)" }}>{x.id}</span>
            <Badge kind="neutral">{x.style}</Badge>
            <span style={{ fontSize: 12, flex: 1, fontWeight: x.best ? 500 : 400 }}>{x.line}</span>
            <span style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{x.roi}</span>
            {x.best && <Badge kind="d3">推荐</Badge>}
          </div>
        ))}
      </div>
    </div>
  );
}

window.D1Attribution = D1Attribution;
