// overview-handoff.jsx · Section B "Dev Handoff Strip" — 9 detail cards under
// the旅程图 with vertical guide lines connecting each card to its origin page.
(function() {
const { useMemo: u_M } = React;

const { PAGES, STAGE_W, HANDOFF_STRIP } = window.OV_DATA;
const HANDOFF = window.OV_HANDOFF;
const PAGES_BY_ID = Object.fromEntries(PAGES.map(p => [p.id, p]));

// ─── card layout: distribute evenly across stage width ───
const CARD_W = 380;
const CARD_H = 940;
const STRIP_TOP_PAD = 80;        // gap below header for guide-line landings
const HEADER_Y = HANDOFF_STRIP.top + 14;

function laneOf(pageId) {
  return PAGES_BY_ID[pageId]?.lane || "sys";
}

// ─── one handoff card ───
function HandoffCard({ h, x, y }) {
  const lane = laneOf(h.pageId);
  return (
    <div className={`hf hf-${lane}`} style={{ left: x, top: y, width: CARD_W, height: CARD_H }}>
      <div className="hf-head">
        <span className="hf-icon">{h.icon}</span>
        <div className="hf-head-text">
          <div className="hf-label">{h.label}</div>
          <div className="hf-route"><code>{h.route}</code></div>
        </div>
        <span className="hf-domain-tag">{lane.toUpperCase()}</span>
      </div>
      <div className="hf-body">
        <section className="hf-sec">
          <h6>状态机</h6>
          <code className="hf-state">{h.state}</code>
        </section>
        <section className="hf-sec">
          <h6>入口 · inputs</h6>
          <ul className="hf-list">
            {h.inputs.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </section>
        <section className="hf-sec">
          <h6>出口 · outputs</h6>
          <ul className="hf-out">
            {h.outputs.map((o, i) => (
              <li key={i}>
                <code className="hf-tag">{o.to}</code>
                <span>{o.trigger}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="hf-sec">
          <h6>数据 schema</h6>
          <pre className="hf-schema">{h.schema.join("\n")}</pre>
        </section>
        <section className="hf-sec hf-notes">
          <h6>设计注解</h6>
          <p>{h.notes}</p>
        </section>
      </div>
    </div>
  );
}

// ─── header above the strip ───
function StripHeader({ x }) {
  return (
    <div className="hf-strip-header" style={{ left: 60, top: HEADER_Y, width: STAGE_W - 120 }}>
      <div className="hf-strip-title">
        <span className="hf-strip-badge">B</span>
        <b>Dev Handoff · 9 张关键页面规格卡</b>
        <span className="hf-strip-sub">每张卡 = 1 个 KP / 关键页面 · hash · 状态机 · 入口 · 出口 · 数据 schema</span>
      </div>
      <div className="hf-strip-divider"/>
    </div>
  );
}

// ─── guide lines from each origin page (top section) to its handoff card (bottom section) ───
function GuideLines({ cards }) {
  const lines = u_M(() => {
    return cards.map((c) => {
      const p = PAGES_BY_ID[c.h.pageId];
      if (!p) return null;
      // origin: bottom-center of page card
      const ox = p.x + p.w / 2;
      const oy = p.y + p.h;
      // destination: top-center of handoff card
      const dx = c.x + CARD_W / 2;
      const dy = c.y;
      // route via 3-segment bezier-ish step: down from origin → kink @ y=stripTop-44 → into card
      const kinkY = HANDOFF_STRIP.top - 30;
      const d = `M ${ox} ${oy} L ${ox} ${kinkY} L ${dx} ${kinkY} L ${dx} ${dy}`;
      return { d, ox, oy, dx, dy, kinkY, lane: p.lane, pageId: c.h.pageId, label: c.h.label };
    }).filter(Boolean);
  }, [cards]);

  const colorFor = (lane) =>
    lane === "sys" ? "var(--c-sys)" :
    lane === "mem" ? "var(--c-mem)" :
    `var(--c-${lane})`;

  return (
    <svg className="hf-guides" width={STAGE_W} height={HANDOFF_STRIP.bottom}
      style={{ width: STAGE_W, height: HANDOFF_STRIP.bottom }}>
      {lines.map((l, i) => (
        <g key={i}>
          <path d={l.d} stroke={colorFor(l.lane)} strokeWidth="1" strokeDasharray="3 3"
            fill="none" opacity="0.55"/>
          {/* origin dot */}
          <circle cx={l.ox} cy={l.oy} r="3" fill={colorFor(l.lane)} opacity="0.9"/>
          {/* dest cap */}
          <rect x={l.dx - 5} y={l.dy - 1} width="10" height="3" fill={colorFor(l.lane)} opacity="0.9"/>
        </g>
      ))}
    </svg>
  );
}

// ─── main strip renderer ───
function HandoffStrip() {
  const cards = u_M(() => {
    const N = HANDOFF.length;
    const cardsTop = HANDOFF_STRIP.top + STRIP_TOP_PAD;
    // distribute N cards across [60, STAGE_W-60]
    const totalW = STAGE_W - 120;
    const gap = (totalW - N * CARD_W) / (N - 1);
    return HANDOFF.map((h, i) => ({
      h,
      x: 60 + i * (CARD_W + gap),
      y: cardsTop,
    }));
  }, []);

  return (
    <>
      {/* strip background band */}
      <div className="hf-strip-bg" style={{
        left: 0, top: HANDOFF_STRIP.top, width: STAGE_W,
        height: HANDOFF_STRIP.bottom - HANDOFF_STRIP.top,
      }}/>
      <GuideLines cards={cards}/>
      <StripHeader/>
      {cards.map((c, i) => (
        <HandoffCard key={i} h={c.h} x={c.x} y={c.y}/>
      ))}
    </>
  );
}

window.OV_HandoffStrip = HandoffStrip;
window.OV_HANDOFF_LAYOUT = { CARD_W, CARD_H, STRIP_TOP_PAD };
})();
