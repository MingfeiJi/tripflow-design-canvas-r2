// overview-canvas.jsx · Pan/zoom canvas, swimlanes, page renderer, edge layer, minimap, jump nav.
(function() {
const { useState: u_S, useEffect: u_E, useRef: u_R, useMemo: u_M, useCallback: u_C } = React;

const { TIME_COLS, LANES, PAGES, EDGES, STAGE_W, STAGE_H, HANDOFF_STRIP } = window.OV_DATA;
const HANDOFF = window.OV_HANDOFF;
const PAGES_BY_ID = Object.fromEntries(PAGES.map(p => [p.id, p]));

// ─── geometry: anchor a port on a page side ───
function anchor(p, side, t = 0.5) {
  if (side === "r") return { x: p.x + p.w, y: p.y + p.h * t };
  if (side === "l") return { x: p.x,        y: p.y + p.h * t };
  if (side === "t") return { x: p.x + p.w * t, y: p.y };
  if (side === "b") return { x: p.x + p.w * t, y: p.y + p.h };
  return { x: p.x + p.w / 2, y: p.y + p.h / 2 };
}

// pick best sides automatically based on relative position
function pickSides(from, to) {
  const dx = (to.x + to.w/2) - (from.x + from.w/2);
  const dy = (to.y + to.h/2) - (from.y + from.h/2);
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? ["r","l"] : ["l","r"];
  } else {
    return dy > 0 ? ["b","t"] : ["t","b"];
  }
}

// orthogonal path with rounded corners
function buildPath(a, b, fromSide, toSide) {
  const r = 8;
  const out = (s, p, d) => {
    if (s === "r") return { x: p.x + d, y: p.y };
    if (s === "l") return { x: p.x - d, y: p.y };
    if (s === "t") return { x: p.x,     y: p.y - d };
    if (s === "b") return { x: p.x,     y: p.y + d };
  };
  const a1 = out(fromSide, a, 18);
  const b1 = out(toSide,   b, 18);
  // route: a → a1 → midpoint elbow → b1 → b
  let mid;
  if ((fromSide === "r" || fromSide === "l") && (toSide === "l" || toSide === "r")) {
    const mx = (a1.x + b1.x) / 2;
    return `M ${a.x} ${a.y} L ${a1.x} ${a1.y} L ${mx} ${a1.y} L ${mx} ${b1.y} L ${b1.x} ${b1.y} L ${b.x} ${b.y}`;
  } else if ((fromSide === "t" || fromSide === "b") && (toSide === "t" || toSide === "b")) {
    const my = (a1.y + b1.y) / 2;
    return `M ${a.x} ${a.y} L ${a1.x} ${a1.y} L ${a1.x} ${my} L ${b1.x} ${my} L ${b1.x} ${b1.y} L ${b.x} ${b.y}`;
  } else {
    // mixed: corner
    return `M ${a.x} ${a.y} L ${a1.x} ${a1.y} L ${b1.x} ${a1.y} L ${b1.x} ${b1.y} L ${b.x} ${b.y}`;
  }
}

const EDGE_STYLE = {
  main:   { stroke: "var(--ink-1)",  width: 1.5, dash: null,    head: "arr-ink" },
  cross:  { stroke: "var(--ink-1)",  width: 2,   dash: null,    head: "arr-ink" },
  branch: { stroke: "var(--ink-2)",  width: 1,   dash: null,    head: "arr-ink2" },
  loop:   { stroke: "var(--c-mem)",  width: 1.5, dash: "4 3",   head: "arr-mem" },
  ref:    { stroke: "var(--ink-3)",  width: 0.8, dash: "2 3",   head: "arr-ink3" },
};

function EdgeLayer({ edges }) {
  const items = u_M(() => {
    return edges.map((e, idx) => {
      const a = PAGES_BY_ID[e.from], b = PAGES_BY_ID[e.to];
      if (!a || !b) return null;
      const [fs, ts] = e.fromSide && e.toSide ? [e.fromSide, e.toSide] : pickSides(a, b);
      const pa = anchor(a, fs, e.fromT ?? 0.5);
      const pb = anchor(b, ts, e.toT ?? 0.5);
      const d = buildPath(pa, pb, fs, ts);
      // label position: midpoint of bbox(pa, pb)
      const lx = (pa.x + pb.x) / 2;
      const ly = (pa.y + pb.y) / 2;
      return { e, idx, d, lx, ly, st: EDGE_STYLE[e.kind] || EDGE_STYLE.branch };
    }).filter(Boolean);
  }, [edges]);

  return (
    <>
      <svg className="fig-edges" width={STAGE_W} height={STAGE_H} style={{ width: STAGE_W, height: STAGE_H }}>
        <defs>
          {[
            { id: "arr-ink", color: "var(--ink-1)" },
            { id: "arr-ink2", color: "var(--ink-2)" },
            { id: "arr-ink3", color: "var(--ink-3)" },
            { id: "arr-mem", color: "var(--c-mem)" },
          ].map(m => (
            <marker key={m.id} id={m.id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill={m.color}/>
            </marker>
          ))}
        </defs>
        {items.map(({ e, idx, d, st }) => (
          <path key={idx} d={d}
            stroke={st.stroke}
            strokeWidth={st.width}
            strokeDasharray={st.dash || undefined}
            markerEnd={`url(#${st.head})`}/>
        ))}
      </svg>
      {items.map(({ e, idx, lx, ly, st }) => {
        const cls = st.dash ? (e.kind === "loop" ? "loop" : "dash") : (e.kind === "cross" || e.kind === "main") ? "solid" : "";
        return (
          <div key={idx} className={"fig-edge-label " + cls}
            style={{ left: lx, top: ly, transform: "translate(-50%, -50%)" }}>
            <span className="lab-when">{e.when}</span>{e.label}
          </div>
        );
      })}
    </>
  );
}

// ─── Page card ───
function PageCard({ p, onOpen }) {
  const Mockup = window.OV_PAGES[p.mockup];
  return (
    <div className={`pf pf-${p.lane}` + (p.kp ? " kp" : "")}
      style={{ left: p.x, top: p.y, width: p.w, height: p.h }}>
      <div className="pf-bar">
        <span className="dots"><span/><span/><span/></span>
        <span className="domain-tag">{p.lane === "sys" ? "SYS" : p.lane === "mem" ? "MEM" : p.lane.toUpperCase()}</span>
        <span className="url">tripflow.app/#{p.route || p.id}</span>
      </div>
      <div className="pf-body">
        <div>
          <div className="pf-title">{p.title}{p.kp && <span className="m-chip" style={{ background: "var(--c-d2)", color: "white", fontSize: 8 }}>KP</span>}</div>
          <div className="pf-sub">{p.sub}</div>
        </div>
        {Mockup ? <Mockup/> : <div style={{ color: "var(--ink-3)", fontSize: 10 }}>(mockup pending)</div>}
      </div>
      <div className="pf-foot">
        <span className="crumb-id">{p.id}</span>
        {p.route && (
          <button className="m-btn primary" style={{ marginLeft: "auto", fontSize: 8.5, padding: "2px 6px" }}
            onClick={onOpen}>open in M2 ↗</button>
        )}
      </div>
    </div>
  );
}

// ─── swimlanes (lane bg + col ticks + section title) ───
function Swimlanes() {
  return (
    <>
      {/* alternating lane bg */}
      {LANES.map((l, i) => (
        <div key={l.id} className="fig-swimlane-bg" style={{
          left: 0, top: l.y - 6, width: STAGE_W, height: l.h + 12,
          background: i % 2 ? "rgba(255,255,255,0.35)" : "transparent",
        }}/>
      ))}
      {/* lane labels (sticky-ish: pinned to left of stage) */}
      {LANES.map(l => (
        <div key={l.id} className="fig-swimlane-label"
          style={{ left: 12, top: l.y + 8, color: l.color }}>
          <span className="lane-dot" style={{ background: l.color }}/>{l.label}
        </div>
      ))}
      {/* time ticks (top) */}
      {TIME_COLS.map(c => (
        <div key={c.id} className="fig-time-tick"
          style={{ left: c.x + 12, top: 12, width: c.w - 24 }}>
          <b>{c.id}</b>{c.label} · {c.time}
        </div>
      ))}
      {/* vertical column dividers */}
      {TIME_COLS.map((c, i) => i > 0 ? (
        <div key={c.id + "_div"} style={{
          position: "absolute", left: c.x - 6, top: 50, width: 0.5, height: STAGE_H - 60,
          borderLeft: "0.5px dashed var(--line-2)",
        }}/>
      ) : null)}
    </>
  );
}

// ─── annotations ───
const NOTES = [
  { x: 460, y: 558, w: 280, tag: "主干", text: "璐璐 8:30 进 KP1 主控台,看到 P0 卡片 → 一键进 KP2 选题详情。这是当日最关键的一次跨域跳转。" },
  { x: 1255, y: 880, w: 290, tag: "主干", text: "KP2 → D3 写脚本是当日核心生产路径。AI Context Rail 一直跟随显示选题来源、归因、可调用钩子。" },
  { x: 2030, y: 1235, w: 290, tag: "KP3", text: "段 ④ 召回 0 → 决策点。三选: 改钩子绕过 (回 D3) / 派 sup_417 补采 / 等 UGC。璐璐选 B 派单。" },
  { x: 3140, y: 2050, w: 320, tag: "回路", text: "+24h 数据回流是闭环关键。新爆款重新进入 D1,钩子库 hit_rate 自动升级,表现指纹累积 → 次日新启动。" },
  { x: 60, y: 2400, w: 280, tag: "记忆层", text: "记忆层是 v1 缺失的底层基建。所有业务域都在读写它,它是 Agent 学习闭环的物质载体。" },
];
function Annotations() {
  return NOTES.map((n, i) => (
    <div key={i} className="fig-note" style={{ left: n.x, top: n.y, width: n.w }}>
      <span className="note-tag">{n.tag}</span>{n.text}
    </div>
  ));
}

// ─── main canvas ───
function Canvas() {
  const vpRef = u_R(null);
  const stageRef = u_R(null);
  const [vp, setVp] = u_S({ x: 60, y: 30, scale: 0.45 });
  const [grab, setGrab] = u_S(false);
  const dragRef = u_R(null);

  // mouse pan
  u_E(() => {
    const el = vpRef.current;
    if (!el) return;
    const onDown = (e) => {
      // ignore if starting on a button or interactive element
      if (e.target.closest("button, .fig-jump, .fig-legend, .fig-toolbar, .fig-minimap, .fig-edge-label")) return;
      dragRef.current = { x: e.clientX, y: e.clientY, vx: vp.x, vy: vp.y };
      setGrab(true);
    };
    const onMove = (e) => {
      if (!dragRef.current) return;
      const d = dragRef.current;
      setVp(s => ({ ...s, x: d.vx + (e.clientX - d.x), y: d.vy + (e.clientY - d.y) }));
    };
    const onUp = () => { dragRef.current = null; setGrab(false); };
    el.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      el.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [vp.x, vp.y]);

  // wheel zoom (cursor-anchored)
  u_E(() => {
    const el = vpRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      setVp(s => {
        const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
        const ns = Math.max(0.15, Math.min(2.5, s.scale * factor));
        const k = ns / s.scale;
        return { x: cx - (cx - s.x) * k, y: cy - (cy - s.y) * k, scale: ns };
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // jump-to-page: center page p in viewport (instant)
  const jumpTo = u_C((targetId, scale) => {
    const p = PAGES_BY_ID[targetId];
    if (!p) return;
    const el = vpRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ns = scale ?? Math.max(0.7, vp.scale);
    setVp({
      scale: ns,
      x: r.width / 2 - (p.x + p.w / 2) * ns,
      y: r.height / 2 - (p.y + p.h / 2) * ns,
    });
  }, [vp.scale]);

  // animated pan to a {cx, cy, scale} world target — used by playback
  const panAnimRef = u_R(null);
  const panTo = u_C((cx, cy, scale, dur = 1200) => {
    const el = vpRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const targetX = r.width / 2 - cx * scale;
    const targetY = r.height / 2 - cy * scale;
    if (panAnimRef.current) cancelAnimationFrame(panAnimRef.current);
    const start = performance.now();
    const from = { ...vp };
    const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // easeInOutQuad
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const e = ease(t);
      setVp({
        scale: from.scale + (scale - from.scale) * e,
        x: from.x + (targetX - from.x) * e,
        y: from.y + (targetY - from.y) * e,
      });
      if (t < 1) panAnimRef.current = requestAnimationFrame(tick);
      else panAnimRef.current = null;
    };
    panAnimRef.current = requestAnimationFrame(tick);
  }, [vp]);

  // ─── Playback mode: T0 → T8 旅程串讲 ───
  const PLAYBACK_STOPS = u_M(() => [
    { id: "d1-home",     label: "T0 · 前夜 · D1 自动抓取爆款",       dur: 2400, scale: 0.78 },
    { id: "sys-home",    label: "T1 · 08:30 · KP1 主控台 · 看 P0",   dur: 2800, scale: 0.85 },
    { id: "d1-attrib",   label: "T2 · 09:00 · D1 单条归因",          dur: 2400, scale: 0.78 },
    { id: "d2-topic",    label: "T2 · 09:30 · KP2 选题立项",         dur: 2800, scale: 0.85 },
    { id: "d3-editor",   label: "T3 · 10–12 · D3 写脚本",            dur: 2400, scale: 0.78 },
    { id: "d4-home",     label: "T4 · 13:00 · D4 召回素材",          dur: 2200, scale: 0.78 },
    { id: "d4-gap",      label: "T4 · 14:00 · KP3 缺口决策",         dur: 2800, scale: 0.85 },
    { id: "d5-editor",   label: "T5 · 15:30 · D5 剪辑工程",          dur: 2400, scale: 0.78 },
    { id: "d6-home",     label: "T6/T7 · 18:30 · D6 审核 + 发布",    dur: 2400, scale: 0.78 },
    { id: "d6-metrics",  label: "T8 · +24h · 数据回流闭环",          dur: 2800, scale: 0.85 },
    { id: "mem-perf",    label: "记忆层 · 表现指纹累积 → 次日新启动", dur: 2400, scale: 0.85 },
  ], []);
  const [playing, setPlaying] = u_S(false);
  const [pbStep, setPbStep] = u_S(0);
  const pbTimerRef = u_R(null);

  const stopPlayback = u_C(() => {
    setPlaying(false);
    if (pbTimerRef.current) { clearTimeout(pbTimerRef.current); pbTimerRef.current = null; }
    if (panAnimRef.current) { cancelAnimationFrame(panAnimRef.current); panAnimRef.current = null; }
  }, []);

  const startPlayback = u_C(() => {
    if (playing) { stopPlayback(); return; }
    setPlaying(true);
    setPbStep(0);
    let i = 0;
    const advance = () => {
      const stop = PLAYBACK_STOPS[i];
      const p = PAGES_BY_ID[stop.id];
      if (p) panTo(p.x + p.w / 2, p.y + p.h / 2, stop.scale, 900);
      setPbStep(i);
      pbTimerRef.current = setTimeout(() => {
        i++;
        if (i >= PLAYBACK_STOPS.length) {
          setPlaying(false);
          pbTimerRef.current = null;
        } else {
          advance();
        }
      }, stop.dur);
    };
    advance();
  }, [playing, panTo, PLAYBACK_STOPS, stopPlayback]);

  u_E(() => () => {
    if (pbTimerRef.current) clearTimeout(pbTimerRef.current);
    if (panAnimRef.current) cancelAnimationFrame(panAnimRef.current);
  }, []);

  // jump to a handoff card (under bottom strip) — re-uses panTo
  const jumpToHandoff = u_C((idx) => {
    const N = HANDOFF.length;
    const CARD_W = 380;
    const totalW = STAGE_W - 120;
    const gap = (totalW - N * CARD_W) / (N - 1);
    const x = 60 + idx * (CARD_W + gap) + CARD_W / 2;
    const y = HANDOFF_STRIP.top + 80 + 940 / 2;
    panTo(x, y, 0.55, 800);
  }, [panTo]);

  // jump to a Section C band (centers band horizontally and vertically)
  const jumpToBand = u_C((bandId) => {
    const layout = window.OV_REAL_LAYOUT;
    if (!layout) return;
    const band = layout.bandPositions[bandId];
    if (!band) return;
    // warm-mount this band's iframes lazily
    window.dispatchEvent(new CustomEvent("ov-mount-real", { detail: { bandId } }));
    const cx = STAGE_W / 2;
    const cy = band.y + band.h / 2;
    panTo(cx, cy, 0.55, 800);
  }, [panTo]);

  // jump to a single page in Section C at high zoom
  const jumpToRealPage = u_C((pageId) => {
    const layout = window.OV_REAL_LAYOUT;
    if (!layout) return;
    const lay = layout.layout[pageId];
    if (!lay) return;
    window.dispatchEvent(new CustomEvent("ov-mount-real", { detail: { pageId } }));
    panTo(lay.x + lay.w / 2, lay.y + lay.h / 2, 0.85, 900);
  }, [panTo]);

  // mount everything (rare, heavy)
  const mountAllReal = u_C(() => {
    if (!confirm("载入全部 25 个 M2 iframe 实例?\n这会同时跑 25 份 React app,占用较多内存。建议按 band 逐个载入。")) return;
    window.dispatchEvent(new CustomEvent("ov-mount-real", { detail: { all: true } }));
  }, []);

  // fit-to-view
  const fitView = u_C(() => {
    const el = vpRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const sx = (r.width - 80) / STAGE_W;
    const sy = (r.height - 80) / STAGE_H;
    const ns = Math.min(sx, sy);
    setVp({ scale: ns, x: (r.width - STAGE_W * ns) / 2, y: (r.height - STAGE_H * ns) / 2 });
  }, []);

  // open M2 prototype in new tab at the right hash
  const openM2 = (route) => {
    const url = "TripFlow M2.html#" + route;
    window.open(url, "_blank");
  };

  // legend
  const [legendOpen, setLegendOpen] = u_S(true);

  return (
    <>
      <div className="fig-toolbar">
        <div className="brand"><span className="brand-dot"/>TripFlow · Figma 总览</div>
        <span className="crumbs">B 交付物 · 一张画布 · <b>{PAGES.length} 页总览</b> × <b>{EDGES.length} 跳转</b> × <b>{HANDOFF.length} Handoff</b> × <b>30 真实 UI</b></span>
        <span className="spacer"/>
        <button className="ic-btn" onClick={fitView}>适应屏幕</button>
        <button className="ic-btn" onClick={() => setVp({ x: 60, y: 30, scale: 0.45 })}>重置</button>
        <button className={"ic-btn" + (playing ? " playing" : "")} onClick={startPlayback}>
          {playing ? "⏸ 暂停旅程" : "▶ 播放旅程"}
        </button>
        <span className="zoom-readout">{Math.round(vp.scale * 100)}%</span>
        <button className="open-proto" onClick={() => window.open("TripFlow M2.html", "_blank")}>
          ↗ 打开 A · 可交互原型
        </button>
      </div>

      <div className={"fig-viewport" + (grab ? " grabbing" : "")} ref={vpRef}>
        <div className="fig-stage" ref={stageRef}
          style={{
            width: STAGE_W, height: STAGE_H,
            transform: `translate(${vp.x}px, ${vp.y}px) scale(${vp.scale})`,
          }}>
          <Swimlanes/>
          <EdgeLayer edges={EDGES}/>
          {PAGES.map(p => (
            <PageCard key={p.id} p={p} onOpen={() => openM2(p.route)}/>
          ))}
          <Annotations/>
          {window.OV_HandoffStrip ? <window.OV_HandoffStrip/> : null}
          {window.OV_RealStrip ? <window.OV_RealStrip/> : null}
        </div>
      </div>

      {/* legend */}
      <div className={"fig-legend" + (legendOpen ? "" : " collapsed")}
        onClick={legendOpen ? null : () => setLegendOpen(true)}>
        <div className="head">
          <span>图例 / Legend</span>
          {legendOpen && <button onClick={(e) => { e.stopPropagation(); setLegendOpen(false); }}>✕</button>}
        </div>
        {legendOpen && <>
          <h6>业务域 (泳道)</h6>
          {LANES.map(l => (
            <div key={l.id} className="lg-row">
              <span className="lg-dot" style={{ background: l.color }}/>{l.label}
            </div>
          ))}
          <h6>跳转类型 (连线)</h6>
          <div className="lg-row"><span className="lg-arrow" style={{ borderTopWidth: 2 }}/>跨域跳转 · cross</div>
          <div className="lg-row"><span className="lg-arrow"/>分支流程 · branch</div>
          <div className="lg-row"><span className="lg-arrow loop dash"/>记忆层回流 · loop</div>
          <div className="lg-row"><span className="lg-arrow dash" style={{ borderTopColor: "var(--ink-3)" }}/>引用 / 调用 · ref</div>
          <h6>注解</h6>
          <div className="lg-row" style={{ alignItems: "flex-start" }}>
            <span className="lg-dot" style={{ background: "#fde9a8", border: "0.5px solid #e5d089" }}/>
            <span style={{ fontSize: 10, color: "var(--ink-2)", lineHeight: 1.4 }}>黄色便利贴 · 关键节点说明</span>
          </div>
          <h6>操作</h6>
          <div style={{ fontSize: 10, color: "var(--ink-2)", lineHeight: 1.5 }}>
            拖拽 · 平移画布<br/>
            滚轮 · 缩放<br/>
            点页面右下「open in M2」· 打开 A 原型对应 hash
          </div>
        </>}
      </div>

      {/* playback pill overlay */}
      {playing && (
        <div className="fig-playback-pill">
          <span className="pb-step">{pbStep + 1}/{PLAYBACK_STOPS.length}</span>
          <span>{PLAYBACK_STOPS[pbStep]?.label}</span>
          <button className="pb-stop" onClick={stopPlayback}>停止</button>
        </div>
      )}

      {/* jump nav */}
      <div className="fig-jump">
        <div className="fig-jump-grp">
          <span className="fig-jump-grp-label">A · 旅程图</span>
          <button onClick={() => jumpTo("sys-home", 0.85)}>主控台 KP1</button>
          <button onClick={() => jumpTo("d1-home", 0.75)}>D1</button>
          <button onClick={() => jumpTo("d2-topic", 0.85)}>KP2 选题</button>
          <button onClick={() => jumpTo("d3-editor", 0.75)}>D3 脚本</button>
          <button onClick={() => jumpTo("d4-gap", 0.85)}>KP3 缺口</button>
          <button onClick={() => jumpTo("d5-editor", 0.75)}>D5 剪辑</button>
          <button onClick={() => jumpTo("d6-home", 0.75)}>D6 发布</button>
          <button onClick={() => jumpTo("d6-metrics", 0.85)}>+24h 回流</button>
          <button onClick={() => jumpTo("mem-perf", 0.85)}>记忆层</button>
        </div>
        <div className="fig-jump-grp">
          <span className="fig-jump-grp-label">B · Handoff</span>
          <button onClick={() => jumpToHandoff(0)} className="hf-jump">9 张规格卡 ↓</button>
        </div>
        <div className="fig-jump-grp">
          <span className="fig-jump-grp-label">C · 30 真实 UI</span>
          <button onClick={() => jumpToBand("sys")} className="rt-jump">SYS</button>
          <button onClick={() => jumpToBand("d1")} className="rt-jump">D1</button>
          <button onClick={() => jumpToBand("d2")} className="rt-jump">D2</button>
          <button onClick={() => jumpToBand("d3")} className="rt-jump">D3</button>
          <button onClick={() => jumpToBand("d4")} className="rt-jump">D4</button>
          <button onClick={() => jumpToBand("d5")} className="rt-jump">D5</button>
          <button onClick={() => jumpToBand("d6")} className="rt-jump">D6</button>
          <button onClick={() => jumpToBand("mem")} className="rt-jump">MEM</button>
          <button onClick={mountAllReal} className="rt-jump-all">全部载入 ⚡</button>
        </div>
      </div>

      {/* minimap */}
      <Minimap vp={vp} setVp={setVp}/>
    </>
  );
}

function Minimap({ vp, setVp }) {
  const ref = u_R(null);
  const [size, setSize] = u_S({ w: 220, h: 130 });
  u_E(() => {
    if (ref.current) {
      const r = ref.current.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    }
  }, []);
  const sx = size.w / STAGE_W, sy = size.h / STAGE_H;
  const s = Math.min(sx, sy);
  const ox = (size.w - STAGE_W * s) / 2;
  const oy = (size.h - STAGE_H * s) / 2;

  // viewport rect on minimap
  const vpEl = document.querySelector(".fig-viewport");
  const vw = vpEl ? vpEl.clientWidth : window.innerWidth;
  const vh = vpEl ? vpEl.clientHeight : window.innerHeight - 44;
  const visW = (vw / vp.scale);
  const visH = (vh / vp.scale);
  const visX = -vp.x / vp.scale;
  const visY = -vp.y / vp.scale;

  const onClick = (e) => {
    const r = ref.current.getBoundingClientRect();
    const cx = (e.clientX - r.left - ox) / s;
    const cy = (e.clientY - r.top - oy) / s;
    setVp(prev => ({
      ...prev,
      x: vw / 2 - cx * prev.scale,
      y: vh / 2 - cy * prev.scale,
    }));
  };

  return (
    <div className="fig-minimap" ref={ref} onClick={onClick}>
      <div className="fig-minimap-inner">
        {/* lane swatches */}
        {LANES.map(l => (
          <div key={l.id} className="fig-minimap-tile" style={{
            left: ox, top: oy + l.y * s, width: STAGE_W * s, height: l.h * s,
            background: "rgba(0,0,0,0.02)", border: "0.5px solid rgba(0,0,0,0.04)",
          }}/>
        ))}
        {/* page tiles */}
        {PAGES.map(p => (
          <div key={p.id} className="fig-minimap-tile" style={{
            left: ox + p.x * s, top: oy + p.y * s,
            width: p.w * s, height: p.h * s,
            background: `var(--c-${p.lane === "sys" ? "sys" : p.lane === "mem" ? "mem" : p.lane})`,
            opacity: 0.5,
          }}/>
        ))}
        {/* viewport */}
        <div className="fig-minimap-vp" style={{
          left: ox + visX * s, top: oy + visY * s,
          width: Math.min(visW * s, STAGE_W * s),
          height: Math.min(visH * s, STAGE_H * s),
        }}/>
      </div>
    </div>
  );
}

window.OV_Canvas = Canvas;
})();
