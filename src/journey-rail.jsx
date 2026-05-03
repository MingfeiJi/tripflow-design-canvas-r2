// src/journey-rail.jsx · 旅程时间轴 + KP 仪式节点 + 记忆层回流 toast
// Wired into shell as a top rail (under topbar, above main).

const { useState: jrS, useEffect: jrE, useRef: jrR } = React;

// ─────── Journey timeline data: T0 → T8 ───────
// Each node maps to a moment in 璐璐's day, the route to surface,
// and the dominant business domain. KP flags trigger ceremony styling.
const JOURNEY = [
  { id: "T0", time: "02:14", label: "前夜抓取",   sub: "D1 CRON · 142 条爆款", route: "d1",          domain: "d1", icon: "moon" },
  { id: "T1", time: "08:55", label: "早会简报",   sub: "KP1 · 早起决定",       route: "home",        domain: "*",  kp: "KP1", icon: "alert" },
  { id: "T2", time: "09:08", label: "选题立项",   sub: "KP2 · t_002 P0",       route: "d2-topic",    domain: "d2", kp: "KP2", icon: "tag" },
  { id: "T3", time: "09:12", label: "脚本生成",   sub: "D3 · 5 段 45s · 7.6",  route: "d3",          domain: "d3", icon: "edit" },
  { id: "T4", time: "09:18", label: "素材召回",   sub: "D4 · 段 ④ 0.42 ⚠",    route: "d4",          domain: "d4", icon: "image" },
  { id: "T5", time: "09:20", label: "缺口决策",   sub: "KP3 · 三选一",         route: "d4-gap",      domain: "d4", kp: "KP3", icon: "alert" },
  { id: "T6", time: "09:24", label: "自动粗剪",   sub: "D5 · 14 clips · 42.4s", route: "d5",         domain: "d5", icon: "scissor" },
  { id: "T7", time: "09:38", label: "审核排程",   sub: "D6 · 三平台错峰 19:00", route: "d6",         domain: "d6", icon: "send" },
  { id: "T8", time: "+24h",  label: "数据回流",   sub: "记忆层 · hk_023 A→S",   route: "d6-metrics", domain: "d6", kp: "+24h", icon: "trend" },
];

// Map a route to the closest journey index. Used to highlight current position.
function routeToJourneyIdx(route) {
  // Direct match
  const direct = JOURNEY.findIndex(n => n.route === route);
  if (direct >= 0) return direct;
  // Fall back to domain match
  if (route === "home") return 1;
  if (route.startsWith("d1")) return 0;
  if (route.startsWith("d2")) return 2;
  if (route.startsWith("d3")) return 3;
  if (route === "d4-gap" || route === "d4-supply") return 5;
  if (route.startsWith("d4")) return 4;
  if (route.startsWith("d5")) return 6;
  if (route === "d6-metrics") return 8;
  if (route.startsWith("d6")) return 7;
  return -1;
}

// "Next step" hint for each node — shown in the rail's right side.
function nextStepFor(idx) {
  const NEXT = [
    { label: "→ 早会看 P0",         to: "home" },
    { label: "→ 立项 t_002",        to: "d2-topic" },
    { label: "→ 写脚本 (D3)",       to: "d3" },
    { label: "→ 找素材 (D4)",       to: "d4" },
    { label: "→ KP3 缺口决策",      to: "d4-gap" },
    { label: "→ 粗剪 (D5)",         to: "d5" },
    { label: "→ 审核排程 (D6)",     to: "d6" },
    { label: "→ +24h 看数据",       to: "d6-metrics" },
    { label: "✓ 沉淀至记忆层",      to: null, done: true },
  ];
  return NEXT[idx] || null;
}

// ─────── Top rail ───────
function JourneyRail() {
  const { route, setRoute } = useApp();
  const idx = routeToJourneyIdx(route);
  const next = idx >= 0 ? nextStepFor(idx) : null;
  const cur = idx >= 0 ? JOURNEY[idx] : null;

  return (
    <div className="tf-jrail">
      <div className="tf-jrail-meta">
        <span className="tf-jrail-tag">JOURNEY</span>
        <span className="tf-jrail-meta-label">璐璐 · Mon Apr 30</span>
      </div>

      <div className="tf-jrail-track">
        {JOURNEY.map((n, i) => {
          const isCurrent = i === idx;
          const isPast = idx >= 0 && i < idx;
          const isFuture = idx >= 0 && i > idx;
          const cls = "tf-jrail-node"
            + (isCurrent ? " is-current" : "")
            + (isPast ? " is-past" : "")
            + (isFuture ? " is-future" : "")
            + (n.kp ? " is-kp" : "");
          return (
            <React.Fragment key={n.id}>
              {i > 0 && <span className={"tf-jrail-conn" + (isPast || isCurrent ? " is-past" : "")}/>}
              <div className={cls} onClick={() => setRoute(n.route)} title={`${n.id} · ${n.time} · ${n.label}`}>
                <span className="tf-jrail-dot" data-domain={n.domain}/>
                <span className="tf-jrail-time">{n.time}</span>
                <span className="tf-jrail-label">
                  {n.kp && <span className="tf-jrail-kp">{n.kp}</span>}
                  {n.label}
                </span>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      <div className="tf-jrail-next">
        {cur && (
          <span className="tf-jrail-cur">
            <span className="tf-jrail-cur-id">{cur.id}</span>
            <span style={{ opacity: 0.55 }}>·</span>
            <span>{cur.sub}</span>
          </span>
        )}
        {next && !next.done && (
          <span className="tf-jrail-go" onClick={() => next.to && setRoute(next.to)}>
            {next.label}
            <span style={{ marginLeft: 4, opacity: 0.6 }}>↵</span>
          </span>
        )}
        {next && next.done && (
          <span className="tf-jrail-done">{next.label}</span>
        )}
      </div>
    </div>
  );
}

// ─────── Memory-loop toast ───────
// When user lands on d6-metrics, surface a "已沉淀到记忆层" toast that
// itemizes what flowed back: hooks, style, topic templates, max profile.
function MemoryLoopToast() {
  const { route } = useApp();
  const [open, setOpen] = jrS(false);
  const [seen, setSeen] = jrS(false);

  jrE(() => {
    if (route === "d6-metrics" && !seen) {
      // Delay so it feels like the回流 just landed
      const t = setTimeout(() => { setOpen(true); setSeen(true); }, 600);
      return () => clearTimeout(t);
    }
  }, [route, seen]);

  if (!open) return null;
  return (
    <div className="tf-loop-toast">
      <div className="tf-loop-toast-head">
        <span className="tf-loop-toast-pulse"/>
        <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-primary)", letterSpacing: "0.02em" }}>
          +24H 已沉淀到记忆层
        </span>
        <span style={{ flex: 1 }}/>
        <span style={{ fontSize: 9, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>09:00:14 · auto</span>
        <button className="tf-icon-btn" style={{ width: 20, height: 20 }} onClick={() => setOpen(false)}>
          <Icon name="x" size={11}/>
        </button>
      </div>
      <div className="tf-loop-toast-body">
        <LoopRow icon="tag"   target="钩子库"     change="hk_023 A → S"      delta="+ROI 1.4× → 1.7×" hot/>
        <LoopRow icon="copy"  target="脚本风格库" change="@意铁日记 风格指纹更新" delta="POV + 反差 +12%"/>
        <LoopRow icon="film"  target="选题模板"   change="t_002 模板入库"     delta="复用预测 4 次/30d"/>
        <LoopRow icon="users" target="max 个人偏好" change="偏好向量更新"      delta="夜卧 +0.18"/>
      </div>
      <div className="tf-loop-toast-foot">
        <span style={{ flex: 1, fontSize: 10, color: "var(--text-tertiary)" }}>
          下一条选题/脚本生成时,这些会被自动调用
        </span>
        <span className="tf-loop-toast-cta">查看回流详情 →</span>
      </div>
    </div>
  );
}

function LoopRow({ icon, target, change, delta, hot }) {
  return (
    <div className="tf-loop-row">
      <Icon name={icon} size={11} color="var(--text-tertiary)"/>
      <span className="tf-loop-target">{target}</span>
      <span className="tf-loop-arrow">←</span>
      <span className="tf-loop-change">{change}</span>
      <span style={{ flex: 1 }}/>
      <span className={"tf-loop-delta" + (hot ? " is-hot" : "")}>{delta}</span>
    </div>
  );
}

// ─────── KP ceremony banner ───────
// Renders an inline ceremony header at the top of KP routes (KP1/KP2/KP3/+24h).
// Use inside specific screens to mark "you are at a key moment".
function KpCeremony({ id, title, sub, status, action, onAction }) {
  return (
    <div className={"tf-kp-cer tf-kp-" + (id || "").toLowerCase().replace("+", "p")}>
      <div className="tf-kp-cer-rail"/>
      <div className="tf-kp-cer-body">
        <div className="tf-kp-cer-line1">
          <span className="tf-kp-cer-tag">{id}</span>
          <span className="tf-kp-cer-title">{title}</span>
          {status && <span className="tf-kp-cer-status">{status}</span>}
        </div>
        {sub && <div className="tf-kp-cer-sub">{sub}</div>}
      </div>
      {action && (
        <button className="tf-kp-cer-btn" onClick={onAction}>
          {action}
          <Icon name="arrow-r" size={11}/>
        </button>
      )}
    </div>
  );
}

// ─────── Cross-domain CTA card ───────
// Renders the contextual hand-off card at the bottom of each domain screen,
// e.g. D1 → D2, D2 → D3, D3 → D4, D5 → D6.  Replaces "tab-like" silent jumps.
function HandoffCard({ from, to, summary, action, onAction, why, accent }) {
  return (
    <div className={"tf-handoff" + (accent ? " tf-handoff-" + accent : "")}>
      <div className="tf-handoff-tag">CONTEXT HAND-OFF</div>
      <div className="tf-handoff-row">
        <span className={"tf-handoff-chip tf-badge tf-badge-" + from.cls}>{from.label}</span>
        <span className="tf-handoff-arrow">
          <span className="tf-handoff-arrow-line"/>
          <span className="tf-handoff-arrow-head">→</span>
        </span>
        <span className={"tf-handoff-chip tf-badge tf-badge-" + to.cls}>{to.label}</span>
        <div style={{ flex: 1 }}/>
        <button className="tf-btn tf-btn-primary tf-btn-sm" onClick={onAction}>
          {action}
        </button>
      </div>
      <div className="tf-handoff-summary">{summary}</div>
      {why && (
        <div className="tf-handoff-why">
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-tertiary)", letterSpacing: "0.04em", marginRight: 6 }}>WHY</span>
          {why}
        </div>
      )}
    </div>
  );
}

// expose
window.JourneyRail = JourneyRail;
window.MemoryLoopToast = MemoryLoopToast;
window.KpCeremony = KpCeremony;
window.HandoffCard = HandoffCard;
window.JOURNEY = JOURNEY;
window.routeToJourneyIdx = routeToJourneyIdx;
