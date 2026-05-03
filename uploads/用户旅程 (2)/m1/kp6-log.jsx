// m1/kp6-log.jsx · KP6 透明日志抽屉

const { useState: useStateKP6, useEffect: useEffectKP6, useRef: useRefKP6 } = React;

const STAGE_COLOR = {
  perceive: "var(--text-tertiary)",
  reason:   "var(--info-fg)",
  "act/D1": "var(--d1-line)",
  "act/D2": "var(--d2-line)",
  "act/D3": "var(--d3-line)",
  "act/D4": "var(--d4-line)",
  observe:  "var(--text-secondary)",
  audit:    "var(--success-fg)",
  emit:     "var(--success-fg)",
};

const LOG_LINES = [
  { t: "09:08:02.140", stage: "perceive",  msg: "user.click → [→ 写脚本] · topic_id=t_002" },
  { t: "09:08:02.151", stage: "reason",    msg: "intent.classify ↳ C2.1 (Topic→Script) · 置信 0.94" },
  { t: "09:08:02.158", stage: "reason",    msg: "plan ↳ D2.fetch_topic → D3.knowledge_search → D3.gen_script → D3.audit" },
  { t: "09:08:02.162", stage: "act/D2",    msg: "get_topic_lb(t_002) ↳ ok 38ms" },
  { t: "09:08:02.205", stage: "observe",   msg: "topic loaded · 4 维归因完整 · fresh 8.7" },
  { t: "09:08:02.214", stage: "act/D3",    msg: "knowledge_search ↳ 5 hits (wiki/scripts/45s_pov, wiki/hooks/it_family ...)" },
  { t: "09:08:02.380", stage: "observe",   msg: "5 hits · top 3 cosine ≥0.82" },
  { t: "09:08:02.395", stage: "act/D3",    msg: "get_hooks(kind=*, biz=意铁) ↳ 12 candidates · ROI ≥0.9×" },
  { t: "09:08:02.512", stage: "act/D3",    msg: "gen_script(seg=5, len=45s) · LLM streaming",            eta: 18, pulse: true },
  { t: "09:08:18.840", stage: "observe",   msg: "draft.v0 emitted · 5 段完整 · 1132 tokens" },
  { t: "09:08:18.852", stage: "act/D3",    msg: "score_5dim ↳ 钩子 8.2 / 结构 7.8 / 节奏 8.5 / 信息 7.5 / 情感 8.0" },
  { t: "09:08:18.910", stage: "audit",     msg: "audit_script(strict) ↳ pass · 0 reject · 1 warn",       warn: true },
  { t: "09:08:18.912", stage: "audit",     msg: "  warn: 段 ② 「全意大利唯一」可能触夸大 · 建议 2 条" },
  { t: "09:08:18.945", stage: "emit",      msg: "Script sc_45s_pov_v3 → D3.input · Bridge 已飞入" },
];

function KP6Log() {
  const [streamCount, setStreamCount] = useStateKP6(LOG_LINES.length);
  const [dark, setDark] = useStateKP6(false);
  const [expanded, setExpanded] = useStateKP6(8); // index of expanded line
  const [streaming, setStreaming] = useStateKP6(false);
  const scrollRef = useRefKP6(null);

  // Stream simulation
  useEffectKP6(() => {
    if (!streaming) return;
    setStreamCount(2);
    let i = 2;
    const id = setInterval(() => {
      i++;
      setStreamCount(i);
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      if (i >= LOG_LINES.length) {
        setStreaming(false);
        clearInterval(id);
      }
    }, 380);
    return () => clearInterval(id);
  }, [streaming]);

  return (
    <div className={"tf" + (dark ? " tf-dark" : "")} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "var(--bg-secondary)" }}>
      {/* Stand-in main area · D3 editor preview behind */}
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0, position: "relative" }}>
        <Sidebar active="D1"/>

        {/* Faint behind-context · D3 editor */}
        <div style={{ flex: 1, padding: 24, opacity: 0.35, pointerEvents: "none", overflow: "hidden" }}>
          <div className="tf-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 8 }}>← 来自 D2 · 选题 t_002 · 凌晨 3 点的阿尔卑斯卧铺</div>
            <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 12 }}>脚本 sc_45s_pov_v3</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {["① 开头(0-3s)", "② 钩(3-15s)", "③ 正文(15-30s)", "④ CTA(30-40s)", "⑤ 结(40-45s)"].map((s,i) => (
                <div key={i} style={{ padding: 10, background: "var(--bg-secondary)", borderRadius: 6, fontSize: 12 }}>{s}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer */}
        <div style={{ width: 460, flexShrink: 0, background: "var(--bg-primary)", borderLeft: "0.5px solid var(--border-tertiary)", display: "flex", flexDirection: "column", boxShadow: "rgba(0,0,0,0.04) -2px 0 0" }}>
          {/* Drawer header */}
          <div style={{ padding: "12px 16px", borderBottom: "0.5px solid var(--border-tertiary)", display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="log" size={14}/>
              <span style={{ fontSize: 13, fontWeight: 500 }}>透明日志</span>
              <span style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>session sx_a8c12f</span>
              <div style={{ flex: 1 }}/>
              <span className="tf-kbd">⌘\</span>
              <button className="tf-icon-btn" onClick={() => setDark(!dark)}><Icon name={dark ? "sun" : "moon"} size={13}/></button>
              <button className="tf-icon-btn"><Icon name="x" size={13}/></button>
            </div>
            {/* Stage progress */}
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}>
              {["perceive","reason","act","observe","audit","emit"].map((s, i) => (
                <React.Fragment key={s}>
                  <span style={{ color: i <= 5 ? "var(--text-secondary)" : "var(--text-tertiary)", textTransform: "uppercase" }}>{s}</span>
                  {i < 5 && <span style={{ color: "var(--text-tertiary)", opacity: 0.5 }}>›</span>}
                </React.Fragment>
              ))}
              <div style={{ flex: 1 }}/>
              <span style={{ color: "var(--success-fg)" }}>● completed · 16.8s</span>
            </div>
          </div>

          {/* Streaming lines */}
          <div ref={scrollRef} style={{ flex: 1, overflow: "auto", padding: "8px 0", fontFamily: "var(--font-mono)", fontSize: 11, lineHeight: 1.55 }}>
            {LOG_LINES.slice(0, streamCount).map((line, i) => {
              const isExpanded = i === expanded;
              return (
                <div key={i} style={{ borderBottom: "0.5px solid var(--border-tertiary)" }}>
                  <div onClick={() => setExpanded(isExpanded ? -1 : i)} style={{ padding: "5px 16px", display: "flex", alignItems: "flex-start", gap: 8, cursor: "default", background: isExpanded ? "var(--bg-secondary)" : "transparent" }}>
                    <Icon name={isExpanded ? "chevron-d" : "chevron-r"} size={10} style={{ color: "var(--text-tertiary)", marginTop: 3 }}/>
                    <span style={{ color: "var(--text-tertiary)", flexShrink: 0 }}>{line.t}</span>
                    <span style={{ color: STAGE_COLOR[line.stage] || "var(--text-secondary)", flexShrink: 0, fontWeight: 500, minWidth: 56 }}>{line.stage}</span>
                    <span style={{ flex: 1, color: line.warn ? "var(--warning-fg)" : "var(--text-primary)", wordBreak: "break-word" }}>
                      {line.msg}
                      {line.pulse && <span style={{ marginLeft: 8, display: "inline-flex", alignItems: "center", gap: 4, color: "var(--info-fg)" }}><span className="tf-pulse-dot"/>ETA {line.eta}s</span>}
                    </span>
                  </div>
                  {isExpanded && (
                    <div style={{ padding: "8px 16px 12px 38px", fontSize: 10, color: "var(--text-secondary)", background: "var(--bg-secondary)", borderTop: "0.5px dashed var(--border-tertiary)" }}>
                      <div style={{ color: "var(--text-tertiary)", marginBottom: 4 }}>// input</div>
                      <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>{`{
  "intent": "C2.1",
  "topic": { "id": "t_002", "title": "凌晨 3 点的阿尔卑斯卧铺", "biz": "意铁" },
  "constraints": { "len_s": 45, "segments": 5, "hook_kind": ["数据","反差","悬念"] }
}`}</pre>
                      <div style={{ color: "var(--text-tertiary)", margin: "8px 0 4px" }}>// stream tokens</div>
                      <div style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
                        段 ① 开头 · 完成 (1.2s)<br/>
                        段 ② 钩 · 完成 (3.4s)<br/>
                        段 ③ 正文 · <span className="tf-pulse-dot" style={{ display: "inline-block", verticalAlign: "1px", marginRight: 4 }}/>生成中…
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {streaming && streamCount < LOG_LINES.length && (
              <div style={{ padding: "5px 16px", color: "var(--text-tertiary)", display: "flex", alignItems: "center", gap: 8 }}>
                <span className="tf-pulse-dot"/>等待下一条…
              </div>
            )}
          </div>

          {/* Bottom command input */}
          <div style={{ padding: "10px 12px", borderTop: "0.5px solid var(--border-tertiary)", flexShrink: 0 }}>
            <div className="tf-cmdk" style={{ width: "100%", height: 32, fontSize: 12 }}>
              <Icon name="search" size={12}/>
              <span style={{ flex: 1 }}>命令模式 · 改参数重跑 / 回滚 / 反馈</span>
              <span className="tf-kbd">⌘K</span>
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <Btn size="sm" kind={streaming ? "warning" : "primary"} onClick={() => setStreaming(true)}>
                {streaming ? "重放中…" : "重放流式 ▶"}
              </Btn>
              <Btn size="sm">导出</Btn>
              <div style={{ flex: 1 }}/>
              <Btn size="sm" kind="ghost"><Icon name="copy" size={11}/></Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

window.KP6Log = KP6Log;
