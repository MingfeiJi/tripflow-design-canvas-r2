// m1/kp1-morning.jsx · KP1 早会简报(主控台默认首屏)
const { useState: useStateKP1 } = React;

function KP1Morning() {
  const [dark, setDark] = useStateKP1(false);
  return (
    <div className={"tf" + (dark ? " tf-dark" : "")} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active=""/>
        <div style={{ flex: 1, padding: 32, overflow: "auto", background: "var(--bg-primary)" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 6 }}>
            <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.01em" }}>早,璐璐</div>
            <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>· 09:00 · 周三 · 04 / 30</div>
            <div style={{ flex: 1 }}/>
            <button className="tf-icon-btn" onClick={() => setDark(!dark)}><Icon name={dark ? "sun" : "moon"} size={14}/></button>
          </div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 24 }}>昨夜跑了 3 个 Job · 1 项需要你看一眼</div>

          {/* P0 Push */}
          <div className="tf-push-p0" style={{ marginBottom: 20 }}>
            <div className="tf-push-tag">P0 PUSH</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: "var(--warning-fg)", marginBottom: 4 }}>昨天那条 TK ↑3.1× · 钩子 hk_023 升级 A → S</div>
              <div style={{ fontSize: 12, color: "var(--warning-fg)", opacity: 0.85 }}>我已起草 3 条延伸 · 预估 ROI 1.4x / 1.1x / 0.8x</div>
            </div>
            <Btn kind="warning" size="sm" iconRight={<Icon name="arrow-r" size={12}/>}>看 3 条</Btn>
          </div>

          {/* 3 metrics */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
            {[
              { num: 142, label: "新爆款 · D1", sub: "比上周 +23%", domain: "d1" },
              { num: 6,   label: "本周可做 · D2", sub: "fresh ≥7.0", domain: "d2" },
              { num: 3,   label: "高潜延伸 · D3", sub: "数据回流触发", domain: "d3" },
            ].map((m, i) => (
              <div key={i} className="tf-card-flat" style={{ padding: 16 }}>
                <div style={{ fontSize: 11, color: `var(--${m.domain}-line)`, fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontSize: 28, fontWeight: 500, fontFamily: "var(--font-mono)", lineHeight: 1.1 }}>{m.num}</div>
                <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 4 }}>{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Today's flow */}
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 12 }}>今日工作动线 · 13 节点</div>
          <div className="tf-card" style={{ padding: 14, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-tertiary)", flexWrap: "wrap" }}>
              {[
                {t:"09:00",l:"早会简报",d:"d1",done:true},{t:"09:02",l:"圈业务线",d:"d2",done:true},{t:"09:04",l:"浏览选题",d:"d2",done:true},
                {t:"09:08",l:"→ 写脚本",d:"d3",now:true},{t:"09:10",l:"脚本生成",d:"d3"},{t:"09:14",l:"调优 A/B",d:"d3"},
                {t:"09:18",l:"找素材",d:"d4"},{t:"09:22",l:"缺口决策",d:"d4"},{t:"09:24",l:"自动粗剪",d:"d5"},
                {t:"09:32",l:"工程微调",d:"d5"},{t:"09:38",l:"审核",d:"d6"},{t:"09:42",l:"排程",d:"d6"},{t:"+24h",l:"数据回流",d:"d1"}
              ].map((n, i) => (
                <React.Fragment key={i}>
                  <span style={{
                    padding: "4px 8px", borderRadius: 4,
                    background: n.now ? `var(--${n.d}-bg)` : (n.done ? "var(--bg-secondary)" : "transparent"),
                    color: n.now ? `var(--${n.d}-fg)` : (n.done ? "var(--text-secondary)" : "var(--text-tertiary)"),
                    border: n.now ? `0.5px solid var(--${n.d}-line)` : "0.5px solid transparent",
                    fontWeight: n.now ? 500 : 400,
                    opacity: n.done ? 0.6 : 1,
                  }}>{n.t} {n.l}</span>
                  {i < 12 && <span style={{ opacity: 0.3 }}>›</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Active jobs */}
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 12 }}>进行中 · 2 项</div>
          <div className="tf-vstack" style={{ gap: 8 }}>
            {[
              { d: "d3", id: "sc_45s_pov_v3", title: "凌晨 3 点的阿尔卑斯卧铺 · 脚本草稿", status: "已起 · 等审核" },
              { d: "d6", id: "job_a8c12f",    title: "维罗纳到威尼斯 · 黄昏 · 三平台排程",  status: "19:00 抖音 · 19:10 小红书 · 19:20 TK" },
            ].map((j,i) => (
              <div key={i} className="tf-card" style={{ padding: 12, display: "flex", alignItems: "center", gap: 12 }}>
                <Badge kind={j.d}>{j.d.toUpperCase()}</Badge>
                <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text-tertiary)" }}>{j.id}</span>
                <span style={{ flex: 1, fontSize: 13 }}>{j.title}</span>
                <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{j.status}</span>
                <Btn size="sm" kind="ghost" iconRight={<Icon name="chevron-r" size={11}/>}>打开</Btn>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
window.KP1Morning = KP1Morning;
