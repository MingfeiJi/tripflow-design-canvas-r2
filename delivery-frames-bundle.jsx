/* TripFlow Delivery · 画布上的各种 Frame
 * Each Frame is a "page" placed at absolute (x, y, w, h) on the infinite canvas.
 *
 * Exported via window.* :
 *   FRAMES — array of { id, x, y, w, h, kind, payload, label }
 *   FrameView — React component, switches by frame.kind
 */

const { useState, useEffect, useRef, useMemo } = React;

/* ─────── helpers ─────── */
const stagesByIdx = (idx) => window.STAGES.find(s => s.idx === idx);
const intentById  = (id)  => window.INTENTS.find(i => i.id === id);
const intentsByDomain = (d) => window.INTENTS.filter(i => i.domain === d);
const intentsByStage  = (s) => window.INTENTS.filter(i => i.stage === s);

/* ─────────────────────────────────────────────
 *   F1 · Cover
 * ───────────────────────────────────────────── */
function CoverFrame() {
  return (
    <div className="frame-body-pad cover">
      <div style={{fontSize:11, color:"var(--text-3)", fontFamily:"var(--font-mono)", letterSpacing:"0.06em", marginBottom:14, textTransform:"uppercase"}}>
        TripFlow · Delivery Canvas · v1
      </div>
      <h1>璐璐的<em>一日</em>,被<em>压成</em>一条流水线</h1>
      <p className="cover-lead">
        这张画布把 6 个业务域、9 个时段、38 个意图、3 条跨域回路、以及它们各自的可交互原型,
        摆在一张可拖动的图上 —— 既能从「璐璐的一天」读它,也能从「Agent 的工序」读它。
        <br/>每个域右侧嵌入的是<b>真实可点击的产品原型</b>,左侧的卡片是<b>该域所有意图</b>的展开。
      </p>

      <div className="cover-meta">
        <div>
          <div className="label">用户</div>
          <div className="value">璐璐 <em>26 · 情感共鸣赛道</em></div>
        </div>
        <div>
          <div className="label">业务域</div>
          <div className="value">6 个 <em>D1–D6</em></div>
        </div>
        <div>
          <div className="label">用户意图</div>
          <div className="value">38 个 <em>含 4 emergent · 3 P2 · 2 INF</em></div>
        </div>
        <div>
          <div className="label">跨域回路</div>
          <div className="value">3 条 <em>L1 / L2 / L3</em></div>
        </div>
      </div>

      <div className="h-section">图例 <span className="h-sub">/ legend</span></div>
      <div className="cover-legend">
        {window.DOMAINS.map(d => (
          <div className="cover-legend-item" key={d.id}>
            <span className={"dot swatch-" + d.id}></span>
            <b>{d.code}</b> {d.name}
          </div>
        ))}
      </div>

      <div className="h-section" style={{marginTop:18}}>意图分级 <span className="h-sub">/ priority</span></div>
      <div className="cover-legend">
        <div className="cover-legend-item"><span className="dom-intent-tag tag-p0">P0</span> 必须做,核心价值</div>
        <div className="cover-legend-item"><span className="dom-intent-tag tag-p1">P1</span> 应该做,显著加分</div>
        <div className="cover-legend-item"><span className="dom-intent-tag tag-p2">P2</span> 可以做,锦上添花</div>
        <div className="cover-legend-item"><span className="dom-intent-tag tag-emb">EMB</span> Emergent · 推演中冒出来的</div>
        <div className="cover-legend-item"><span className="dom-intent-tag tag-inf">INF</span> 后台,无前端</div>
        <div className="cover-legend-item"><span className="dom-intent-tag tag-mrg">MRG</span> 与他域意图合并</div>
        <div className="cover-legend-item"><span className="dom-intent-tag tag-new">NEW</span> 推演中新增 · brief 未列</div>
      </div>

      <div style={{marginTop:24, fontSize:11, color:"var(--text-3)", fontFamily:"var(--font-mono)"}}>
        操作 · 拖动空白区平移 · 滚轮缩放 · 顶部 ☰ 跳转任意 frame · 域 frame 内嵌 iframe 可直接点击交互
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
 *   F2 · Persona
 * ───────────────────────────────────────────── */
function PersonaFrame() {
  const p = window.PERSONA;
  return (
    <div className="frame-body-pad">
      <div className="persona-row">
        <div className="persona-avatar">璐</div>
        <div>
          <div style={{fontSize:24, fontWeight:500, letterSpacing:"-0.02em"}}>{p.name}</div>
          <div style={{fontSize:13, color:"var(--text-2)", marginTop:3}}>{p.age} · {p.role}</div>
          <div style={{fontSize:11, color:"var(--text-3)", marginTop:6, lineHeight:1.55}}>{p.scale}<br/>{p.device}</div>
        </div>
      </div>

      <div className="persona-quote">"{p.quote}"</div>

      <div className="persona-stat">
        <div>
          <div className="label">目标</div>
          <div className="value">
            {p.goals.map((g,i) => <div key={i}>· {g}</div>)}
          </div>
        </div>
        <div>
          <div className="label">痛点</div>
          <div className="value">
            {p.pains.map((g,i) => <div key={i}>· {g}</div>)}
          </div>
        </div>
      </div>

      <div className="h-section">环境 <span className="h-sub">/ ambient context</span></div>
      <div style={{fontSize:12, color:"var(--text-2)", lineHeight:1.6}}>{p.ambient}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
 *   F3 · Story Map (9 stages × 6 domains, with intents)
 * ───────────────────────────────────────────── */
function StoryMapFrame() {
  const STAGES = window.STAGES, DOMAINS = window.DOMAINS, INTENTS = window.INTENTS;
  return (
    <div className="frame-body-pad" style={{overflow:"auto"}}>
      <div style={{fontSize:11, color:"var(--text-3)", marginBottom:10, lineHeight:1.55}}>
        竖轴 = 6 业务域 · 横轴 = 璐璐的 9 个时段 · 单元格内是该域在那个时段的具体意图。
        颜色越深 = 优先级越高。可以横着读(璐璐一天怎么过)也可以竖着读(每个域怎么贯穿一天)。
      </div>
      <div className="storymap">
        <div className="sm-axis">域 \ 时段</div>
        {STAGES.map(s => (
          <div className="sm-stage" key={s.idx}>
            <span>{s.idx}. {s.label}</span>
            <span className="time">{s.time}</span>
          </div>
        ))}

        {DOMAINS.map(d => {
          const cells = [];
          for (let s = 1; s <= 9; s++) {
            const ints = INTENTS.filter(i => i.domain === d.id && i.stage === s);
            cells.push(
              <div className={"sm-cell " + (ints.length ? "cell-" + d.id : "empty")} key={`${d.id}-${s}`}>
                {ints.map(it => (
                  <div className={"sm-card " + (
                    it.kind === "P0" ? "p0" :
                    it.kind === "P1" ? "p1" :
                    it.kind === "P2" ? "p2" :
                    it.kind === "EMB" ? "emb" :
                    it.kind === "INF" ? "inf" : "p2"
                  )} key={it.id} title={it.name}>
                    <span className="iid">{it.id}</span>
                    <span>{it.name}</span>
                  </div>
                ))}
              </div>
            );
          }
          return (
            <React.Fragment key={d.id}>
              <div className="sm-axis-domain">
                <span className={"dot swatch-" + d.id}></span>
                <span>{d.name}</span>
                <span className="id">{d.code}</span>
              </div>
              {cells}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
 *   F4 · Day in life (timeline)
 * ───────────────────────────────────────────── */
function DayInLifeFrame() {
  const DAY = window.DAY;
  return (
    <div className="frame-body-pad" style={{overflow:"auto"}}>
      <div style={{fontSize:11, color:"var(--text-3)", marginBottom:14, lineHeight:1.55}}>
        璐璐周二 · 一条片子从'看到爆款'到'排期发布 + 复盘'的全过程。
        <span style={{display:"inline-block", marginLeft:10}}>
          <span style={{display:"inline-block", width:8, height:8, borderRadius:50, background:"var(--d1)", marginRight:4}}></span>璐璐
          <span style={{display:"inline-block", width:8, height:8, borderRadius:50, background:"var(--d3)", marginLeft:8, marginRight:4}}></span>Agent
          <span style={{display:"inline-block", width:8, height:8, borderRadius:50, background:"var(--d4)", marginLeft:8, marginRight:4}}></span>Memory
        </span>
      </div>
      {DAY.map((row, i) => (
        <div className="day-row" key={i}>
          <div className={"day-time " + (row.key ? "key" : "")}>{row.time}</div>
          <div className="day-events">
            <div className={"day-event actor-" + row.actor}>
              <span className="actor">{row.actor === "luu" ? "璐璐" : row.actor === "agent" ? "Agent" : "Mem"}</span>
              {row.iid && <span className="iid">{row.iid}</span>}
              {row.text}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
 *   F5 · 3 cross-domain loops
 * ───────────────────────────────────────────── */
function LoopsFrame() {
  return (
    <div className="frame-body-pad">
      <div style={{fontSize:11, color:"var(--text-3)", marginBottom:14, lineHeight:1.55}}>
        三条贯穿多个域的回路。它们解释了「为什么 6 个域要长在一起」 —— 任何一段被切掉,
        璐璐就要回到现在那个'切窗口、找文件、查数据'的痛苦工作流。
      </div>
      <div className="loops">
        {window.LOOPS.map(loop => (
          <div className="loop" key={loop.n}>
            <h4><span className="num">{loop.n}</span> {loop.name}</h4>
            <p>{loop.desc}</p>
            <div className="loop-flow">
              {loop.flow.map((f, i) => (
                <React.Fragment key={i}>
                  <div className={"loop-step " + f.domain}>{f.code}</div>
                  {i < loop.flow.length - 1 && <span className="loop-arrow">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
 *   F6..F11 · Domain frames (one per D1..D6)
 *   Each shows: intents list (left) + embedded prototype (right)
 * ───────────────────────────────────────────── */
function DomainFrame({ domainId, frameW, frameH }) {
  const dom = window.DOMAINS.find(d => d.id === domainId);
  const ints = intentsByDomain(domainId);
  const [activeIid, setActiveIid] = useState(ints[0]?.id);
  const active = ints.find(i => i.id === activeIid) || ints[0];
  const iframeRef = useRef(null);

  // when user clicks an intent, jump iframe to the corresponding domain route
  // (all intents of one domain share that domain's route)
  useEffect(() => {
    if (iframeRef.current) {
      const url = "TripFlow M2.html#" + dom.route;
      // Set src once; subsequent intent clicks within same domain don't reload.
    }
  }, [domainId]);

  const protoSrc = (window.__resources && window.__resources.m2)
    ? window.__resources.m2 + "#" + dom.route
    : "TripFlow M2 (standalone).html#" + dom.route;

  return (
    <div className={"frame-body-pad dom-d" + dom.id.slice(1)} style={{height:"100%", display:"flex", flexDirection:"column"}}>
      <div className="dom-head">
        <div className="dom-mark">{dom.code}</div>
        <div style={{flex:1}}>
          <div className="dom-name">{dom.name}</div>
          <div className="dom-meta">{dom.one}</div>
        </div>
        <div className="dom-meta">{ints.length} 个意图</div>
      </div>

      <div className="dom-grid">
        <div className="dom-intents">
          {ints.map(it => (
            <div
              key={it.id}
              className={"dom-intent " + (activeIid === it.id ? "active" : "")}
              onClick={() => setActiveIid(it.id)}
            >
              <div className="dom-intent-head">
                <span className="dom-intent-iid">{it.id}</span>
                <span className="dom-intent-name">{it.name}</span>
                <span className={"dom-intent-tag tag-" + it.kind.toLowerCase()}>{it.kind}</span>
              </div>
              <div className="dom-intent-quote">"{it.who}"</div>
              {activeIid === it.id && (
                <div className="dom-intent-tri">
                  <div>
                    <div className="h">用户</div>
                    <div className="b">{it.who}</div>
                  </div>
                  <div>
                    <div className="h">Agent</div>
                    <div className="b">{it.agent}</div>
                  </div>
                  <div>
                    <div className="h">前端</div>
                    <div className="b">{it.ui}</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="proto-embed">
          <div className="proto-bar">
            <div className="dots"><span/><span/><span/></div>
            <span style={{fontSize:11, color:"var(--text-2)"}}>可交互原型 · {dom.code} {dom.name}</span>
            <span className="url">TripFlow M2.html#{dom.route}</span>
            <button className="open-btn" onClick={() => window.open(protoSrc, "_blank")}>独立打开 ↗</button>
          </div>
          <div className="proto-iframe-wrap">
            <ProtoEmbed src={protoSrc} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* iframe with auto-fit scale */
function ProtoEmbed({ src }) {
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(1);
  const NATIVE_W = 1440, NATIVE_H = 900;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      const s = Math.min(r.width / NATIVE_W, r.height / NATIVE_H);
      setScale(s);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} style={{position:"absolute", inset:0, overflow:"hidden", background:"#0E0E10"}}>
      <iframe
        src={src}
        style={{
          width: NATIVE_W + "px",
          height: NATIVE_H + "px",
          border: "none",
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
          position: "absolute", top: 0, left: 0,
        }}
        loading="lazy"
        title={src}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
 *   FRAMES layout — absolute (x,y,w,h) on canvas
 *
 *   Layout strategy:
 *
 *      ROW A:   [Cover]    [Persona]                 (top intro)
 *      ROW B:   [─────── Story Map ───────────]      (the 9×6 grid)
 *      ROW C:   [Day in life]   [3 Loops]            (the temporal + structural views)
 *      ROW D:   [D1] [D2] [D3]                       (3 domain decks)
 *      ROW E:   [D4] [D5] [D6]                       (3 domain decks)
 *
 *   Frames are intentionally large; canvas pans/zooms.
 * ───────────────────────────────────────────── */

/* Domain frames are wide (intent list + 16:10 prototype) */
const DOM_W = 1500, DOM_H = 940;
const GAP = 90;

const FRAMES = [
  /* ROW A · intro */
  { id: "cover", x: 0,          y: 0,    w: 720, h: 560, kind: "cover",  num: "01", title: "Cover" },
  { id: "persona", x: 720+GAP,  y: 0,    w: 600, h: 560, kind: "persona", num: "02", title: "Persona · 璐璐" },

  /* ROW B · story map */
  { id: "storymap", x: 0,       y: 560+GAP, w: 1410, h: 720, kind: "storymap", num: "03", title: "Story Map · 9 时段 × 6 业务域 × 38 意图" },

  /* ROW C · day-in-life + loops */
  { id: "day",   x: 0,           y: 560+720+GAP*2, w: 660,  h: 920, kind: "day",   num: "04", title: "Day in life · 璐璐 周二" },
  { id: "loops", x: 660+GAP,     y: 560+720+GAP*2, w: 750, h: 480, kind: "loops", num: "05", title: "3 条跨域回路" },

  /* ROW D · D1 D2 D3 */
  { id: "d1", x: 0,                  y: 560+720+920+GAP*3, w: DOM_W, h: DOM_H, kind: "domain", payload: "d1", num: "06", title: "D1 · 爆款抓取与归因", domainTone: "d1" },
  { id: "d2", x: DOM_W+GAP,          y: 560+720+920+GAP*3, w: DOM_W, h: DOM_H, kind: "domain", payload: "d2", num: "07", title: "D2 · 选题洞察与立项", domainTone: "d2" },
  { id: "d3", x: (DOM_W+GAP)*2,      y: 560+720+920+GAP*3, w: DOM_W, h: DOM_H, kind: "domain", payload: "d3", num: "08", title: "D3 · 脚本创作", domainTone: "d3" },

  /* ROW E · D4 D5 D6 */
  { id: "d4", x: 0,                  y: 560+720+920+DOM_H+GAP*4, w: DOM_W, h: DOM_H, kind: "domain", payload: "d4", num: "09", title: "D4 · 素材库管理", domainTone: "d4" },
  { id: "d5", x: DOM_W+GAP,          y: 560+720+920+DOM_H+GAP*4, w: DOM_W, h: DOM_H, kind: "domain", payload: "d5", num: "10", title: "D5 · 剪辑生产", domainTone: "d5" },
  { id: "d6", x: (DOM_W+GAP)*2,      y: 560+720+920+DOM_H+GAP*4, w: DOM_W, h: DOM_H, kind: "domain", payload: "d6", num: "11", title: "D6 · 审核与发布", domainTone: "d6" },
];

/* Section markers (floating titles between rows) */
const SECTIONS = [
  { x: 0, y: -52, num: "PART 1", title: "概览", sub: "From persona to story" },
  { x: 0, y: 560+GAP-52, num: "PART 2", title: "全景图", sub: "9 stages × 6 domains" },
  { x: 0, y: 560+720+GAP*2-52, num: "PART 3", title: "结构", sub: "How a day flows · how loops connect" },
  { x: 0, y: 560+720+920+GAP*3-52, num: "PART 4", title: "六个域", sub: "Each with intents + a live prototype" },
];

/* Connectors: visual hints linking story → prototypes */
const CONNECTORS = [
  // story map → each domain frame
  { from: "storymap", to: "d1" },
  { from: "storymap", to: "d2" },
  { from: "storymap", to: "d3" },
  // day → loops
  { from: "day", to: "loops", label: "复用" },
];

/* ─────────────────────────────────────────────
 *   FrameView dispatcher
 * ───────────────────────────────────────────── */
function FrameView({ frame }) {
  switch (frame.kind) {
    case "cover":    return <CoverFrame />;
    case "persona":  return <PersonaFrame />;
    case "storymap": return <StoryMapFrame />;
    case "day":      return <DayInLifeFrame />;
    case "loops":    return <LoopsFrame />;
    case "domain":   return <DomainFrame domainId={frame.payload} frameW={frame.w} frameH={frame.h} />;
    default: return <div style={{padding:20}}>unknown frame</div>;
  }
}

window.FRAMES = FRAMES;
window.SECTIONS = SECTIONS;
window.CONNECTORS = CONNECTORS;
window.FrameView = FrameView;
