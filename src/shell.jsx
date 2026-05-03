// src/shell.jsx · Topbar, Sidebar, CmdK, AI panel, Log drawer
const { useState: shellS, useEffect: shellE, useRef: shellR, useMemo: shellM } = React;

// ─────────────────────────── Topbar ───────────────────────────
function ShellTopbar() {
  const { setCmdOpen, setLogOpen, dark, setDark, route, setRoute } = useApp();
  return (
    <div className="tf-topbar">
      <div className="tf-logo" onClick={() => setRoute("home")} style={{ cursor: "default" }}>
        <span className="tf-logo-dot"/>TripFlow
      </div>
      <div className="tf-bizline">
        <span className="tf-bizline-dot"/>意铁 · IT-Rail
        <Icon name="chevron-d" size={11} style={{ opacity: 0.6 }}/>
      </div>
      <span style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>Mon · Apr 30</span>
      <div style={{ flex: 1 }}/>
      <div className="tf-cmdk" onClick={() => setCmdOpen(true)} style={{ cursor: "default", minWidth: 320 }}>
        <Icon name="search" size={12}/>
        <span style={{ flex: 1 }}>做什么 · 找什么 · 让 Agent 帮你</span>
        <span className="tf-kbd">⌘K</span>
      </div>
      <button className="tf-icon-btn" title="透明日志 ⌘\\" onClick={() => setLogOpen(o => !o)}>
        <Icon name="log" size={15}/>
      </button>
      <button className="tf-icon-btn" title="通知">
        <Icon name="bell" size={15}/>
        <span style={{ position: "absolute", top: 5, right: 5, width: 6, height: 6, borderRadius: "50%", background: "var(--danger-line)" }}/>
      </button>
      <button className="tf-icon-btn" onClick={() => setDark(!dark)} title="切换主题">
        <Icon name={dark ? "sun" : "moon"} size={15}/>
      </button>
      <div className="tf-avatar">LL</div>
    </div>
  );
}

// ─────────────────────────── Sidebar (Moxt-style) ───────────────────────────
function ShellSidebar() {
  const { route, setRoute } = useApp();
  const [openTeam, setOpenTeam] = shellS(true);
  const [openPersonal, setOpenPersonal] = shellS(true);
  const [openSystem, setOpenSystem] = shellS(false);
  const [openDrafts, setOpenDrafts] = shellS(true);
  const [openTopics, setOpenTopics] = shellS(false);

  const sysItems = [
    { id: "teammates",  label: "AI Teammates", icon: "users",   count: 7, dot: "var(--info-line)" },
    { id: "automation", label: "Automation",   icon: "spark",   count: 4 },
    { id: "skills",     label: "Skills · Rules · Memory", icon: "shield", count: 248 },
    { id: "inbox",      label: "Inbox",        icon: "bell",    badge: 3 },
  ];

  const domains = [
    { id: "home", label: "主控台", short: "K",  cls: "warning" },
    { id: "d1",   label: "爆款抓取", short: "D1", num: 142, cls: "d1" },
    { id: "d2",   label: "选题洞察", short: "D2", num: 6,   cls: "d2" },
    { id: "d3",   label: "脚本",     short: "D3", dot: true, cls: "d3" },
    { id: "d4",   label: "素材",     short: "D4", warn: 1,  cls: "d4" },
    { id: "d5",   label: "剪辑",     short: "D5", dot: true, cls: "d5" },
    { id: "d6",   label: "发布",     short: "D6", num: 3,   cls: "d6" },
  ];

  const isActive = (id) => {
    if (id === "home") return route === "home";
    return route === id || route.startsWith(id + "-") || route.startsWith(id + ".");
  };

  return (
    <div className="tf-sidebar tf-sidebar-moxt">
      {/* Workspace switcher */}
      <div className="tf-side-ws">
        <span className="tf-side-ws-dot"/>
        <span style={{ fontWeight: 600 }}>TripFlow</span>
        <Icon name="chevron-d" size={11} style={{ opacity: 0.5 }}/>
        <div style={{ flex: 1 }}/>
        <button className="tf-icon-btn" title="搜索" style={{ width: 22, height: 22 }}>
          <Icon name="search" size={11}/>
        </button>
      </div>

      {/* System rail */}
      <div className="tf-side-list">
        {sysItems.map(it => (
          <div key={it.id} onClick={() => setRoute(it.id)}
               className={"tf-side-row" + (isActive(it.id) ? " tf-active" : "")}>
            <Icon name={it.icon} size={14} color="var(--text-secondary)"/>
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.badge && <span className="tf-side-badge">{it.badge}</span>}
            {it.count != null && !it.badge && <span className="tf-side-num">{it.count}</span>}
            {it.dot && <span style={{ width: 6, height: 6, borderRadius: "50%", background: it.dot, animation: "tf-pulse 1.6s infinite" }}/>}
          </div>
        ))}
      </div>

      {/* Domain dots row (compact) */}
      <div className="tf-side-section">
        <span>域 · Domains</span>
        <span style={{ marginLeft: "auto", fontSize: 9, color: "var(--text-tertiary)" }}>13 节点</span>
      </div>
      <div className="tf-side-list">
        {domains.map(it => {
          const active = isActive(it.id);
          const dotColor = it.cls.startsWith("d") ? `var(--${it.cls}-line)` : "var(--warning-line)";
          return (
            <div key={it.id} onClick={() => setRoute(it.id)}
                 className={"tf-side-row" + (active ? " tf-active" : "")}
                 style={active ? { background: it.cls.startsWith("d") ? `var(--${it.cls}-bg)` : "var(--warning-bg)", color: it.cls.startsWith("d") ? `var(--${it.cls}-fg)` : "var(--warning-fg)" } : {}}>
              <span className="tf-side-dot" style={{ background: dotColor }}/>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: active ? "inherit" : "var(--text-tertiary)", width: 22 }}>{it.short}</span>
              <span style={{ flex: 1 }}>{it.label}</span>
              {it.num != null && <span className="tf-side-num">{it.num}</span>}
              {it.warn && <span className="tf-side-warn">⚠ {it.warn}</span>}
              {it.dot && !it.num && !it.warn && <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--info-line)" }}/>}
            </div>
          );
        })}
      </div>

      {/* Today flow mini-path */}
      <div className="tf-side-section">今日流</div>
      <FlowMiniPath/>

      {/* Team Space */}
      <div className="tf-side-section" onClick={() => setOpenTeam(!openTeam)} style={{ cursor: "default" }}>
        <Icon name={openTeam ? "chevron-d" : "chevron-r"} size={9} style={{ marginRight: 4 }}/>
        Team Space
      </div>
      {openTeam && <div className="tf-side-list">
        <div className="tf-side-row" onClick={() => setOpenSystem(!openSystem)}>
          <Icon name={openSystem ? "chevron-d" : "chevron-r"} size={9} color="var(--text-tertiary)"/>
          <Icon name="settings" size={12} color="var(--text-tertiary)"/>
          <span style={{ flex: 1 }}>System</span>
        </div>
        {openSystem && <>
          <FileRow icon="film" label="workflow.yaml" depth={1}/>
          <FileRow icon="copy" label="runbook.md" depth={1}/>
          <FileRow icon="users" label="agents.md" depth={1}/>
        </>}
        <FileRow icon="copy" label="AGENTS.md" depth={0} active={false}/>
        <FileRow icon="calendar" label="brand-calendar.csv" depth={0}/>
      </div>}

      {/* Personal Space */}
      <div className="tf-side-section" onClick={() => setOpenPersonal(!openPersonal)} style={{ cursor: "default" }}>
        <Icon name={openPersonal ? "chevron-d" : "chevron-r"} size={9} style={{ marginRight: 4 }}/>
        Personal Space
        <div style={{ flex: 1 }}/>
        <span style={{ fontSize: 9, color: "var(--text-tertiary)" }}>璐璐 · LL</span>
      </div>
      {openPersonal && <div className="tf-side-list">
        <div className="tf-side-row" onClick={() => setOpenDrafts(!openDrafts)}>
          <Icon name={openDrafts ? "chevron-d" : "chevron-r"} size={9} color="var(--text-tertiary)"/>
          <Icon name="copy" size={12} color="var(--text-tertiary)"/>
          <span style={{ flex: 1 }}>drafts</span>
          <span className="tf-side-num">3</span>
        </div>
        {openDrafts && <>
          <FileRow icon="copy" label="sc_45s_pov_v3.md" depth={1} active={true} onClick={() => setRoute("d3")} mod="刚刚"/>
          <FileRow icon="copy" label="sc_60s_data_v1.md" depth={1} mod="2h"/>
          <FileRow icon="copy" label="hook_brainstorm.md" depth={1} mod="昨天"/>
        </>}
        <div className="tf-side-row" onClick={() => setOpenTopics(!openTopics)}>
          <Icon name={openTopics ? "chevron-d" : "chevron-r"} size={9} color="var(--text-tertiary)"/>
          <Icon name="tag" size={12} color="var(--text-tertiary)"/>
          <span style={{ flex: 1 }}>选题 / Topics</span>
          <span className="tf-side-num">6</span>
        </div>
        {openTopics && <>
          <FileRow icon="tag" label="t_002 凌晨 3 点的卧铺" depth={1} dot="var(--warning-line)"/>
          <FileRow icon="tag" label="t_005 站台早餐 · 米兰" depth={1}/>
          <FileRow icon="tag" label="t_011 跨境亲子" depth={1}/>
        </>}
        <FileRow icon="film" label="项目 · max_proj_a8c12f" depth={0} mod="进行" onClick={() => setRoute("d5")}/>
        <FileRow icon="image" label="MaterialPack · pov_v3" depth={0} onClick={() => setRoute("d4")}/>
        <FileRow icon="send" label="job_3a7c · 19:00 排程" depth={0} mod="待发" onClick={() => setRoute("d6")}/>
      </div>}

      <div style={{ flex: 1 }}/>

      {/* Footer */}
      <div className="tf-side-foot">
        <Icon name="settings" size={12} color="var(--text-tertiary)"/>
        <span style={{ flex: 1, color: "var(--text-tertiary)" }}>设置</span>
        <span className="tf-kbd">⌘,</span>
      </div>
    </div>
  );
}

function FileRow({ icon, label, depth = 0, active = false, dot, mod, onClick }) {
  return (
    <div className={"tf-side-row tf-side-file" + (active ? " tf-active" : "")} onClick={onClick} style={{ paddingLeft: 12 + depth * 14 }}>
      <Icon name={icon} size={12} color={active ? "var(--text-primary)" : "var(--text-tertiary)"}/>
      <span style={{ flex: 1, fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
      {dot && <span style={{ width: 5, height: 5, borderRadius: "50%", background: dot }}/>}
      {mod && <span style={{ fontSize: 9, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{mod}</span>}
    </div>
  );
}

function FlowMiniPath() {
  const dots = [
    { d: "*", done: true }, { d: "d2", done: true }, { d: "d2", done: true },
    { d: "d3", current: true }, { d: "d3" }, { d: "d3" },
    { d: "d4" }, { d: "d4", decision: true }, { d: "d5" }, { d: "d5" },
    { d: "d6" }, { d: "d6" }, { d: "d1", push: true },
  ];
  return (
    <div style={{ padding: "4px 8px", display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
      {dots.map((n, i) => (
        <span key={i} title={`${i+1}`} style={{
          width: 8, height: 8, borderRadius: 2,
          background: n.done ? "var(--success-line)" :
                       n.current ? `var(--${n.d}-line)` :
                       n.decision ? "var(--warning-line)" :
                       n.push ? "var(--warning-line)" :
                       "var(--bg-tertiary)",
          opacity: n.current ? 1 : (n.done ? 0.85 : 0.35),
          border: n.current ? `1.5px solid var(--${n.d}-line)` : "none",
          boxSizing: "border-box",
        }}/>
      ))}
    </div>
  );
}

function AgentMicroStatus() {
  const items = [
    { name: "D1.crawler", status: "idle", t: "02:14 完成" },
    { name: "D2.signals", status: "idle", t: "5min 前" },
    { name: "D3.gen",     status: "run",  t: "段 ③ 中…" },
    { name: "D4.recall",  status: "idle", t: "queued" },
  ];
  return (
    <div className="tf-vstack" style={{ gap: 2, padding: "0 8px" }}>
      {items.map(it => (
        <div key={it.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: "var(--text-tertiary)", padding: "3px 0" }}>
          <span style={{
            width: 6, height: 6, borderRadius: "50%",
            background: it.status === "run" ? "var(--info-line)" : "var(--text-tertiary)",
            opacity: it.status === "run" ? 1 : 0.4,
            animation: it.status === "run" ? "tf-pulse 1.6s infinite" : "none",
          }}/>
          <span style={{ fontFamily: "var(--font-mono)", color: it.status === "run" ? "var(--info-fg)" : "var(--text-tertiary)", flex: 1 }}>{it.name}</span>
          <span>{it.t}</span>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────── Command palette ⌘K ───────────────────────────
function CmdPalette() {
  const { cmdOpen, setCmdOpen, setRoute } = useApp();
  const [q, setQ] = shellS("");
  const inputRef = shellR(null);

  shellE(() => { if (cmdOpen && inputRef.current) inputRef.current.focus(); }, [cmdOpen]);

  if (!cmdOpen) return null;

  const intents = [
    { p: "I1.2", t: "粘个抖音链接,找 3 条仿写候选", to: "d1-rewrite", color: "d1" },
    { p: "I2.1", t: "本周可做的 6 个选题",        to: "d2",         color: "d2" },
    { p: "C2.1", t: "选题 t_002 → 写 45s 脚本",   to: "d3",         color: "d3" },
    { p: "I3.4", t: "5 个不同风格的开头钩子",      to: "d3-hooks",   color: "d3" },
    { p: "C3.1", t: "脚本 sc_45s_pov_v3 → 找素材", to: "d4",         color: "d4" },
    { p: "C5.1", t: "MaterialPack → 自动粗剪",     to: "d5",         color: "d5" },
    { p: "I6.2", t: "三平台错峰排程 19:00",       to: "d6",         color: "d6" },
    { p: "I6.5", t: "看昨天那条的 24h 数据",      to: "d6-metrics", color: "d6" },
  ].filter(x => !q || (x.t + x.p).toLowerCase().includes(q.toLowerCase()));

  const places = [
    { t: "主控台 · 早会简报", to: "home" },
    { t: "D1 爆款主页",       to: "d1" },
    { t: "I1.6 单条归因",      to: "d1-attrib" },
    { t: "KP2 选题详情",      to: "d2-topic" },
    { t: "I2.7 跨业务线迁移", to: "d2-migrate" },
    { t: "KP3 素材缺口决策",  to: "d4-gap" },
    { t: "D5 剪辑工程",       to: "d5" },
  ].filter(x => !q || x.t.toLowerCase().includes(q.toLowerCase()));

  const recent = [
    { t: "选题 t_002 · 凌晨 3 点的阿尔卑斯卧铺", to: "d2-topic" },
    { t: "脚本 sc_45s_pov_v3 · 5 段 · 7.6", to: "d3" },
    { t: "Project max_proj_a8c12f · 14 clips", to: "d5" },
  ];

  return (
    <div onClick={() => setCmdOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "12vh" }}>
      <div onClick={e => e.stopPropagation()} className="tf-card" style={{ width: 640, maxHeight: "70vh", display: "flex", flexDirection: "column", boxShadow: "0 24px 64px rgba(0,0,0,0.25)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: "0.5px solid var(--border-tertiary)" }}>
          <Icon name="search" size={16} color="var(--text-tertiary)"/>
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)}
            placeholder="做什么 · 找什么 · 自然语言告诉 Agent"
            style={{ flex: 1, border: 0, outline: 0, fontSize: 16, background: "transparent", color: "var(--text-primary)", fontFamily: "var(--font-sans)" }}/>
          <span className="tf-kbd">esc</span>
        </div>

        <div style={{ flex: 1, overflow: "auto", padding: "8px 0" }}>
          {q && (
            <div style={{ padding: "6px 18px 12px" }}>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>意图识别 · 0.4s 前</div>
              <div className="tf-card-flat" style={{ padding: 12, display: "flex", alignItems: "center", gap: 10 }}>
                <Badge kind="info">推断意图</Badge>
                <span style={{ fontSize: 12, color: "var(--text-secondary)", flex: 1 }}>"{q}" → 最像 <strong>I3.1 · 写完整脚本</strong> · 置信 0.74</span>
                <Btn size="sm" kind="primary">执行</Btn>
              </div>
            </div>
          )}

          <CmdSection title="意图 · 自然语言执行">
            {intents.map(it => (
              <div key={it.p} onClick={() => { setRoute(it.to); setCmdOpen(false); }} className="tf-cmd-row">
                <Badge kind={it.color}>{it.p}</Badge>
                <span style={{ flex: 1, fontSize: 13 }}>{it.t}</span>
                <Icon name="arrow-r" size={12} color="var(--text-tertiary)"/>
              </div>
            ))}
          </CmdSection>

          <CmdSection title="跳转">
            {places.map(p => (
              <div key={p.to} onClick={() => { setRoute(p.to); setCmdOpen(false); }} className="tf-cmd-row">
                <Icon name="arrow-r" size={12} color="var(--text-tertiary)"/>
                <span style={{ flex: 1, fontSize: 13 }}>{p.t}</span>
              </div>
            ))}
          </CmdSection>

          {!q && (
            <CmdSection title="最近">
              {recent.map((p, i) => (
                <div key={i} onClick={() => { setRoute(p.to); setCmdOpen(false); }} className="tf-cmd-row">
                  <Icon name="link" size={12} color="var(--text-tertiary)"/>
                  <span style={{ flex: 1, fontSize: 13, color: "var(--text-secondary)" }}>{p.t}</span>
                </div>
              ))}
            </CmdSection>
          )}
        </div>

        <div style={{ padding: "8px 16px", borderTop: "0.5px solid var(--border-tertiary)", display: "flex", gap: 16, fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>
          <span><span className="tf-kbd">⏎</span> 执行</span>
          <span><span className="tf-kbd">⌘⏎</span> 后台跑</span>
          <span><span className="tf-kbd">↑↓</span> 选择</span>
          <div style={{ flex: 1 }}/>
          <span>由 reasoner 实时识别意图</span>
        </div>
      </div>
    </div>
  );
}

function CmdSection({ title, children }) {
  return (
    <div style={{ paddingTop: 6 }}>
      <div style={{ padding: "4px 18px", fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{title}</div>
      {children}
    </div>
  );
}

// ─────────────────────────── KP6 Log Drawer ───────────────────────────
const KP6_STAGE_COLOR = {
  perceive: "var(--text-tertiary)",
  reason:   "var(--info-fg)",
  "act/D1": "var(--d1-line)",
  "act/D2": "var(--d2-line)",
  "act/D3": "var(--d3-line)",
  "act/D4": "var(--d4-line)",
  "act/D5": "var(--d5-line)",
  "act/D6": "var(--d6-line)",
  observe:  "var(--text-secondary)",
  audit:    "var(--success-fg)",
  emit:     "var(--success-fg)",
};

function LogDrawer() {
  const { logOpen, setLogOpen, route } = useApp();
  const lines = shellM(() => buildLogForRoute(route), [route]);
  const [expanded, setExpanded] = shellS(-1);
  const [tailing, setTailing] = shellS(true);
  const scrollRef = shellR(null);

  shellE(() => {
    if (tailing && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines, tailing]);

  if (!logOpen) return null;

  return (
    <div style={{
      position: "absolute", top: 48, right: 0, bottom: 0, width: 460, zIndex: 50,
      background: "var(--bg-primary)", borderLeft: "0.5px solid var(--border-tertiary)",
      display: "flex", flexDirection: "column",
      boxShadow: "rgba(0,0,0,0.06) -4px 0 12px",
    }}>
      <div style={{ padding: "12px 16px", borderBottom: "0.5px solid var(--border-tertiary)", display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="log" size={14}/>
          <span style={{ fontSize: 13, fontWeight: 500 }}>透明日志 · KP6</span>
          <span style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>session sx_a8c12f</span>
          <div style={{ flex: 1 }}/>
          <span className="tf-kbd">⌘\</span>
          <button className="tf-icon-btn" onClick={() => setLogOpen(false)}><Icon name="x" size={13}/></button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>
          {["perceive","reason","act","observe","audit","emit"].map((s, i) => (
            <React.Fragment key={s}>
              <span style={{ color: "var(--text-secondary)", textTransform: "uppercase" }}>{s}</span>
              {i < 5 && <span style={{ opacity: 0.5 }}>›</span>}
            </React.Fragment>
          ))}
          <div style={{ flex: 1 }}/>
          <span style={{ color: "var(--success-fg)" }}>● live</span>
        </div>
      </div>

      <div ref={scrollRef} style={{ flex: 1, overflow: "auto", padding: "6px 0", fontFamily: "var(--font-mono)", fontSize: 11, lineHeight: 1.55 }}>
        {lines.map((line, i) => {
          const isExp = i === expanded;
          return (
            <div key={i} style={{ borderBottom: "0.5px solid var(--border-tertiary)" }}>
              <div onClick={() => setExpanded(isExp ? -1 : i)}
                   style={{ padding: "5px 14px", display: "flex", alignItems: "flex-start", gap: 8, cursor: "default", background: isExp ? "var(--bg-secondary)" : "transparent" }}>
                <Icon name={isExp ? "chevron-d" : "chevron-r"} size={10} style={{ color: "var(--text-tertiary)", marginTop: 3 }}/>
                <span style={{ color: "var(--text-tertiary)", flexShrink: 0 }}>{line.t}</span>
                <span style={{ color: KP6_STAGE_COLOR[line.stage] || "var(--text-secondary)", flexShrink: 0, fontWeight: 500, minWidth: 56 }}>{line.stage}</span>
                <span style={{ flex: 1, color: line.warn ? "var(--warning-fg)" : "var(--text-primary)", wordBreak: "break-word" }}>
                  {line.msg}
                  {line.pulse && <span style={{ marginLeft: 8, display: "inline-flex", alignItems: "center", gap: 4, color: "var(--info-fg)" }}><span className="tf-pulse-dot"/>ETA {line.eta}s</span>}
                </span>
              </div>
              {isExp && line.detail && (
                <div style={{ padding: "8px 14px 12px 36px", fontSize: 10, color: "var(--text-secondary)", background: "var(--bg-secondary)" }}>
                  <pre style={{ margin: 0, whiteSpace: "pre-wrap", fontFamily: "var(--font-mono)" }}>{line.detail}</pre>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ padding: "10px 12px", borderTop: "0.5px solid var(--border-tertiary)", flexShrink: 0 }}>
        <div className="tf-cmdk" style={{ width: "100%", height: 32, fontSize: 12 }}>
          <Icon name="search" size={12}/>
          <span style={{ flex: 1 }}>命令模式 · 改参数重跑 / 回滚 / 反馈</span>
          <span className="tf-kbd">⌘K</span>
        </div>
      </div>
    </div>
  );
}

function buildLogForRoute(route) {
  const base = [
    { t: "09:08:02.140", stage: "perceive",  msg: "user.click → [→ 写脚本] · topic_id=t_002" },
    { t: "09:08:02.151", stage: "reason",    msg: "intent.classify ↳ C2.1 · 置信 0.94", detail: "{intent:\"C2.1\",topic:{id:\"t_002\",title:\"凌晨 3 点的阿尔卑斯卧铺\",biz:\"意铁\"},len_s:45,segments:5}" },
    { t: "09:08:02.158", stage: "reason",    msg: "plan ↳ D2.fetch → D3.search → D3.gen → D3.audit" },
    { t: "09:08:02.162", stage: "act/D2",    msg: "get_topic_lb(t_002) ↳ ok 38ms" },
    { t: "09:08:02.205", stage: "observe",   msg: "topic loaded · 4 维归因完整 · fresh 8.7" },
    { t: "09:08:02.214", stage: "act/D3",    msg: "knowledge_search ↳ 5 hits (wiki/scripts/45s_pov ...)" },
    { t: "09:08:02.395", stage: "act/D3",    msg: "get_hooks(kind=*, biz=意铁) ↳ 12 candidates · ROI ≥0.9×" },
    { t: "09:08:02.512", stage: "act/D3",    msg: "gen_script(seg=5, len=45s) · LLM streaming", eta: 18, pulse: true },
    { t: "09:08:18.840", stage: "observe",   msg: "draft.v0 emitted · 5 段完整 · 1132 tokens" },
    { t: "09:08:18.852", stage: "act/D3",    msg: "score_5dim ↳ 钩子 8.2 / 结构 7.8 / 节奏 8.5 / 信息 7.5 / 情感 8.0" },
    { t: "09:08:18.910", stage: "audit",     msg: "audit_script(strict) ↳ pass · 1 warn", warn: true },
    { t: "09:08:18.945", stage: "emit",      msg: "Script sc_45s_pov_v3 → D3.input · Bridge 已飞入" },
  ];
  if (route.startsWith("d4")) {
    return [
      { t: "09:18:04.121", stage: "perceive", msg: "user.click → [→ 找素材] · script_id=sc_45s_pov_v3" },
      { t: "09:18:04.130", stage: "reason",   msg: "intent.classify ↳ C3.1 · 置信 0.97" },
      { t: "09:18:04.138", stage: "act/D4",   msg: "parse_script ↳ 5 段 · 关键词 [凌晨,窗外,阿尔卑斯,亲子,CTA]" },
      { t: "09:18:04.205", stage: "act/D4",   msg: "recall(top=5/段) · embedding cosine" , eta: 4, pulse: true },
      { t: "09:18:08.412", stage: "observe",  msg: "召回 25 clips · 段 ① 0.92 / ② 0.90 / ③ 0.85 / ④ 0.42 ⚠ / ⑤ 0.95" },
      { t: "09:18:08.434", stage: "audit",    msg: "detect_gaps ↳ 段 ④ CTA 硬缺口 · 平均 0.42 < 0.6", warn: true, detail: "{gap:{seg:4,name:\"CTA\",span:[30,40],avg_match:0.42,threshold:0.6,reason:\"亲子互动镜位库存不足\"}}" },
      { t: "09:18:08.456", stage: "emit",     msg: "GapModal trigger → 等待用户决策(KP3)" },
    ];
  }
  if (route.startsWith("d5")) {
    return [
      { t: "09:24:02.011", stage: "perceive", msg: "user.click → [→ 自动粗剪]" },
      { t: "09:24:02.022", stage: "reason",   msg: "intent.classify ↳ C5.1 · plan: smart_cut → subtitle → align → cover" },
      { t: "09:24:02.118", stage: "act/D5",   msg: "smart_cut(seg=5, ratio=9:16) · 14 clips", eta: 12, pulse: true },
      { t: "09:24:14.221", stage: "observe",  msg: "粗剪完成 · timeline 4 轨 · 00:42.4" },
      { t: "09:24:14.230", stage: "act/D5",   msg: "gen_subtitle(whisper-large-v3)" },
      { t: "09:24:18.412", stage: "act/D5",   msg: "align_check ↳ 段 23-25s drift 0.32s ⚠ ", warn: true },
      { t: "09:24:18.501", stage: "act/D5",   msg: "auto_align(word-level) ↳ drift 0.32 → 0.05 ✓" },
      { t: "09:24:18.640", stage: "act/D5",   msg: "gen_cover(top=3) · q-score [0.8, 0.7, 0.6]" },
      { t: "09:24:22.110", stage: "emit",     msg: "EditProject max_proj_a8c12f → D6.input" },
    ];
  }
  if (route.startsWith("d6")) {
    return [
      { t: "09:38:01.011", stage: "perceive", msg: "user.click → [→ 审核 + 发布]" },
      { t: "09:38:01.020", stage: "reason",   msg: "plan: audit_content → gen_caption × 3 → schedule" },
      { t: "09:38:01.110", stage: "act/D6",   msg: "audit_content ↳ 5/6 通过 · 1 警告(路人侧脸)", warn: true },
      { t: "09:38:01.250", stage: "act/D6",   msg: "auto_fix(blur_face) ↳ 时间 23.5s · ok" },
      { t: "09:38:01.380", stage: "act/D6",   msg: "gen_caption(平台=小红书) ↳ 3 标签 + emoji" },
      { t: "09:38:01.422", stage: "act/D6",   msg: "gen_caption(平台=抖音) ↳ 钩子前置 + 短句" },
      { t: "09:38:01.466", stage: "act/D6",   msg: "gen_caption(平台=TikTok) ↳ 英文 + 国际化锚点" },
      { t: "09:38:01.580", stage: "act/D6",   msg: "schedule(错峰 19:00 / 19:10 / 19:20)" },
      { t: "09:38:01.660", stage: "emit",     msg: "PublishJob job_3a7c → 撤回窗 30min" },
    ];
  }
  if (route.startsWith("d1") || route === "home") {
    return [
      { t: "02:14:00.000", stage: "act/D1",   msg: "CRON · get_viral_videos(biz=意铁/英铁/美铁, t=24h)" },
      { t: "02:14:08.412", stage: "observe",  msg: "抓取 142 条 · 抖音 67 / 小红书 48 / TK 27" },
      { t: "02:14:08.601", stage: "act/D1",   msg: "score_q · 142 · top 9 ≥ 6.7" },
      { t: "02:14:08.840", stage: "act/D1",   msg: "trend_cluster ↳ 12 簇 · 「夜卧」「站台早餐」上升" },
      { t: "02:14:09.110", stage: "audit",    msg: "filter (sensitive + duplicate) · drop 4" },
      { t: "02:14:09.221", stage: "emit",     msg: "138 → D2.candidates · 3 P0 → D1.push (P0)" },
      { t: "09:00:00.001", stage: "perceive", msg: "user.session.start · 09:00 早会触发" },
      { t: "09:00:00.018", stage: "reason",   msg: "compose KP1 brief · P0 + 3 metrics + 4 signals" },
      { t: "09:00:00.110", stage: "emit",     msg: "KP1 → MainArea · push banner persistent" },
    ];
  }
  if (route.startsWith("d2")) {
    return [
      { t: "08:55:00.000", stage: "act/D2",   msg: "fuse_signals(viral + trend + history + calendar)" },
      { t: "08:55:01.245", stage: "observe",  msg: "12 候选 · fresh ≥ 6.5" },
      { t: "08:55:01.380", stage: "act/D2",   msg: "history_dedup ↳ drop 5(已做过)" },
      { t: "08:55:01.512", stage: "act/D2",   msg: "calendar_window(5/1 黄金周, T-3w)" },
      { t: "08:55:01.640", stage: "audit",    msg: "P0 阈值 ≥ 8.5 ↳ 1 命中(t_002)" },
      { t: "08:55:01.740", stage: "emit",     msg: "6 topic cards → D2.grid · 1 P0" },
    ];
  }
  return base;
}

// ─────────────────────────── AI ContextRail (DEPRECATED - now no-op; persistent panel renders globally) ───────────────────────────
function AIContextRail() { return null; }

// ─────────────────────────── Persistent right-side AI conversation panel ───────────────────────────
function AIConversationPanel() {
  const { route, persona, verbosity } = useApp();
  const [draft, setDraft] = shellS("");
  const [thinkOn, setThinkOn] = shellS(true);
  const bodyRef = shellR(null);
  const turns = shellM(() => buildTurnsForRoute(route, persona), [route, persona]);

  shellE(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [turns]);

  if (verbosity === "quiet") return null;

  return (
    <div className="tf-ai-panel">
      <div className="tf-ai-panel-head">
        <span className="tf-pulse-dot"/>
        <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>Agent</span>
        <span style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>
          · {persona === "coach" ? "教练" : persona === "silent" ? "工具" : "资深"}
        </span>
        <div style={{ flex: 1 }}/>
        <span style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{turns[0]?.session || "sx_a8c12f"}</span>
        <button className="tf-icon-btn" title="历史"><Icon name="history" size={13}/></button>
        <button className="tf-icon-btn" title="新对话"><Icon name="plus" size={13}/></button>
      </div>

      <div ref={bodyRef} className="tf-ai-panel-body">
        {turns.map((t, i) => <AITurn key={i} turn={t} isLast={i === turns.length - 1}/>)}
      </div>

      <div className="tf-ai-panel-foot">
        <div className="tf-ai-input-wrap">
          <textarea
            className="tf-ai-input"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            placeholder="问 Agent 任何事 · 或粘个链接 · ⏎ 发送 / ⇧⏎ 换行"
            rows={2}
          />
          <div className="tf-ai-input-toolbar">
            <span className={"tf-ai-tool-btn " + (thinkOn ? "on" : "")} onClick={() => setThinkOn(!thinkOn)}>
              <Icon name="spark" size={11}/>think
            </span>
            <span className="tf-ai-tool-btn"><Icon name="link" size={11}/>attach</span>
            <span className="tf-ai-tool-btn"><Icon name="filter" size={11}/>scope: {routeScope(route)}</span>
            <div style={{ flex: 1 }}/>
            <span className="tf-kbd" style={{ fontSize: 9 }}>⏎</span>
            <button className="tf-icon-btn" title="发送" style={{ background: draft ? "var(--text-primary)" : "transparent", color: draft ? "var(--bg-primary)" : "var(--text-tertiary)", borderRadius: 6, width: 26, height: 26 }}>
              <Icon name="send" size={12}/>
            </button>
          </div>
        </div>
        <div style={{ marginTop: 6, fontSize: 9, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)", textAlign: "center", letterSpacing: "0.04em" }}>
          claude-sonnet-4 · KP6 透明 · ⌘\ 打开完整日志
        </div>
      </div>
    </div>
  );
}

function routeScope(route) {
  if (route === "home") return "今日";
  if (route.startsWith("d1")) return "D1";
  if (route.startsWith("d2")) return "D2";
  if (route.startsWith("d3")) return "D3";
  if (route.startsWith("d4")) return "D4";
  if (route.startsWith("d5")) return "D5";
  if (route.startsWith("d6")) return "D6";
  return "全局";
}

function AITurn({ turn, isLast }) {
  const [reasonOpen, setReasonOpen] = shellS(isLast);
  return (
    <div className="tf-vstack" style={{ gap: 10 }}>
      {turn.user && <div className="tf-turn-user">{turn.user}</div>}
      <div className="tf-turn-agent">
        <div className="tf-turn-agent-head">
          <span className="tf-pulse-dot" style={{ animation: isLast ? "tf-pulse 1.6s infinite" : "none", opacity: isLast ? 1 : 0.4 }}/>
          <span>{turn.head || "AGENT"}</span>
          <div style={{ flex: 1 }}/>
          {turn.t && <span style={{ opacity: 0.7 }}>{turn.t}</span>}
        </div>

        {turn.reasoning && (
          <div className="tf-reasoning">
            <div className="tf-reasoning-head" onClick={() => setReasonOpen(!reasonOpen)}>
              <Icon name={reasonOpen ? "chevron-d" : "chevron-r"} size={10}/>
              <span style={{ color: "var(--text-secondary)" }}>thinking</span>
              <span style={{ opacity: 0.6 }}>· {turn.reasoning.length} steps</span>
              <div style={{ flex: 1 }}/>
              {isLast && <span style={{ color: "var(--info-fg)", display: "flex", alignItems: "center", gap: 4 }}><span className="tf-pulse-dot"/>live</span>}
            </div>
            {reasonOpen && (
              <div className="tf-reasoning-rows">
                {turn.reasoning.map((r, i) => (
                  <div key={i} className={"tf-reasoning-row" + (r.now ? " now" : "") + (r.warn ? " warn" : "")} title={r.msg}>
                    <span className="tf-reasoning-stage" style={{ color: KP6_STAGE_COLOR[r.stage] || "var(--text-tertiary)" }}>{r.stage}</span>
                    <span className="tf-reasoning-msg">{r.msg}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {turn.text && (
          <div className="tf-turn-agent-text">
            {renderTurnText(turn.text)}
          </div>
        )}

        {turn.cites && turn.cites.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {turn.cites.map((c, i) => (
              <span key={i} className="tf-cite">
                <Icon name={c.icon || "link"} size={10}/>{c.label}
              </span>
            ))}
          </div>
        )}

        {turn.suggest && turn.suggest.length > 0 && (
          <div className="tf-suggest-row">
            {turn.suggest.map((s, i) => (
              <span key={i} className="tf-suggest">{s}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function renderTurnText(text) {
  if (Array.isArray(text)) return text.map((node, i) => <p key={i} style={{ margin: i ? "8px 0 0" : 0 }}>{node}</p>);
  return text;
}

// Build chat turns per route — mix of recent history + current "thinking" turn
function buildTurnsForRoute(route, persona) {
  const greet = persona === "coach" ? "我们一起来" : persona === "silent" ? "" : "我";
  const turns = {
    home: [
      {
        head: "今日早会简报",
        t: "09:00",
        session: "sx_a8c12f",
        reasoning: [
          { stage: "perceive", msg: "user.session.start · 09:00 早会触发" },
          { stage: "act/D1",   msg: "CRON 抓取 142 条爆款(02:14 完成)" },
          { stage: "act/D2",   msg: "fuse_signals 4 维 · 6 候选 · 1 P0" },
          { stage: "reason",   msg: "compose KP1 brief · P0 + 3 metrics + 4 signals" },
          { stage: "emit",     msg: "推送主控台 · 持久 banner", now: true },
        ],
        text: `${greet}把昨天 02:14 抓到的 142 条爆款 + 6 个本周可做的选题 + 昨天发的那条 24h 数据回流都看完了。今天最关键的是 1 条 P0:跨业务线机会「凌晨 3 点的阿尔卑斯卧铺」,Fresh 8.7,这周不做就过期。`,
        cites: [
          { icon: "trend", label: "KP1 简报" },
          { icon: "tag",   label: "t_002 P0" },
          { icon: "play-c", label: "+24h 回流" },
        ],
        suggest: ["选 t_002 进 D3", "看 6 个候选", "看昨天数据", "查我的产能"],
      },
    ],
    d1: [
      { user: "今天有什么新爆款?" },
      {
        head: "扫描完成",
        t: "刚才",
        session: "sx_a8c12f",
        reasoning: [
          { stage: "act/D1",   msg: "get_viral_videos(biz=意铁/英铁/美铁, t=24h)" },
          { stage: "observe",  msg: "142 条 · 抖音 67 / 小红书 48 / TK 27" },
          { stage: "act/D1",   msg: "score_q · top 9 ≥ 6.7" },
          { stage: "act/D1",   msg: "trend_cluster · 12 簇 · 「夜卧」「站台早餐」上升" },
          { stage: "audit",    msg: "filter sensitive + dup · drop 4" },
          { stage: "emit",     msg: "138 → D2.candidates · 3 进 P0 push", now: true },
        ],
        text: "142 条新爆款,9 条值得看。「夜卧」「站台早餐」两个簇上升最快;3 条直接进了今天的 P0 push,你在主控台能看到。粘个链接到下面,我给你拆 q-score。",
        cites: [{ icon: "trend", label: "12 簇趋势" }, { icon: "tag", label: "钩子库 +5" }],
        suggest: ["粘个链接给我看看", "show 趋势聚类", "show 钩子库"],
      },
    ],
    "d1-rewrite": [
      { user: "https://v.douyin.com/eurail_diary/凌晨3点..." },
      {
        head: "仿写中",
        t: "3.2s 前",
        session: "sx_d1_iv2",
        reasoning: [
          { stage: "act/D1",   msg: "fetch_video(@eurail_diary) ↳ ok 3.2s" },
          { stage: "observe",  msg: "原视频 q=9.2 · 钩子前 3 秒「凌晨 3 点」反差锚点" },
          { stage: "reason",   msg: "拆解 4 维归因 · 钩子库匹配 24 候选" },
          { stage: "act/D3",   msg: "gen_rewrite(style=数据/悬念/反差)", now: true, msg: "生成 3 条仿写候选 · ETA 8s" },
        ],
        text: "原视频很标准:钩子前 3 秒「凌晨 3 点」反差锚点,4 维归因都给你拆好了。现在生成 3 条不同风格的仿写,数据型 / 悬念型 / 反差型 各 1 条,8 秒后给你。",
        cites: [{ icon: "play-c", label: "原视频 q9.2" }, { icon: "tag", label: "hk_023 ROI 1.4×" }],
        suggest: ["只要悬念型", "改 60s 版本", "套我的账号风格"],
      },
    ],
    "d1-attrib": [
      {
        head: "归因完成",
        session: "sx_d1_attr",
        reasoning: [
          { stage: "act/D1",   msg: "fetch_video · 0.8s" },
          { stage: "act/D1",   msg: "segment(0/3/15/30/45s)" },
          { stage: "reason",   msg: "归因 4 维 · 钩子 / 信息 / 节奏 / 情感" },
          { stage: "act/D1",   msg: "match_hooks · 库内 hk_023 · 9.2/10" },
          { stage: "emit",     msg: "组装 4 维卡片", now: true },
        ],
        text: "为什么爆?4 维都拆了:钩子前 3 秒「凌晨 3 点」反差锚点(9.2)+ 跨业务线稀缺 + 时段冷启 + 钩子库匹配度 9.2。直接复用 hk_023 钩子写仿写,历史 ROI 1.4×。",
        cites: [{ icon: "tag", label: "hk_023" }, { icon: "trend", label: "归因数据" }],
        suggest: ["套这个钩子写仿写", "看 hk_023 全部用例"],
      },
    ],
    "d1-trends": [
      {
        head: "聚类完成",
        session: "sx_d1_tr",
        reasoning: [
          { stage: "act/D1",   msg: "embedding(142 videos)" },
          { stage: "act/D1",   msg: "cluster(k=auto) · 12 簇" },
          { stage: "observe",  msg: "速率前 3:夜卧 +47% / 早餐 +32% / 旧站台 +18%" },
          { stage: "emit",     msg: "簇网格", now: true },
        ],
        text: "近 7 天 142 条 · 12 簇。「夜卧」「站台早餐」是热度最快上升的两簇,刚好和你 D2 的 P0 选题一致。",
        suggest: ["把「夜卧」加进选题候选", "看「站台早餐」原视频"],
      },
    ],
    "d1-hooks": [
      {
        head: "钩子库 248 条",
        session: "sx_d1_hk",
        reasoning: [
          { stage: "act/D1",   msg: "scan_hooks · 全库 248" },
          { stage: "audit",    msg: "完播率前 10% 自动入库" },
          { stage: "emit",     msg: "按 ROI 排序展示", now: true },
        ],
        text: "钩子库自动维护,完播率前 10% 入库。每条标好风格、ROI、复用次数。你常用的 hk_023(凌晨反差)历史复用 14 次,ROI 1.4×。",
        suggest: ["按风格筛选", "导出 top 20"],
      },
    ],
    d2: [
      { user: "本周可做哪些选题?" },
      {
        head: "6 个候选",
        t: "08:55",
        session: "sx_d2_ti",
        reasoning: [
          { stage: "act/D2",   msg: "fuse(viral + trend + history + calendar)" },
          { stage: "observe",  msg: "12 候选 · fresh ≥ 6.5" },
          { stage: "act/D2",   msg: "history_dedup · drop 5(已做过)" },
          { stage: "act/D2",   msg: "calendar_window(5/1 黄金周, T-3w)" },
          { stage: "audit",    msg: "P0 阈值 ≥ 8.5 · 1 命中(t_002)" },
          { stage: "emit",     msg: "6 张选题卡 · 1 P0", now: true },
        ],
        text: "本周 6 个能做的,1 个 P0(t_002)跨业务线机会窗口只有这周。其余 5 个普通选题,2 个对位 5/1 黄金周 T-3w 窗口。",
        cites: [{ icon: "calendar", label: "5/1 营销日历" }, { icon: "tag", label: "t_002 P0" }],
        suggest: ["P0 立即开始", "show 营销日历", "排个本周计划"],
      },
    ],
    "d2-topic": [
      {
        head: "选题 t_002 详情",
        session: "sx_d2_t002",
        reasoning: [
          { stage: "act/D2",   msg: "get_topic_lb(t_002)" },
          { stage: "observe",  msg: "4 维归因 · fresh 8.7" },
          { stage: "act/D3",   msg: "get_hooks(biz=意铁) · 5 候选" },
          { stage: "emit",     msg: "选题详情卡", now: true },
        ],
        text: "选题 t_002「凌晨 3 点的阿尔卑斯卧铺」· 4 维归因都在这,5 条钩子建议按风格分类。点「→ 写脚本」我会触发 C2.1,带选题+钩子进 D3 编辑器。",
        cites: [{ icon: "tag", label: "fresh 8.7" }, { icon: "trend", label: "4 维归因" }],
        suggest: ["立刻写脚本", "换钩子风格", "查这条历史相关"],
      },
    ],
    "d2-migrate": [
      { user: "把英铁这条迁到意铁" },
      {
        head: "迁移完成 · 2 处需确认",
        session: "sx_d2_mig",
        reasoning: [
          { stage: "perceive", msg: "user.click → 跨业务线迁移" },
          { stage: "reason",   msg: "diff(原 vs 迁移)· 自动替换路线 + 价格" },
          { stage: "audit",    msg: "标红 2 处文化锚点 · 哈利波特 / 苏格兰威士忌" },
          { stage: "emit",     msg: "等用户逐项确认", now: true, warn: true },
        ],
        text: "路线、价格、标题已自动改完。但 2 处文化锚点(哈利波特、苏格兰威士忌)需要你确认替代,我推荐:哈利波特 → 罗密欧朱丽叶;威士忌 → 格拉帕酒。",
        suggest: ["接受我的推荐", "我自己改", "全部确认 → 立项"],
      },
    ],
    "d2-cal": [
      {
        head: "营销日历对位",
        session: "sx_d2_cal",
        reasoning: [
          { stage: "act/D2",   msg: "load_calendar(future=6w)" },
          { stage: "act/D2",   msg: "match topics × windows" },
          { stage: "emit",     msg: "8 张选题命中节点", now: true },
        ],
        text: "5/1 黄金周是 5 月核心节点,提前 3 周窗口已经开始,你有 6 张选题卡命中。其他节点(母亲节、520)还有窗口期。",
        suggest: ["排个 4 周节奏", "看 520 选题"],
      },
    ],
    d3: [
      { user: "C2.1 · 把 t_002 写成 45s 脚本" },
      {
        head: "脚本生成 · 5 维评分",
        t: "刚才",
        session: "sx_d3_pov",
        reasoning: [
          { stage: "perceive", msg: "user.click → [→ 写脚本] · t_002" },
          { stage: "reason",   msg: "intent.classify ↳ C2.1 · 0.94" },
          { stage: "act/D3",   msg: "knowledge_search · 5 hits" },
          { stage: "act/D3",   msg: "get_hooks(biz=意铁) · 12 候选 · ROI ≥0.9×" },
          { stage: "act/D3",   msg: "gen_script(seg=5, len=45s) · LLM streaming" },
          { stage: "observe",  msg: "draft.v0 · 1132 tokens · 8.5s" },
          { stage: "act/D3",   msg: "score_5dim · 钩 8.2/结 7.8/节 8.5/信 7.5/情 8.0" },
          { stage: "audit",    msg: "audit_script(strict) · 1 warn", warn: true, now: true },
        ],
        text: "5 段 45s 脚本生成完了,综合 7.6/10。钩子段套用了 hk_023(历史 ROI 1.4×)。预审有 1 个 warn:段 ② 「全意大利唯一的夜卧」可能触夸大,建议改成「意大利少见的夜卧」。",
        cites: [{ icon: "tag", label: "sc_45s_pov_v3" }, { icon: "tag", label: "hk_023" }, { icon: "alert", label: "1 warn" }],
        suggest: ["接受改写建议", "换个钩子", "强制继续 → 找素材"],
      },
    ],
    "d3-hooks": [
      { user: "段 ① 多给我几个钩子风格" },
      {
        head: "5 类风格 · 各 1 候选",
        session: "sx_d3_hk",
        reasoning: [
          { stage: "act/D3",   msg: "extract_context(seg=1)" },
          { stage: "act/D3",   msg: "gen_hook(style=数据/反差/疑问/故事/共鸣)" },
          { stage: "act/D3",   msg: "estimate_roi(history=hook_lib)" },
          { stage: "act/D3",   msg: "synthesize_tts(voice=user_pack)", now: true },
          { stage: "emit",     msg: "5 候选 · 各带试听" },
        ],
        text: "5 类风格各 1 条,带 ROI 和你音库的 TTS 试听。数据型 ROI 1.4× 最高,但「@意铁日记」账号风格更适合悬念型。",
        suggest: ["选悬念型", "再来 5 条反差风格", "全部 A/B 测一下"],
      },
    ],
    "d3-audit": [
      {
        head: "预审 strict · 2 处需关注",
        session: "sx_d3_audit",
        reasoning: [
          { stage: "audit",    msg: "audit_script(strict)" },
          { stage: "audit",    msg: "find · 2 warn(夸大词 + CTA 不清晰)" },
          { stage: "act/D3",   msg: "gen_rewrite × 2~3 / 处" },
          { stage: "emit",     msg: "建议挂在对应段", now: true, warn: true },
        ],
        text: "2 处 warn:段 ② 夸大词、段 ⑤ CTA 不清晰。每处 2-3 条改写建议,可以单独应用或全部应用。warn 不阻断,但发布前会再审一次。",
        suggest: ["全部应用", "我自己改", "强制继续"],
      },
    ],
    "d3-accounts": [
      {
        head: "3 账号差异化",
        session: "sx_d3_acc",
        reasoning: [
          { stage: "act/D3",   msg: "load_account_profiles(3)" },
          { stage: "act/D3",   msg: "rewrite_per_segment(style=account)" },
          { stage: "emit",     msg: "3 版本 + 差异标红", now: true },
        ],
        text: "学了你 3 个账号过去 10 条的风格,生成 3 个差异化版本,差异已经标红。@意铁日记 偏文艺;@铁旅快报 偏数据;@意大利铁路 偏官方。",
        suggest: ["发 3 个不同账号", "只发 @意铁日记"],
      },
    ],
    d4: [
      { user: "C3.1 · 给 sc_45s_pov_v3 找素材" },
      {
        head: "5 段并行召回 · 1 硬缺口",
        t: "刚才",
        session: "sx_d4_recall",
        reasoning: [
          { stage: "perceive", msg: "user.click → [→ 找素材]" },
          { stage: "reason",   msg: "intent.classify ↳ C3.1 · 0.97" },
          { stage: "act/D4",   msg: "parse_script · 关键词 [凌晨,窗外,阿尔卑斯,亲子,CTA]" },
          { stage: "act/D4",   msg: "recall(top=5/段) · cosine" },
          { stage: "observe",  msg: "段 ① 0.92 / ② 0.90 / ③ 0.85 / ④ 0.42 ⚠ / ⑤ 0.95", warn: true },
          { stage: "audit",    msg: "detect_gaps · 段 ④ CTA 硬缺口", now: true, warn: true },
        ],
        text: "5 段并行召回完了。段 ①②③⑤ 都充足,但段 ④「亲子互动 · 儿子指窗外」是硬缺口 — 库内平均匹配 0.42,远低于阈值 0.6。亲子镜位库存不足,需要你做 KP3 三选一决策。",
        cites: [{ icon: "alert", label: "1 硬缺口" }, { icon: "tag", label: "MaterialPack" }],
        suggest: ["去做 KP3 决策", "我推:补采(B)", "先看替代品"],
      },
    ],
    "d4-gap": [
      {
        head: "KP3 三选一",
        session: "sx_d4_gap",
        reasoning: [
          { stage: "act/D4",   msg: "eval_alternatives · top-5 · max 0.51" },
          { stage: "act/D4",   msg: "build_supply_list(6 镜位) · ETA 18h ¥120" },
          { stage: "act/D4",   msg: "preview_drop_seg · 时长 -7s · 钩 -1.2" },
          { stage: "emit",     msg: "三选一卡 · 互斥", now: true },
        ],
        text: "三选一卡都准备好了,30min 内可撤。我推荐 B 补采:这个亲子镜位库未来 30 天预估能复用 4 次,摊销下来值。如果赶时间就 A 用替代品,但合成感会强。",
        suggest: ["选 B(补采)", "选 A(替代)", "选 C(删段)"],
      },
    ],
    "d4-supply": [
      {
        head: "补采派单 sup_417",
        session: "sx_d4_sup",
        reasoning: [
          { stage: "act/D4",   msg: "dispatch(6 镜位) · ok" },
          { stage: "observe",  msg: "2 采集中 / 4 排队 · ETA 18h" },
          { stage: "emit",     msg: "回流后台等待 · 完成会推 P1", now: true },
        ],
        text: "派单成功,6 个镜位:2 个采集中,4 个排队,总 ETA 18h,预算 ¥120。你不用等这里 — 我完成会推 P1 给你,先去做 D5/D6。",
        suggest: ["不等了,先去 D5", "看派单详情"],
      },
    ],
    "d4-upload": [
      {
        head: "12 条入库",
        session: "sx_d4_up",
        reasoning: [
          { stage: "act/D4",   msg: "upload(12) · ok" },
          { stage: "act/D4",   msg: "embedding · ok" },
          { stage: "act/D4",   msg: "auto_tag + gen_usage(5/clip)", now: true },
        ],
        text: "12 条新素材自动 embedding + 打标 + 预生成 5 种用法说明。你可以接受标签或手动改。",
        suggest: ["全部接受", "查看打标结果"],
      },
    ],
    d5: [
      { user: "C5.1 · 自动粗剪" },
      {
        head: "粗剪完成 · 3 条 AI 建议",
        t: "刚才",
        session: "sx_d5_proj",
        reasoning: [
          { stage: "perceive", msg: "user.click → [→ 自动粗剪]" },
          { stage: "reason",   msg: "plan: smart_cut → subtitle → align → cover" },
          { stage: "act/D5",   msg: "smart_cut(seg=5, ratio=9:16) · 14 clips" },
          { stage: "observe",  msg: "timeline 4 轨 · 00:42.4" },
          { stage: "act/D5",   msg: "gen_subtitle(whisper-large-v3)" },
          { stage: "act/D5",   msg: "align_check · drift 0.32s @23-25s ⚠", warn: true },
          { stage: "act/D5",   msg: "auto_align(word) · 0.32 → 0.05 ✓" },
          { stage: "act/D5",   msg: "gen_cover(top=3)", now: true },
        ],
        text: "粗剪好了:14 clips · 4 轨时间线 · 42.4s。我自己跑了 3 个建议:字幕 23-25s 错位 0.32s 已自修 / 段 12s 口癖「嗯」可剪 / 段 28-30s 节奏略平。三条一键修都安全(都有 5 秒撤销窗)。",
        cites: [{ icon: "scissor", label: "max_proj_a8c12f" }, { icon: "image", label: "3 封面候选" }],
        suggest: ["三条全部接受", "只接受字幕修", "看封面 3 候选"],
      },
    ],
    "d5-cover": [
      {
        head: "3 封面候选",
        session: "sx_d5_cv",
        reasoning: [
          { stage: "act/D5",   msg: "extract_keyframe · 14 candidates" },
          { stage: "act/D5",   msg: "subject_detect + roi_score" },
          { stage: "act/D5",   msg: "title_position_gen", now: true },
        ],
        text: "3 候选 · q-score 0.8 / 0.7 / 0.6。第 1 张主体居中、对比度高,历史封面 ROI 最匹配。",
        suggest: ["选第 1 张", "都试试 A/B"],
      },
    ],
    d6: [
      { user: "审核 + 一键发布" },
      {
        head: "三平台错峰排程",
        t: "刚才",
        session: "sx_d6_pub",
        reasoning: [
          { stage: "perceive", msg: "user.click → [→ 审核 + 发布]" },
          { stage: "reason",   msg: "plan: audit → caption×3 → schedule" },
          { stage: "act/D6",   msg: "audit_content · 5/6 通过 · 1 警告(路人侧脸)", warn: true },
          { stage: "act/D6",   msg: "auto_fix(blur_face)@23.5s · ok" },
          { stage: "act/D6",   msg: "gen_caption × XHS / 抖音 / TK" },
          { stage: "act/D6",   msg: "schedule(错峰 19:00 / 19:10 / 19:20)", now: true },
          { stage: "emit",     msg: "PublishJob job_3a7c · 撤回窗 30min" },
        ],
        text: "合规 5/6 通过,1 处路人侧脸 23.5s 自动加蒙版(可 ⌘Z 撤)。三平台文案差异化生成完了,错峰 19:00 / 19:10 / 19:20 — AI 推荐这是本业务线 ROI 峰值。30min 内可撤。",
        cites: [{ icon: "shield", label: "合规通过" }, { icon: "send", label: "job_3a7c" }],
        suggest: ["确认排程", "改时间", "撤销蒙版"],
      },
    ],
    "d6-metrics": [
      {
        head: "+24h 数据回流",
        t: "今晨 09:00",
        session: "sx_d6_met",
        reasoning: [
          { stage: "act/D6",   msg: "fetch_post_metrics × 3 平台" },
          { stage: "reason",   msg: "vs 基线对比 · TK ↑3.1× 大爆款" },
          { stage: "act/D6",   msg: "update_hook_lib · hk_023 A → S" },
          { stage: "act/D3",   msg: "draft_extensions × 3", now: true },
        ],
        text: "昨天发的 sc_45s_pov_v3 数据回来了:TK ↑3.1× 是大爆款,XHS ↑1.2×,抖音 ↓0.8×。钩子 hk_023 已自动从 A 升级到 S。我起草了 3 条延伸方案,推荐「跨业务线迁移」(英铁版本)预估 ROI 1.1× — 30min 内推送窗口,趁热打铁。",
        cites: [{ icon: "trend", label: "TK +3.1×" }, { icon: "tag", label: "hk_023 → S" }],
        suggest: ["选英铁版本", "看完整数据", "起草第 4 个延伸"],
      },
    ],
  };
  return turns[route] || turns.home;
}

function aiContextFor(route, persona) {
  const greet = persona === "coach" ? "我们一起来" : persona === "silent" ? "" : "我已经";
  const map = {
    home: {
      session: "sx_a8c12f",
      now: `${greet}把今天最值得看的 3 条爆款 + 6 个本周可做的选题 + 昨天 24h 的数据回流整理好了。早会先看 P0,有 1 条「凌晨 3 点的阿尔卑斯卧铺」是跨业务线机会。`,
      steps: [
        { t: "02:14 抓取 142 条新爆款", done: true },
        { t: "08:55 融合 4 维信号 → 6 张选题卡", done: true },
        { t: "09:00 生成今日早会简报", done: true },
        { t: "等你选 1 条进 D3 写脚本", now: true },
        { t: "C2.1 → C3.1 → C5.1 → I6.2 一条龙", eta: "ETA 38min" },
      ],
      nudgeTitle: "我推荐",
      nudge: "选「凌晨 3 点的阿尔卑斯卧铺」开始 — Fresh 8.7,跨业务线稀缺,钩子 hk_023 历史 ROI 1.4×。",
    },
    d1: {
      session: "sx_a8c12f",
      now: "我每天 02:14 自动从抖音/小红书/TK 抓取意铁、英铁、美铁三业务线的爆款,去重打标后按 q-score 排序。今天 142 条,top 9 给你。",
      steps: [
        { t: "CRON 抓取(02:14)", done: true },
        { t: "q-score 排序 + 簇分析", done: true },
        { t: "P0 过滤(阈值 ≥ 8.5)", done: true },
        { t: "等你点开任一条进入归因", now: true },
      ],
      nudgeTitle: "省时建议",
      nudge: "粘个链接到上面输入框,我 5 秒给你 q-score、30 秒给 3 条仿写候选。",
    },
    "d1-rewrite": {
      session: "sx_d1_iv2",
      now: "你刚粘了 @eurail_diary 的链接。我 3.2s 抓到了原视频,正在给你拆 q-score 和 3 条仿写候选(每条不同钩子风格)。",
      steps: [
        { t: "抓取原视频(3.2s)", done: true },
        { t: "q-score 拆解 4 维", done: true },
        { t: "钩子库匹配 24 候选", done: true },
        { t: "生成 3 条仿写(数据/悬念/反差)", now: true, eta: "8s" },
      ],
      nudge: "选第 1 条「数据型」就好 — 跟原视频钩子结构一致,ROI 预估 1.4×。",
    },
    "d1-attrib": {
      session: "sx_d1_attr",
      now: "我从 4 维拆解了这条为什么爆:钩子前 3 秒「凌晨 3 点」反差锚点 + 跨业务线稀缺 + 时段冷启 + 钩子库匹配度 9.2/10。",
      steps: [
        { t: "时间轴段切(0/3/15/30/45s)", done: true },
        { t: "归因 4 维计算", done: true },
        { t: "钩子库匹配", done: true },
        { t: "推 3 个仿写动作", now: true },
      ],
      nudge: "钩子 hk_023 历史 ROI 1.4× — 直接「→ 写仿写」就行,我会自动套用。",
    },
    d2: {
      session: "sx_d2_ti",
      now: "我把 4 维信号(选题热度 + 上升关键词 + 历史查重 + 营销日历)融合成 6 张选题卡,Fresh 排序。1 条 P0(t_002),5 条普通。",
      steps: [
        { t: "融合 4 维信号", done: true },
        { t: "历史查重(90d)", done: true },
        { t: "营销日历对位(5/1 黄金周)", done: true },
        { t: "等你选卡片进 D3", now: true },
      ],
      nudge: "P0 的 t_002 跨业务线机会窗口只有这周,建议优先做。",
    },
    "d2-topic": {
      session: "sx_d2_t002",
      now: "选题 t_002 的 4 维归因都在这。每个数据源都可以点进去看原始信号。我还给了 5 条钩子建议,按风格分类。",
      steps: [
        { t: "拉取归因 4 维", done: true },
        { t: "生成钩子 5 候选", done: true },
        { t: "等你点 [→ 写脚本]", now: true },
      ],
      nudge: "点「→ 写脚本」我会触发 C2.1,把这条选题 + 钩子建议带进 D3 编辑器。",
    },
    "d2-migrate": {
      session: "sx_d2_mig",
      now: "我已经把英铁原版迁到意铁:路线/价格/标题已自动改;但 2 处文化锚点(哈利波特、苏格兰威士忌)需要你确认替代。",
      steps: [
        { t: "Diff 计算(原 vs 迁移)", done: true },
        { t: "自动替换路线 + 价格", done: true },
        { t: "标红文化锚点", done: true },
        { t: "等你逐项确认", now: true },
      ],
      nudge: "我推荐:哈利波特 → 罗密欧朱丽叶;威士忌 → 格拉帕酒。",
    },
    "d2-cal": {
      session: "sx_d2_cal",
      now: "我把 5 月营销日历贴在选题轴上 — 黄金周 5/1 是核心节点,提前 3 周窗口已经开始,你有 6 张选题卡命中。",
      steps: [
        { t: "对位营销日历", done: true },
        { t: "标记 T-3w/T-1w/T-0 窗口", done: true },
        { t: "等你点节点钻取", now: true },
      ],
    },
    d3: {
      session: "sx_d3_pov",
      now: "脚本 sc_45s_pov_v3 已经按 5 段结构生成 · 钩子段套用了 hk_023(历史 ROI 1.4×)· 5 维评分 7.6/10 · 1 个夸大词警告。",
      steps: [
        { t: "knowledge_search · 5 hits", done: true },
        { t: "生成 5 段(45s)", done: true },
        { t: "5 维评分", done: true },
        { t: "audit_script(strict) · 1 warn", now: true },
      ],
      nudge: "段 ② 的「全意大利唯一的夜卧」可能触夸大,建议改成「意大利少见的夜卧」。",
    },
    "d3-hooks": {
      session: "sx_d3_hk",
      now: "5 类风格都给你了 — 数据 / 反差 / 疑问 / 故事 / 共鸣。每条带 ROI 和 TTS 试听(用你的音库)。",
      steps: [
        { t: "提取段 ① 上下文", done: true },
        { t: "5 类钩子各 1 候选生成", done: true },
        { t: "ROI 估算(钩子库历史)", done: true },
        { t: "等你选 1 条采用", now: true },
      ],
      nudge: "数据型 ROI 1.4× 最高,但你的「@意铁日记」账号风格更适合悬念型。",
    },
    "d3-audit": {
      session: "sx_d3_audit",
      now: "脚本预审 strict 模式跑完 — 2 处需关注:夸大词 + CTA 不清晰。改写建议挂在对应段上,你可以单独应用或全部应用。",
      steps: [
        { t: "audit_script(strict)", done: true },
        { t: "标记 2 处 warn", done: true },
        { t: "为每处生成 2-3 改写建议", done: true },
        { t: "等你逐项确认或强制继续", now: true },
      ],
      nudge: "都是 warn 级,不阻断 — 你也可以「强制继续」,但发布前会再审一次。",
    },
    "d3-accounts": {
      session: "sx_d3_acc",
      now: "我学了你 3 个账号过去 10 条的风格画像,生成了同一脚本的 3 个账号版本。差异已经标红。",
      steps: [
        { t: "拉取 3 账号风格画像", done: true },
        { t: "段级风格化重写", done: true },
        { t: "等你切 tab 比对", now: true },
      ],
    },
    "d1-trends": {
      session: "sx_d1_tr",
      now: "我对最近 7 天 142 条爆款做了主题聚类 · 12 簇 · 「夜卧」「站台早餐」是热度上升最快的两簇。",
      steps: [
        { t: "embedding 聚类", done: true },
        { t: "趋势速率计算", done: true },
        { t: "等你点簇钻取", now: true },
      ],
    },
    "d1-hooks": {
      session: "sx_d1_hk",
      now: "钩子库 248 条 · 按完播率前 10% 提取 · 每条标好风格、ROI、复用次数。",
      steps: [
        { t: "全库扫描", done: true },
        { t: "ROI 排序", done: true },
        { t: "等你 pick", now: true },
      ],
    },
    d4: {
      session: "sx_d4_recall",
      now: "我按脚本 5 段并行召回素材 · 段 ①②③⑤ 充足,但段 ④ CTA「亲子互动」硬缺口(平均匹配 0.42 < 0.6),已弹 KP3 决策。",
      steps: [
        { t: "parse_script · 5 段关键词", done: true },
        { t: "并行 recall(top=5/段)", done: true },
        { t: "detect_gaps · 1 硬缺口", done: true },
        { t: "等你 KP3 三选一", now: true },
      ],
      nudgeTitle: "我会推荐",
      nudge: "选 B 补采 — 这个亲子镜位库未来 30 天预估能复用 4 次,摊销下来值。",
    },
    "d4-gap": {
      session: "sx_d4_gap",
      now: "硬缺口决策 · 三选一互斥 · 30min 内可撤销。每个选项的 ETA 和 ROI 都算好了。",
      steps: [
        { t: "替代 top-5 评估", done: true },
        { t: "补采清单生成", done: true },
        { t: "「删段」回写脚本预演", done: true },
        { t: "等你三选一", now: true },
      ],
    },
    "d4-supply": {
      session: "sx_d4_sup",
      now: "补采任务 sup_417 已派单 · 6 个镜位 · 2 个采集中 · 4 个排队 · ETA 18h · 预算 ¥120。",
      steps: [
        { t: "派单 6 个镜位", done: true },
        { t: "已派出 2 / 6", done: true },
        { t: "等待回流(后台)", now: true, eta: "ETA 18h" },
      ],
      nudge: "你不用等这里 — 我推完成会推 P1,先去做 D5/D6。",
    },
    "d4-upload": {
      session: "sx_d4_up",
      now: "12 条新素材正在自动 embedding + 打标 + 预生成 5 种用法说明。你可以接受标签或手动改。",
      steps: [
        { t: "上传 12 条", done: true },
        { t: "embedding 完成", done: true },
        { t: "打标 + 用法生成", now: true, eta: "30s" },
      ],
    },
    d5: {
      session: "sx_d5_proj",
      now: "粗剪好了 · 14 clips · 4 轨时间线 · 我自己在跑 3 个建议:字幕 23-25s 错位 0.32s ⚠ / 段 12s 口癖「嗯」/ 段 28-30s 节奏略平。",
      steps: [
        { t: "smart_cut(9:16)", done: true },
        { t: "字幕(whisper-large-v3)", done: true },
        { t: "align_check + 自修正", done: true },
        { t: "等你逐条确认建议", now: true },
      ],
      nudge: "三条建议一键修都安全(都有 5 秒撤销窗),想稳就先全部接受再人工微调。",
    },
    "d5-cover": {
      session: "sx_d5_cv",
      now: "我从关键帧里挑了 3 个候选 · 主体识别 + 历史封面 ROI 评分 · q-score 分别 0.8 / 0.7 / 0.6。",
      steps: [
        { t: "关键帧抽取", done: true },
        { t: "主体识别", done: true },
        { t: "标题位置生成", done: true },
        { t: "等你 3 选 1", now: true },
      ],
    },
    d6: {
      session: "sx_d6_pub",
      now: "合规审 5/6 通过 · 1 处路人侧脸 23.5s 已自动加蒙版(你可以 ⌘Z 撤)· 三平台文案差异化生成 · 错峰排程 19:00/19:10/19:20。",
      steps: [
        { t: "audit_content · 6 项", done: true },
        { t: "auto_fix · 路人侧脸", done: true },
        { t: "gen_caption × 3 平台", done: true },
        { t: "schedule · 三平台错峰", now: true },
      ],
      nudge: "AI 推荐 19:00-21:00 是本业务线 ROI 峰值。30min 内可撤。",
    },
    "d6-metrics": {
      session: "sx_d6_met",
      now: "+24h 数据回流来了 · TK ↑3.1× 是大爆款,钩子 hk_023 已自动从 A 升级到 S。我起草了 3 条延伸方案,选 1 条进 D3。",
      steps: [
        { t: "fetch_post_metrics × 3", done: true },
        { t: "vs 基线对比", done: true },
        { t: "钩子库 ROI 更新 A → S", done: true },
        { t: "起草 3 条延伸 · 等你选", now: true },
      ],
      nudgeTitle: "我推荐",
      nudge: "「跨业务线迁移」(英铁版本)预估 ROI 1.1× — 30min 内推送窗口,趁热打铁。",
    },
  };
  return map[route] || map.home;
}

window.ShellTopbar = ShellTopbar;
window.ShellSidebar = ShellSidebar;
window.CmdPalette = CmdPalette;
window.LogDrawer = LogDrawer;
window.AIContextRail = AIContextRail;
window.AIConversationPanel = AIConversationPanel;
