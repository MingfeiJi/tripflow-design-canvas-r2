/* TripFlow Delivery · Main app shell · pan/zoom canvas */

const { useState: uS, useEffect: uE, useRef: uR, useMemo: uM, useCallback: uC } = React;

/* ─────── pan/zoom state ─────── */
function usePanZoom(canvasRef, contentBounds) {
  const [tx, setTx] = uS(0);
  const [ty, setTy] = uS(0);
  const [scale, setScale] = uS(1);
  const isPanning = uR(false);
  const panStart = uR({ x: 0, y: 0, tx: 0, ty: 0 });

  // Fit on first mount (or "fit all")
  const fitAll = uC(() => {
    const el = canvasRef.current;
    if (!el || !contentBounds) return;
    const r = el.getBoundingClientRect();
    const pad = 80;
    const sx = (r.width - pad*2) / contentBounds.w;
    const sy = (r.height - pad*2) / contentBounds.h;
    const s = Math.min(sx, sy, 1);
    setScale(s);
    setTx((r.width - contentBounds.w * s) / 2 - contentBounds.x * s);
    setTy((r.height - contentBounds.h * s) / 2 - contentBounds.y * s);
  }, [contentBounds]);

  // Center on a frame
  const focusFrame = uC((frame) => {
    const el = canvasRef.current;
    if (!el || !frame) return;
    const r = el.getBoundingClientRect();
    const pad = 60;
    const sx = (r.width - pad*2) / frame.w;
    const sy = (r.height - pad*2) / frame.h;
    const s = Math.min(sx, sy, 1.2);
    setScale(s);
    setTx((r.width - frame.w * s) / 2 - frame.x * s);
    setTy((r.height - frame.h * s) / 2 - frame.y * s);
  }, []);

  // wheel zoom anchored on cursor
  uE(() => {
    const el = canvasRef.current;
    if (!el) return;
    const onWheel = (e) => {
      // Wheel inside iframe should NOT zoom canvas. We only act on events whose target is canvas itself or the stage chrome.
      // Easy gate: if shift or trackpad pinch (ctrlKey) → zoom; else if target is interactive frame body, scroll natively.
      // For simplicity: ctrlKey/metaKey/cmd → zoom. plain wheel → pan (so user can scroll over empty canvas without zoom surprises).
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const r = el.getBoundingClientRect();
        const cx = e.clientX - r.left;
        const cy = e.clientY - r.top;
        const ds = e.deltaY < 0 ? 1.12 : 1/1.12;
        setScale(prev => {
          const next = Math.max(0.06, Math.min(2.5, prev * ds));
          // anchor zoom on cursor:  worldX = (cx - tx)/prev → (cx - tx')/next = worldX
          setTx(curTx => cx - ( (cx - curTx)/prev ) * next);
          setTy(curTy => cy - ( (cy - curTy)/prev ) * next);
          return next;
        });
      } else {
        // pan with wheel only when over empty canvas (target is the canvas/stage, not iframe / interactive frame body)
        const t = e.target;
        if (t === el || (t.classList && (t.classList.contains("canvas-stage") || t.classList.contains("canvas-host")))) {
          e.preventDefault();
          setTx(prev => prev - e.deltaX);
          setTy(prev => prev - e.deltaY);
        }
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // mouse drag pan from empty space
  const onMouseDown = (e) => {
    // Only start panning if click landed on the canvas/stage (not a frame's interior)
    const t = e.target;
    if (!(t.classList.contains("canvas-host") || t.classList.contains("canvas-stage"))) return;
    if (e.button !== 0 && e.button !== 1) return;
    isPanning.current = true;
    panStart.current = { x: e.clientX, y: e.clientY, tx, ty };
    canvasRef.current?.classList.add("is-panning");
  };
  const onMouseMove = (e) => {
    if (!isPanning.current) return;
    setTx(panStart.current.tx + (e.clientX - panStart.current.x));
    setTy(panStart.current.ty + (e.clientY - panStart.current.y));
  };
  const endPan = () => {
    isPanning.current = false;
    canvasRef.current?.classList.remove("is-panning");
  };
  uE(() => {
    window.addEventListener("mouseup", endPan);
    return () => window.removeEventListener("mouseup", endPan);
  }, []);

  return { tx, ty, scale, setTx, setTy, setScale, fitAll, focusFrame, onMouseDown, onMouseMove };
}

/* ─────── content bounds (auto from FRAMES) ─────── */
function useContentBounds() {
  return uM(() => {
    const F = window.FRAMES;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    F.forEach(f => {
      minX = Math.min(minX, f.x);
      minY = Math.min(minY, f.y - 60); // section markers room
      maxX = Math.max(maxX, f.x + f.w);
      maxY = Math.max(maxY, f.y + f.h);
    });
    const padX = 100, padY = 80;
    return { x: minX - padX, y: minY - padY, w: (maxX - minX) + padX*2, h: (maxY - minY) + padY*2 };
  }, []);
}

/* ─────── Minimap ─────── */
function Minimap({ tx, ty, scale, onJump, viewportSize }) {
  const F = window.FRAMES;
  const bounds = useContentBounds();
  const MAP_W = 220, MAP_H = 140;
  const sx = MAP_W / bounds.w;
  const sy = MAP_H / bounds.h;
  const s = Math.min(sx, sy);
  const offX = (MAP_W - bounds.w * s) / 2 - bounds.x * s;
  const offY = (MAP_H - bounds.h * s) / 2 - bounds.y * s;

  // viewport rect in world coords:
  // world_x = (screen_x - tx) / scale
  const vw = viewportSize.w / scale;
  const vh = viewportSize.h / scale;
  const vx = -tx / scale;
  const vy = -ty / scale;

  const handleClick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    // map back to world:
    const worldX = (mx - offX) / s;
    const worldY = (my - offY) / s;
    onJump(worldX, worldY);
  };

  return (
    <div className="minimap" onClick={handleClick}>
      <div className="minimap-label">map</div>
      <div className="minimap-stage">
        {F.map(f => (
          <div
            key={f.id}
            className={"minimap-frame " + (f.domainTone ? "has-" + f.domainTone : "")}
            style={{
              left:   offX + f.x * s,
              top:    offY + f.y * s,
              width:  Math.max(2, f.w * s),
              height: Math.max(2, f.h * s),
            }}
          />
        ))}
        <div
          className="minimap-viewport"
          style={{
            left:   offX + vx * s,
            top:    offY + vy * s,
            width:  Math.max(8, vw * s),
            height: Math.max(8, vh * s),
          }}
        />
      </div>
    </div>
  );
}

/* ─────── Frame index drawer ─────── */
function Drawer({ open, onClose, onJumpFrame }) {
  const F = window.FRAMES;
  const groups = [
    { name: "概览", filter: f => ["cover","persona"].includes(f.id) },
    { name: "全景", filter: f => f.id === "storymap" },
    { name: "结构", filter: f => ["day","loops"].includes(f.id) },
    { name: "六个域", filter: f => f.kind === "domain" },
  ];
  return (
    <div className={"drawer " + (open ? "open" : "")}>
      <div className="drawer-head">
        Frames
        <span className="count">· {F.length}</span>
        <div style={{flex:1}}></div>
        <button onClick={onClose} className="appbar-tool-btn" style={{width:24, height:24}}>×</button>
      </div>
      <div className="drawer-list">
        {groups.map(g => {
          const items = F.filter(g.filter);
          if (!items.length) return null;
          return (
            <div className="drawer-group" key={g.name}>
              <div className="drawer-group-title">{g.name}</div>
              {items.map(f => (
                <div
                  key={f.id}
                  className={"drawer-item " + (f.domainTone ? "d-" + f.domainTone : "")}
                  onClick={() => { onJumpFrame(f); onClose(); }}
                >
                  <div className="num">{f.num}</div>
                  <div className="label">{f.title}</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────── Frames + Section labels rendered on the stage ─────── */
function StageContent() {
  const F = window.FRAMES;
  const S = window.SECTIONS;
  return (
    <>
      {S.map((s, i) => (
        <div className="section-marker" key={i} style={{ left: s.x, top: s.y, transform: "translateY(-100%)" }}>
          <div className="num">{s.num}</div>
          <div className="title">{s.title}</div>
          <div className="sub">{s.sub}</div>
        </div>
      ))}
      {F.map(f => (
        <div
          key={f.id}
          className={"frame " + (f.domainTone ? "d-" + f.domainTone : "")}
          style={{ left: f.x, top: f.y, width: f.w, height: f.h }}
        >
          <div className="frame-label">
            <span className="frame-label-num">{f.num}</span>
            <span>{f.title}</span>
          </div>
          <div className="frame-head">
            <span className="frame-head-title">{f.title}</span>
            <span className="frame-head-tag">{f.kind}</span>
            <div className="frame-head-spacer"></div>
            <span style={{fontFamily:"var(--font-mono)", fontSize:10}}>{f.w}×{f.h}</span>
          </div>
          <div className="frame-body">
            <window.FrameView frame={f} />
          </div>
        </div>
      ))}
    </>
  );
}

/* ─────── App shell ─────── */
function App() {
  const canvasRef = uR(null);
  const bounds = useContentBounds();
  const { tx, ty, scale, setScale, fitAll, focusFrame, onMouseDown, onMouseMove } = usePanZoom(canvasRef, bounds);
  const [drawerOpen, setDrawerOpen] = uS(false);
  const [viewportSize, setViewportSize] = uS({w: window.innerWidth, h: window.innerHeight});

  uE(() => {
    const onResize = () => {
      const el = canvasRef.current;
      if (el) {
        const r = el.getBoundingClientRect();
        setViewportSize({ w: r.width, h: r.height });
      }
    };
    window.addEventListener("resize", onResize);
    onResize();
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Initial fit-all once data is in place
  uE(() => { setTimeout(fitAll, 50); }, [fitAll]);

  // Keyboard shortcuts
  uE(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "0") { fitAll(); }
      if (e.key === "1") { focusFrame(window.FRAMES[0]); }
      if (e.key === "/") { setDrawerOpen(o => !o); e.preventDefault(); }
      if (e.key === "+" || e.key === "=") { setScale(s => Math.min(2.5, s*1.15)); }
      if (e.key === "-") { setScale(s => Math.max(0.06, s/1.15)); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fitAll, focusFrame]);

  const jumpToWorld = (wx, wy) => {
    const r = canvasRef.current.getBoundingClientRect();
    const newTx = r.width/2 - wx*scale;
    const newTy = r.height/2 - wy*scale;
    // setTx/setTy via re-using state — easier to just call focusFrame on a synthetic frame
    focusFrame({ x: wx-200, y: wy-200, w: 400, h: 400 });
  };

  return (
    <div className="app">
      <div className="appbar">
        <button className="appbar-tool-btn" onClick={() => setDrawerOpen(o => !o)} title="Frame index">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </button>
        <div className="appbar-brand">
          <div className="appbar-brand-mark"></div>
          TripFlow · Delivery Canvas
        </div>
        <div className="appbar-sub">璐璐 · 6 域 · 38 意图 · 3 回路</div>
        <div className="appbar-nav">
          {window.FRAMES.map(f => (
            <button key={f.id} onClick={() => focusFrame(f)} title={f.title}>{f.num}</button>
          ))}
        </div>
        <div className="appbar-spacer"></div>
        <div className="appbar-tools">
          <button className="appbar-tool-btn" onClick={() => setScale(s => Math.max(0.06, s/1.2))} title="Zoom out">−</button>
          <div className="appbar-zoom">{Math.round(scale*100)}%</div>
          <button className="appbar-tool-btn" onClick={() => setScale(s => Math.min(2.5, s*1.2))} title="Zoom in">+</button>
          <button className="appbar-tool-btn" onClick={fitAll} title="Fit all (0)">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M2 5V2h3M11 2h3v3M2 11v3h3M11 14h3v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
          <button className="appbar-tool-btn" onClick={() => focusFrame(window.FRAMES[0])} title="Cover (1)">⌂</button>
        </div>
      </div>

      <div
        className="canvas-host"
        ref={canvasRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
      >
        <div
          className="canvas-stage"
          style={{ transform: `translate(${tx}px, ${ty}px) scale(${scale})` }}
        >
          <StageContent />
        </div>

        <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onJumpFrame={focusFrame} />
        <Minimap tx={tx} ty={ty} scale={scale} onJump={jumpToWorld} viewportSize={viewportSize} />

        <div className="hint-pill">
          拖动空白 · 平移 &nbsp; <kbd>⌘</kbd>+滚轮 · 缩放 &nbsp; <kbd>0</kbd> 全览 &nbsp; <kbd>/</kbd> 索引
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
