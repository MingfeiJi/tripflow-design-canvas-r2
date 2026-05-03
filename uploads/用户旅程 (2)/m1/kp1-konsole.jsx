// m1/kp1-konsole.jsx · KP1 主控台 早会简报(09:00 默认首屏)

const { useState: useStateKP1 } = React;

function KP1Konsole() {
  const [dark, setDark] = useStateKP1(false);
  return (
    <div className={"tf" + (dark ? " tf-dark" : "")} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active=""/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-primary)" }}>
          <div className="tf-domain-head">
            <div className="tf-vstack">
              <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 2 }}>主控台 · 09:00 早会简报</div>
              <div className="tf-domain-title">早安 · 璐璐</div>
            </div>
            <div style={{ flex: 1 }}/>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>
              Mon · Apr 30 · 09:00:14
            </div>
            <button className="tf-icon-btn" onClick={() => setDark(!dark)}>
              <Icon name={dark ? "sun" : "moon"} size={14}/>
            </button>
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
            {/* P0 唯一橙色 */}
            <div className="tf-push-p0">
              <div className="tf-push-tag">P0 PUSH</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 500, color: "var(--warning-fg)", marginBottom: 6 }}>
                  昨天那条 TK ↑3.1× · 钩子 hk_023 升级 A → S · 我已起草 3 条延伸
                </div>
                <div style={{ fontSize: 12, color: "var(--warning-fg)", opacity: 0.85 }}>
                  数据回流 +24h · 30min 内推送 · 选 1 条进 D3 写脚本
                </div>
              </div>
              <Btn kind="warning" size="md" iconRight={<Icon name="arrow-r" size={12}/>}>看 3 条延伸</Btn>
            </div>

            {/* 3 数字卡 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              <MetricCard num="142" label="今日爆款" delta="+23% vs 上周" target="D1" desc="142 比上周 +23% · 业务线阈值 80" />
              <MetricCard num="6"   label="本周可做选题" delta="P0 · 1 条" target="D2" desc="Fresh ≥8.5 · 1 条够格 P0" />
              <MetricCard num="3"   label="待发布" delta="今晚 19:00" target="D6" desc="错峰 · 抖音 19:00 / 小红书 19:10 / TK 19:20" />
            </div>

            {/* 今日动线 */}
            <div className="tf-card" style={{ padding: 16 }}>
              <div style={{ fontSize: 11, color: "var(--text-tertiary)", letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 500, marginBottom: 12 }}>今日动线 · 13 节点</div>
              <FlowTimeline/>
            </div>

            {/* 4 信号 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
              <Signal kind="d1" label="爆款抓取" main="142" sub="今日新增" hint="↑23% vs 上周"/>
              <Signal kind="d2" label="选题热度" main="12" sub="值得看" hint="↑12% vs 上周"/>
              <Signal kind="d4" label="素材缺口" main="2" sub="硬缺口" hint="项目 sc_45s_pov_v3"/>
              <Signal kind="d6" label="数据回流" main="3" sub="过去 24h" hint="1 条 ↑3×"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ num, label, delta, target, desc }) {
  return (
    <div className="tf-card-flat" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 4, position: "relative" }}>
      <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={{ fontSize: 28, fontWeight: 500, fontFamily: "var(--font-mono)", letterSpacing: "-0.02em", lineHeight: 1.1 }}>{num}</div>
        <div style={{ fontSize: 11, color: "var(--success-fg)" }}>{delta}</div>
      </div>
      <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 4 }}>{desc}</div>
      <div style={{ position: "absolute", top: 12, right: 12 }}>
        <Badge kind={target.toLowerCase()}>{target}</Badge>
      </div>
    </div>
  );
}

function Signal({ kind, label, main, sub, hint }) {
  return (
    <div className="tf-card" style={{ padding: 12, display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: `var(--${kind}-line)` }}/>
        <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{label}</span>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 18, fontWeight: 500, fontFamily: "var(--font-mono)" }}>{main}</span>
        <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>{sub}</span>
      </div>
      <div style={{ fontSize: 10, color: "var(--text-tertiary)" }}>{hint}</div>
    </div>
  );
}

function FlowTimeline() {
  const nodes = [
    { t: "09:00", label: "早会简报", domain: "*", done: true },
    { t: "09:02", label: "圈定业务线", domain: "d2", done: true },
    { t: "09:04", label: "浏览选题 ×6", domain: "d2", done: true },
    { t: "09:08", label: "→ 写脚本", domain: "d3", done: false, current: true },
    { t: "09:10", label: "脚本生成", domain: "d3", done: false },
    { t: "09:14", label: "A/B 钩子", domain: "d3", done: false },
    { t: "09:18", label: "→ 找素材", domain: "d4", done: false },
    { t: "09:22", label: "缺口决策", domain: "d4", done: false, decision: true },
    { t: "09:24", label: "→ 自动粗剪", domain: "d5", done: false },
    { t: "09:32", label: "Max 微调", domain: "d5", done: false },
    { t: "09:38", label: "审核 + 文案", domain: "d6", done: false },
    { t: "09:42", label: "排程发布", domain: "d6", done: false },
    { t: "+24h", label: "数据回流", domain: "d1", done: false, push: true },
  ];
  return (
    <div style={{ display: "flex", alignItems: "stretch", gap: 0, overflowX: "auto" }}>
      {nodes.map((n, i) => (
        <React.Fragment key={i}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 78 }}>
            <div style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{n.t}</div>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: n.done ? `var(--${n.domain === "*" ? "success" : n.domain}-bg)` :
                          n.current ? `var(--${n.domain}-bg)` :
                          n.decision ? "var(--warning-bg)" :
                          n.push ? "var(--warning-bg)" :
                          "var(--bg-secondary)",
              border: n.current ? `2px solid var(--${n.domain}-line)` :
                      n.decision ? "2px dashed var(--warning-line)" :
                      "0.5px solid var(--border-tertiary)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: n.done ? "var(--success-fg)" :
                     n.current ? `var(--${n.domain}-fg)` :
                     n.decision ? "var(--warning-fg)" :
                     "var(--text-tertiary)",
            }}>
              {n.done ? <Icon name="check" size={11}/> :
               n.current ? <span className="tf-pulse-dot"/> :
               n.decision ? <Icon name="alert" size={11}/> :
               n.push ? <Icon name="bell" size={11}/> :
               <span style={{ fontSize: 10, fontFamily: "var(--font-mono)" }}>{i + 1}</span>}
            </div>
            <div style={{ fontSize: 10, color: n.current ? `var(--${n.domain}-fg)` : "var(--text-secondary)", fontWeight: n.current ? 500 : 400, textAlign: "center", maxWidth: 70, lineHeight: 1.3 }}>{n.label}</div>
          </div>
          {i < nodes.length - 1 && <div style={{ flex: 1, alignSelf: "center", marginTop: 14, height: 0.5, background: "var(--border-tertiary)", minWidth: 0 }}/>}
        </React.Fragment>
      ))}
    </div>
  );
}

window.KP1Konsole = KP1Konsole;
