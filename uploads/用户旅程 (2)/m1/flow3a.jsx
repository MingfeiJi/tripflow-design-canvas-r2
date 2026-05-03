// m1/flow3.jsx · Flow 3 · D4 素材决策完整链路

const { useState: useStateF3 } = React;

// === F3-S1 · D4 召回页 ===
function D4Recall() {
  const [dark, setDark] = useStateF3(false);
  return (
    <div className={"tf" + (dark ? " tf-dark" : "")} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active="D4"/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-primary)" }}>
          <div className="tf-domain-head">
            <div className="tf-vstack">
              <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>D4 素材库 · 为「凌晨 3 点的阿尔卑斯卧铺」召回</div>
              <div className="tf-domain-title">召回 32 条 · 5 段镜位 · 缺口 2 段</div>
            </div>
            <div style={{ flex: 1 }}/>
            <Btn size="sm" kind="ghost"><Icon name="search" size={11}/>语义搜</Btn>
            <Btn size="sm" kind="primary">送入剪辑</Btn>
            <button className="tf-icon-btn" onClick={() => setDark(!dark)}><Icon name={dark ? "sun" : "moon"} size={14}/></button>
          </div>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "240px 1fr", overflow: "hidden" }}>
            {/* Left: shot-list */}
            <div style={{ borderRight: "0.5px solid var(--border-tertiary)", padding: 16, overflow: "auto" }}>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 10 }}>5 段镜位</div>
              <div className="tf-vstack" style={{ gap: 6 }}>
                {[
                  { id: "S1", t: "0-3s 钩子 · 凌晨车厢", n: 8, ok: true },
                  { id: "S2", t: "3-15s 反差 · 窗外阿尔卑斯", n: 12, ok: true, active: true },
                  { id: "S3", t: "15-30s 故事 · 6 岁女儿", n: 0, ok: false, gap: true },
                  { id: "S4", t: "30-40s CTA · 评论区", n: 6, ok: true },
                  { id: "S5", t: "40-45s 结 · 路线图", n: 0, ok: false, gap: true },
                ].map(s => (
                  <div key={s.id} style={{
                    padding: "8px 10px", borderRadius: 6, fontSize: 11,
                    background: s.active ? "var(--d4-bg)" : "transparent",
                    border: s.active ? "1px solid var(--d4-line)" : "0.5px solid transparent",
                    cursor: "default",
                    display: "flex", flexDirection: "column", gap: 4,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontWeight: 500, color: s.gap ? "var(--warning-fg)" : "var(--text-secondary)" }}>{s.id}</span>
                      <span style={{ flex: 1, fontWeight: s.active ? 500 : 400 }}>{s.t}</span>
                      {s.gap ? <Badge kind="warning">缺</Badge> : <span style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{s.n}</span>}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, padding: 10, background: "var(--warning-bg)", borderRadius: 6, fontSize: 11, color: "var(--warning-fg)", lineHeight: 1.5 }}>
                <div style={{ fontWeight: 500, marginBottom: 4 }}>⚠ 2 段缺口</div>
                <div>S3 · 亲子镜位 0 命中</div>
                <div>S5 · 路线图未生成</div>
                <Btn size="sm" kind="warning" style={{ marginTop: 8 }}>看决策建议</Btn>
              </div>
            </div>
            {/* Right: shot grid */}
            <div style={{ padding: 16, overflow: "auto" }}>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 10 }}>S2 · 12 条 · 按 q-fit 排序</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
                  <ShotCell key={i} idx={i}/>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShotCell({ idx }) {
  const grads = [
    "linear-gradient(135deg,#1a3050,#9ab8d8)", "linear-gradient(135deg,#2a1a3a,#cb8acb)",
    "linear-gradient(135deg,#3a2a1a,#f0c8a0)", "linear-gradient(135deg,#1a3a2a,#8acba8)",
    "linear-gradient(135deg,#3a1a1a,#d88a8a)", "linear-gradient(135deg,#1a3a3a,#8acbcb)",
  ];
  const fit = [9.2, 8.7, 8.4, 8.1, 7.9, 7.6, 7.3, 7.0, 6.8, 6.5, 6.2, 5.9][idx];
  const flag = idx === 7 ? "alt" : idx === 11 ? "old" : null;
  return (
    <div className="tf-card" style={{ overflow: "hidden", cursor: "default" }}>
      <div style={{ aspectRatio: "9/16", background: grads[idx % 6], position: "relative" }}>
        <div style={{ position: "absolute", top: 6, left: 6 }}>
          <Badge kind="neutral" style={{ background: "rgba(0,0,0,0.55)", color: "white", border: "none", fontSize: 9 }}>fit {fit}</Badge>
        </div>
        {flag && <div style={{ position: "absolute", top: 6, right: 6 }}><Badge kind="warning" style={{ fontSize: 9 }}>{flag}</Badge></div>}
        <div style={{ position: "absolute", bottom: 4, left: 6, right: 6, fontSize: 9, color: "white", opacity: 0.85, fontFamily: "var(--font-mono)" }}>v_{8000 + idx}</div>
      </div>
    </div>
  );
}

// === F3-S2 · KP3 决策 modal ===
function KP3DecisionModal() {
  return (
    <div className="tf" style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", background: "var(--bg-secondary)" }}>
      {/* faint behind */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.35, pointerEvents: "none" }}>
        <Topbar/>
        <div style={{ display: "flex" }}>
          <Sidebar active="D4"/>
        </div>
      </div>
      {/* modal scrim */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="tf-card" style={{ width: 720, maxHeight: "92%", display: "flex", flexDirection: "column", boxShadow: "0 24px 64px rgba(0,0,0,0.25)", border: "1px solid var(--border-secondary)" }}>
          <div style={{ padding: "14px 20px", borderBottom: "0.5px solid var(--border-tertiary)", display: "flex", alignItems: "center", gap: 10 }}>
            <Icon name="alert" size={14}/>
            <span style={{ fontSize: 13, fontWeight: 500 }}>KP3 决策 · S3 亲子镜位缺口</span>
            <Badge kind="warning">需要你 · 30s</Badge>
            <div style={{ flex: 1 }}/>
            <span className="tf-kbd">⎋ 关</span>
          </div>
          <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14, overflow: "auto" }}>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.55 }}>
              脚本 S3「6 岁女儿在窗边」需要亲子镜位,D4 召回 0 命中。我已生成 3 个选项,按 ROI 排序,你 30 秒决定:
            </div>
            <KP3Option k="A" title="用 14 天前的库存近似镜" sub="意铁亲子 v_5821 · fit 6.4 · 标记 alt"
              pro={["5 分钟出片", "0 风险"]} con={["alt 在透明日志会标记", "ROI 略降 0.9×"]} eta="5min" roi="0.9×"/>
            <KP3Option k="B" title="申请补采 · 派 D4 抓 6 条" sub="预算 ¥120 · 24h 内回 · 同业务线"
              pro={["未来 30 天可复用", "ROI 1.1× 预估"]} con={["今天发不了", "需 ¥120"]} eta="24h" roi="1.1×"/>
            <KP3Option k="C" title="改脚本 · 删 S3 段" sub="送回 D3 重生成 4 段版本"
              pro={["立即可发", "0 成本"]} con={["完播率 -8%", "钩子结构变弱"]} eta="即时" roi="0.7×" highlight/>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", lineHeight: 1.55, paddingTop: 6, borderTop: "0.5px dashed var(--border-tertiary)" }}>
              我的推荐 · <strong style={{ color: "var(--text-primary)" }}>选 B</strong>。理由:今晚不发也能等明天,这个钩子库未来 30 天预估能复用 4 次。但如果你今晚必须发,选 A 是兜底。
            </div>
          </div>
          <div style={{ padding: "12px 20px", borderTop: "0.5px solid var(--border-tertiary)", display: "flex", gap: 8, alignItems: "center" }}>
            <Btn kind="ghost">看 D4 详情</Btn>
            <div style={{ flex: 1 }}/>
            <Btn>选 A · 立即</Btn>
            <Btn kind="primary">选 B · 推荐</Btn>
            <Btn kind="ghost">选 C · 改脚本</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function KP3Option({ k, title, sub, pro, con, eta, roi, highlight }) {
  return (
    <div style={{
      padding: 14, borderRadius: 8,
      border: highlight ? "1px solid var(--d3-line)" : "0.5px solid var(--border-tertiary)",
      background: highlight ? "var(--d3-bg)" : "var(--bg-primary)",
      display: "flex", gap: 12,
    }}>
      <div style={{ width: 28, height: 28, borderRadius: 6, background: "var(--text-primary)", color: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontFamily: "var(--font-mono)", fontSize: 13, flexShrink: 0 }}>{k}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
          <span style={{ fontSize: 13, fontWeight: 500 }}>{title}</span>
          <div style={{ flex: 1 }}/>
          <Badge kind="neutral" style={{ fontFamily: "var(--font-mono)" }}>ETA {eta}</Badge>
          <Badge kind={roi.startsWith("1") ? "success" : "warning"} style={{ fontFamily: "var(--font-mono)" }}>ROI {roi}</Badge>
        </div>
        <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 8 }}>{sub}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 11 }}>
          <div>
            <div style={{ color: "var(--success-fg)", fontWeight: 500, marginBottom: 2 }}>+ Pro</div>
            <ul style={{ margin: 0, padding: "0 0 0 14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {pro.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
          <div>
            <div style={{ color: "var(--warning-fg)", fontWeight: 500, marginBottom: 2 }}>− Con</div>
            <ul style={{ margin: 0, padding: "0 0 0 14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {con.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

window.D4Recall = D4Recall;
window.KP3DecisionModal = KP3DecisionModal;
