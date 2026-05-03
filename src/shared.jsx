// m1/shared.jsx · Reusable atoms for all 3 artboards.
// Exported to window so each artboard script can pick them up.

const { useState, useEffect, useRef, useMemo } = React;

// ───────── Tiny inline icons (1.5px stroke, 16/14px). No emoji. ─────────
const Icon = ({ name, size = 14, color = "currentColor", style = {} }) => {
  const s = size, sw = 1.5;
  const props = {
    width: s, height: s, viewBox: "0 0 24 24", fill: "none",
    stroke: color, strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round",
    style: { flexShrink: 0, ...style },
  };
  switch (name) {
    case "search":  return <svg {...props}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case "bell":    return <svg {...props}><path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>;
    case "settings":return <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/></svg>;
    case "chevron-r": return <svg {...props}><path d="m9 18 6-6-6-6"/></svg>;
    case "chevron-d": return <svg {...props}><path d="m6 9 6 6 6-6"/></svg>;
    case "play":    return <svg {...props} fill="currentColor" stroke="none"><path d="M6 4v16l14-8z"/></svg>;
    case "arrow-r": return <svg {...props}><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>;
    case "arrow-ur":return <svg {...props}><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>;
    case "copy":    return <svg {...props}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>;
    case "link":    return <svg {...props}><path d="M10 14a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07L11.5 5.5"/><path d="M14 10a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07L12.5 18.5"/></svg>;
    case "info":    return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/></svg>;
    case "alert":   return <svg {...props}><path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>;
    case "check":   return <svg {...props}><path d="M20 6 9 17l-5-5"/></svg>;
    case "x":       return <svg {...props}><path d="M18 6 6 18M6 6l12 12"/></svg>;
    case "tag":     return <svg {...props}><path d="M20.6 13.4 13 21a2 2 0 0 1-2.8 0L3 13.8V3h10.8L21 10.2a2 2 0 0 1-.4 3.2Z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>;
    case "trend":   return <svg {...props}><path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/></svg>;
    case "moon":    return <svg {...props}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>;
    case "sun":     return <svg {...props}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>;
    case "spark":   return <svg {...props}><path d="M9 18h6M10 22h4M12 2v3M5.6 5.6l2.1 2.1M2 12h3M18.4 5.6l-2.1 2.1M19 12h3"/><path d="M12 9a4 4 0 0 0-2 7.5V18h4v-1.5A4 4 0 0 0 12 9z"/></svg>;
    case "dot":     return <svg {...props} fill="currentColor"><circle cx="12" cy="12" r="3"/></svg>;
    case "loader":  return <svg {...props}><path d="M21 12a9 9 0 1 1-6.2-8.55"/></svg>;
    case "log":     return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h6M7 12h10M7 16h8"/></svg>;
    case "plus":    return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case "minus":   return <svg {...props}><path d="M5 12h14"/></svg>;
    case "image":   return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>;
    case "film":    return <svg {...props}><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/></svg>;
    case "send":    return <svg {...props}><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>;
    case "calendar":return <svg {...props}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>;
    case "history": return <svg {...props}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>;
    case "play-c":  return <svg {...props}><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z" fill="currentColor"/></svg>;
    case "users":   return <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
    case "scissor": return <svg {...props}><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></svg>;
    case "globe":   return <svg {...props}><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>;
    case "shield":  return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>;
    case "menu":    return <svg {...props}><path d="M3 12h18M3 6h18M3 18h18"/></svg>;
    case "filter":  return <svg {...props}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;
    case "trending":return <svg {...props}><path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>;
    default:        return null;
  }
};

// ───────── Topbar ─────────
function Topbar({ bizline = "意铁 · IT-Rail" }) {
  return (
    <div className="tf-topbar">
      <div className="tf-logo"><span className="tf-logo-dot"/>TripFlow</div>
      <div className="tf-bizline">
        <span className="tf-bizline-dot"/>{bizline}
        <Icon name="chevron-d" size={11} color="currentColor" style={{ opacity: 0.6 }}/>
      </div>
      <div className="tf-spacer"/>
      <div className="tf-cmdk">
        <Icon name="search" size={12}/><span style={{ flex: 1 }}>做什么 · 找什么</span>
        <span className="tf-kbd">⌘K</span>
      </div>
      <button className="tf-icon-btn" title="通知">
        <Icon name="bell" size={15}/>
        <span style={{ position: "absolute", top: 5, right: 5, width: 6, height: 6, borderRadius: "50%", background: "var(--danger-line)" }}/>
      </button>
      <button className="tf-icon-btn" title="设置"><Icon name="settings" size={15}/></button>
      <div className="tf-avatar">LL</div>
    </div>
  );
}

// ───────── Sidebar ─────────
function Sidebar({ active = "D1" }) {
  const items = [
    { id: "D1", label: "爆款抓取", num: 142,  cls: "d1" },
    { id: "D2", label: "选题洞察", num: 6,    cls: "d2" },
    { id: "D3", label: "脚本",     num: null, cls: "d3" },
    { id: "D4", label: "素材",     warn: 1,   cls: "d4" },
    { id: "D5", label: "剪辑",     dot: true, cls: "d5" },
    { id: "D6", label: "发布",     num: 3,    cls: "d6" },
  ];
  return (
    <div className="tf-sidebar">
      <div className="tf-side-section">域</div>
      {items.map(it => {
        const isActive = it.id === active;
        const dotColor = `var(--${it.cls}-line)`;
        return (
          <div key={it.id} className={"tf-side-item" + (isActive ? " tf-active" : "")}
               style={isActive ? { background: `var(--${it.cls}-bg)`, color: `var(--${it.cls}-fg)` } : {}}>
            {isActive && <span style={{ position: "absolute", left: -8, top: 4, bottom: 4, width: 2, borderRadius: 1, background: dotColor }}/>}
            <span className="tf-side-dot" style={{ background: dotColor }}/>
            <span style={{ fontVariantNumeric: "tabular-nums", color: isActive ? `var(--${it.cls}-fg)` : "var(--text-tertiary)", fontSize: 11, width: 18 }}>{it.id}</span>
            <span>{it.label}</span>
            {it.num != null && <span className="tf-side-num">{it.num}</span>}
            {it.warn && <span className="tf-side-warn">⚠ {it.warn}</span>}
            {it.dot && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "var(--info-line)" }}/>}
          </div>
        );
      })}
      <div style={{ height: 12 }}/>
      <div className="tf-side-section">今日</div>
      <div className="tf-side-item">进行中<span className="tf-side-num">2</span></div>
      <div className="tf-side-item">待发布<span className="tf-side-num">3</span></div>
      <div className="tf-spacer"/>
      <div className="tf-side-item" style={{ color: "var(--text-tertiary)" }}>
        <Icon name="settings" size={12}/>设置
        <span className="tf-kbd" style={{ marginLeft: "auto" }}>⌘,</span>
      </div>
    </div>
  );
}

// ───────── Build helpers ─────────
function Badge({ kind = "neutral", children, style = {} }) {
  return <span className={`tf-badge tf-badge-${kind}`} style={style}>{children}</span>;
}
function Btn({ kind = "default", size = "md", children, icon, iconRight, style = {}, onClick }) {
  const cls = ["tf-btn",
    kind === "primary" && "tf-btn-primary",
    kind === "ghost" && "tf-btn-ghost",
    kind === "warning" && "tf-btn-warning",
    size === "sm" && "tf-btn-sm",
    size === "lg" && "tf-btn-lg",
  ].filter(Boolean).join(" ");
  return (
    <button className={cls} style={style} onClick={onClick}>
      {icon}
      {children}
      {iconRight}
    </button>
  );
}
function Chip({ on = false, children, icon, onClick }) {
  return <span className={"tf-chip" + (on ? " tf-on" : "")} onClick={onClick}>{icon}{children}</span>;
}

// Sparkline (tiny SVG)
function Spark({ data, color = "currentColor", w = 60, h = 18 }) {
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return <svg width={w} height={h} style={{ display: "block" }}><polyline points={pts} fill="none" stroke={color} strokeWidth="1.2"/></svg>;
}

// Domain dot
function DomDot({ d }) {
  return <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: `var(--${d}-line)` }}/>;
}

// Export all
Object.assign(window, { Icon, Topbar, Sidebar, Badge, Btn, Chip, Spark, DomDot });
