// m1/states-grids.jsx · I1.2 5 状态 + KP6 4 状态 紧凑网格

function I12States() {
  const states = [
    { name: "empty", desc: "首次进入 · 无链接", body: <Mini placeholder="粘贴链接 · 5s 看 q-score" hint="试试: v.douyin.com/iL2k7Yp/"/> },
    { name: "loading", desc: "抓取中 · ETA 4s", body: <Mini value="https://v.douyin.com/iL2k7Yp/" badge={<span style={{ fontSize: 10, color: "var(--info-fg)" }}><span className="tf-pulse-dot"/> 抓取 4s</span>}/> },
    { name: "normal", desc: "已抓取 · 3 候选", body: <Mini value="https://v.douyin.com/iL2k7Yp/" badge={<Badge kind="success">q 8.7</Badge>} cards={3}/> },
    { name: "error", desc: "抓不到 · 三级降级", body: <Mini value="https://v.douyin.com/iL2k7Yp/" warn="① 直抓失败 ② 14d 缓存命中 ③ 用降级数据"/> },
    { name: "timeout", desc: "超时 · 后台跑", body: <Mini value="https://v.douyin.com/iL2k7Yp/" warn="后台跑 · 完成会推送" cta="放后台"/> },
  ];
  return (
    <div className="tf" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "var(--bg-secondary)" }}>
      <div style={{ padding: "16px 24px", borderBottom: "0.5px solid var(--border-tertiary)", display: "flex", alignItems: "baseline", gap: 12 }}>
        <div style={{ fontSize: 16, fontWeight: 500 }}>I1.2 仿写候选 · 5 状态</div>
        <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>5 状态契约 · 同时呈现</div>
      </div>
      <div style={{ flex: 1, padding: 24, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "minmax(220px, auto)", gap: 16, overflow: "auto" }}>
        {states.map(s => (
          <div key={s.name} className="tf-card" style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Badge kind="neutral" style={{ fontFamily: "var(--font-mono)" }}>{s.name}</Badge>
              <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{s.desc}</span>
            </div>
            {s.body}
          </div>
        ))}
      </div>
    </div>
  );
}

function Mini({ placeholder, value, badge, cards, hint, warn, cta }) {
  return (
    <div className="tf-vstack" style={{ gap: 8, flex: 1 }}>
      <div className="tf-card-flat" style={{ padding: "8px 10px", display: "flex", alignItems: "center", gap: 8, fontSize: 11 }}>
        <Icon name="link" size={11} color="var(--text-tertiary)"/>
        <span style={{ flex: 1, fontFamily: "var(--font-mono)", color: value ? "var(--text-primary)" : "var(--text-tertiary)" }}>{value || placeholder}</span>
        {badge}
      </div>
      {hint && <div style={{ fontSize: 10, color: "var(--text-tertiary)" }}>{hint}</div>}
      {warn && <div style={{ fontSize: 10, color: "var(--info-fg)", padding: "6px 8px", background: "var(--info-bg)", borderRadius: 4, lineHeight: 1.5 }}>{warn}</div>}
      {cards && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginTop: 4 }}>
          {[0, 1, 2].map(i => (
            <div key={i} className="tf-card-flat" style={{ padding: 8, fontSize: 10, color: "var(--text-secondary)", lineHeight: 1.4 }}>
              <div style={{ fontWeight: 500, color: "var(--success-fg)", marginBottom: 2 }}>q {[8.2, 7.9, 7.5][i]}</div>
              <div>{["反差钩", "悬念钩", "数据钩"][i]}</div>
            </div>
          ))}
        </div>
      )}
      {cta && <Btn size="sm" kind="ghost" style={{ alignSelf: "flex-start", marginTop: "auto" }}>{cta}</Btn>}
    </div>
  );
}

function KP6States() {
  return (
    <div className="tf" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "var(--bg-secondary)" }}>
      <div style={{ padding: "16px 24px", borderBottom: "0.5px solid var(--border-tertiary)" }}>
        <div style={{ fontSize: 16, fontWeight: 500 }}>KP6 透明日志 · 4 状态</div>
        <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>idle · streaming · expanded · error+降级</div>
      </div>
      <div style={{ flex: 1, padding: 24, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, overflow: "auto" }}>
        <KPMini name="idle" desc="无任务 · 历史会话" lines={[
          { stage: "history", t: "08:42:11", msg: "Job j_512 完成 · 04:38 时长", color: "var(--text-tertiary)" },
          { stage: "history", t: "07:30:02", msg: "Job j_511 完成 · D2 选题更新", color: "var(--text-tertiary)" },
        ]}/>
        <KPMini name="streaming" desc="LLM 生成中 · 流式" lines={[
          { stage: "perceive", t: "09:08:02", msg: "user.click → 写脚本 t_002", color: "var(--text-secondary)" },
          { stage: "reason",   t: "09:08:02", msg: "intent C2.1 · 0.94", color: "var(--info-fg)" },
          { stage: "act/D3",   t: "09:08:02", msg: "gen_script(45s)", color: "var(--d3-line)" },
        ]} streaming/>
        <KPMini name="expanded" desc="某行展开 · 看 input/output" lines={[
          { stage: "act/D3", t: "09:08:02", msg: "gen_script(seg=5)", color: "var(--d3-line)", expanded: true },
          { stage: "observe", t: "09:08:18", msg: "draft.v0 emitted", color: "var(--text-secondary)" },
        ]}/>
        <KPMini name="error+降级" desc="抓不到 · 三级降级路径" lines={[
          { stage: "act/D1",   t: "02:14:08", msg: "fetch_viral(t=24h) · 0 hit", color: "var(--d1-line)" },
          { stage: "reason",   t: "02:14:09", msg: "降级 → t=14d", color: "var(--info-fg)" },
          { stage: "act/D1",   t: "02:14:11", msg: "fetch_viral(t=14d) · 1 hit · alt", color: "var(--d1-line)" },
          { stage: "audit",    t: "02:14:12", msg: "warn: 数据降级 · 标记 alt", color: "var(--warning-fg)" },
        ]}/>
      </div>
    </div>
  );
}

function KPMini({ name, desc, lines, streaming }) {
  return (
    <div className="tf-card" style={{ display: "flex", flexDirection: "column", overflow: "hidden", minHeight: 200 }}>
      <div style={{ padding: "10px 14px", borderBottom: "0.5px solid var(--border-tertiary)", display: "flex", alignItems: "center", gap: 8 }}>
        <Badge kind="neutral" style={{ fontFamily: "var(--font-mono)" }}>{name}</Badge>
        <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{desc}</span>
      </div>
      <div style={{ flex: 1, padding: "8px 0", fontFamily: "var(--font-mono)", fontSize: 11, lineHeight: 1.55 }}>
        {lines.map((l, i) => (
          <div key={i}>
            <div style={{ padding: "3px 14px", display: "flex", gap: 8, background: l.expanded ? "var(--bg-secondary)" : "transparent" }}>
              <span style={{ color: "var(--text-tertiary)" }}>{l.t}</span>
              <span style={{ color: l.color, fontWeight: 500, minWidth: 60 }}>{l.stage}</span>
              <span style={{ flex: 1, color: "var(--text-primary)" }}>{l.msg}</span>
            </div>
            {l.expanded && (
              <div style={{ padding: "6px 14px 10px 30px", fontSize: 10, color: "var(--text-secondary)", background: "var(--bg-secondary)", borderTop: "0.5px dashed var(--border-tertiary)" }}>
                <div style={{ color: "var(--text-tertiary)" }}>// input</div>
                <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>{`{ "topic": "t_002", "len": 45, "seg": 5 }`}</pre>
              </div>
            )}
          </div>
        ))}
        {streaming && <div style={{ padding: "3px 14px", color: "var(--text-tertiary)", display: "flex", alignItems: "center", gap: 6 }}><span className="tf-pulse-dot"/>生成中…</div>}
      </div>
    </div>
  );
}

window.I12States = I12States;
window.KP6States = KP6States;
