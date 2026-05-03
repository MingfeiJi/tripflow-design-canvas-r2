// overview-pages.jsx · Hi-fi mockup body for each PAGE node.
// Each component returns just the .pf-body content (the .pf wrapper + bar + foot are added by the renderer).
(function() {

const Row = ({ children, kind, style }) => (
  <div className={"m-row" + (kind ? " " + kind : "")} style={style}>{children}</div>
);
const Chip = ({ children, kind }) => <span className={"m-chip" + (kind ? " " + kind : "")}>{children}</span>;
const Btn = ({ children, kind }) => <span className={"m-btn" + (kind ? " " + kind : "")}>{children}</span>;
const Bar = ({ pct }) => <div className="m-bar"><i style={{ width: pct + "%" }}/></div>;
const Stat = ({ lab, val, sub }) => <div className="m-stat"><div className="lab">{lab}</div><div className="val">{val}</div>{sub && <div className="sub">{sub}</div>}</div>;
const Mini = ({ children, color = "var(--ink-3)", sz = 9.5 }) => <span style={{ fontSize: sz, color }}>{children}</span>;

// ─── 系统层 ───
const SysHome = () => (<>
  <div className="m-hstack" style={{ alignItems: "flex-start" }}>
    <div className="m-grow">
      <div style={{ fontSize: 10, fontWeight: 600 }}>早 8:30 · 2 个早起决定</div>
      <Mini>意图调度中心 · 推送 vs 待办</Mini>
    </div>
    <Chip kind="info">LL</Chip>
  </div>
  <Row kind="warn">
    <Chip kind="p0">P0</Chip>
    <span className="m-grow" style={{ fontSize: 9.5, fontWeight: 500 }}>立即进入选题: t_002 阿尔卑斯卧铺</span>
    <Btn kind="warn">→</Btn>
  </Row>
  <div className="m-grid-3">
    <Stat lab="昨夜爆款" val="142" sub="↑23"/>
    <Stat lab="可做选题" val="6" sub="1 P0"/>
    <Stat lab="待发布" val="3" sub="19:00"/>
  </div>
  <Row kind="success" style={{ fontSize: 9 }}>
    <Chip kind="ok">钩子</Chip>
    <span className="m-grow">hk_023 凌晨3点 升 S 级</span>
  </Row>
</>);

const SysTeammates = () => (<>
  <div style={{ fontSize: 10, color: "var(--ink-3)" }}>5 个 agent 在岗</div>
  {[
    { n: "Scout · 抓爆款", t: "运行中" },
    { n: "Topic · 选题归因", t: "待召唤" },
    { n: "Writer · 脚本", t: "运行中" },
    { n: "Cutter · 剪辑", t: "待命" },
    { n: "Publisher · 发布", t: "夜间" },
  ].map(a => (
    <Row key={a.n} style={{ fontSize: 9.5 }}>
      <span className="m-thumb-sq" style={{ width: 12, height: 12 }}/>
      <span className="m-grow">{a.n}</span>
      <Mini>{a.t}</Mini>
    </Row>
  ))}
</>);

const SysSkills = () => (<>
  <div className="m-grid-3" style={{ fontSize: 9, gridTemplateColumns: "1fr 1fr 1fr", gap: 4 }}>
    <div style={{ borderRight: "0.5px solid var(--line-1)", paddingRight: 4 }}>
      <div style={{ fontSize: 8.5, color: "var(--ink-3)", marginBottom: 3 }}>SKILLS · 12</div>
      <Mini sz={8.5}>仿写 / 归因 / 召回 / 剪辑</Mini>
    </div>
    <div style={{ borderRight: "0.5px solid var(--line-1)", paddingRight: 4 }}>
      <div style={{ fontSize: 8.5, color: "var(--ink-3)", marginBottom: 3 }}>RULES · 24</div>
      <Mini sz={8.5}>合规白名单 / 优惠码 / 风险词</Mini>
    </div>
    <div>
      <div style={{ fontSize: 8.5, color: "var(--ink-3)", marginBottom: 3 }}>MEMORY · 7</div>
      <Mini sz={8.5}>钩子 / 风格 / max / 模板...</Mini>
    </div>
  </div>
  <Row><Chip kind="mem">钩子库</Chip><span className="m-grow">324 条 · S 级 18</span></Row>
  <Row><Chip kind="mem">风格库</Chip><span className="m-grow">3 账号 voice fingerprint</span></Row>
  <Row><Chip kind="mem">表现指纹</Chip><span className="m-grow">钩子×平台×主题 矩阵</span></Row>
</>);

const SysInbox = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>3 待处理 · AI 询问 / 决策</div>
  <Row kind="warn"><Chip kind="warn">Q</Chip><span className="m-grow">段④缺口怎么处理?</span><Btn>看</Btn></Row>
  <Row><Chip kind="info">Q</Chip><span className="m-grow">钩子 A/B 选哪一个</span><Btn>看</Btn></Row>
  <Row><Chip kind="info">Q</Chip><span className="m-grow">封面 3 候选投票</span><Btn>看</Btn></Row>
</>);

// ─── D1 ───
const D1Home = () => (<>
  <div className="m-hstack">
    <Chip kind="info">D1 主页 · I1.1</Chip>
    <span style={{ fontSize: 9.5, color: "var(--ink-3)", marginLeft: "auto" }}>142 · 7d</span>
  </div>
  {[
    { t: "凌晨3点的阿尔卑斯卧铺", b: "英铁", v: "182w", s: "↑3.1×" },
    { t: "79欧穿越意大利的夜车", b: "意铁", v: "92w", s: "↑2.4×" },
    { t: "夜火车 vs 廉航 一图对比", b: "欧铁", v: "67w", s: "↑1.9×" },
  ].map(r => (
    <Row key={r.t} style={{ fontSize: 9 }}>
      <span className="m-thumb"/>
      <span className="m-grow">{r.t}</span>
      <Mini>{r.b}</Mini>
      <Chip kind="ok">{r.s}</Chip>
    </Row>
  ))}
  <div className="m-hstack" style={{ marginTop: 2 }}>
    <Btn>粘链接 → 仿写</Btn>
    <Btn>趋势</Btn>
    <Btn>钩子</Btn>
  </div>
</>);

const D1Rewrite = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I1.2 · 仿写候选</div>
  <Row kind="muted" style={{ fontSize: 9 }}><span className="m-mono m-grow">douyin.com/v/7392...</span><Chip kind="ok">已抓</Chip></Row>
  <div style={{ fontSize: 9, lineHeight: 1.4 }}>
    <Mini>原文转录 (45s)</Mini><br/>
    全意大利唯一的夜卧 · 票价只要 79 欧 · 凌晨 3 点窗外是阿尔卑斯山...
  </div>
  <div className="m-hstack">
    <Stat lab="脚本质量分" val="0.82" sub="可直进 D3"/>
    <Stat lab="改写完成度" val="0.65" sub="去意铁化"/>
  </div>
  <div className="m-hstack">
    <Btn kind="primary">→ 直进 D3</Btn>
    <Btn>看归因</Btn>
  </div>
</>);

const D1Trends = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I1.3 · 趋势聚类 · 7d</div>
  <div style={{ position: "relative", height: 60, background: "var(--bg-2)", borderRadius: 3, padding: 6, fontSize: 9 }}>
    <span style={{ position: "absolute", top: 8, left: 14, fontSize: 13, fontWeight: 700, color: "var(--c-d2)" }}>夜卧</span>
    <span style={{ position: "absolute", top: 26, left: 80, fontSize: 11, fontWeight: 600 }}>凌晨</span>
    <span style={{ position: "absolute", top: 12, right: 20, fontSize: 10 }}>窗外</span>
    <span style={{ position: "absolute", bottom: 6, left: 22, fontSize: 9, color: "var(--ink-3)" }}>阿尔卑斯</span>
    <span style={{ position: "absolute", bottom: 6, right: 30, fontSize: 9, color: "var(--ink-3)" }}>欧铁</span>
  </div>
  <Row><Chip kind="ok">+62%</Chip><span className="m-grow">「夜卧」 7d 搜索</span></Row>
  <Row><Chip kind="ok">+38%</Chip><span className="m-grow">「凌晨」</span></Row>
</>);

const D1Attrib = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I1.6 · 单条归因 · 凌晨3点的阿尔卑斯</div>
  <div className="m-grid-2">
    <Stat lab="钩子分" val="9.2" sub="数据型"/>
    <Stat lab="情绪锚" val="8.8" sub="孤独"/>
    <Stat lab="信息密度" val="7.4" sub="3 决策点"/>
    <Stat lab="新颖度" val="9.0" sub="首发"/>
  </div>
  <Row kind="success" style={{ fontSize: 9 }}>
    <Chip kind="ok">为什么火</Chip>
    <span className="m-grow">数据钩子 + 反差时点 + 孤独情绪 → 算法偏好</span>
  </Row>
  <Btn kind="primary">→ 立项 (跨 D2)</Btn>
</>);

const D1Hooks = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I1.5 · 钩子库 · 324</div>
  {[
    { id: "hk_023", t: "凌晨 3 点的__", g: "S", ct: 47 },
    { id: "hk_041", t: "全__唯一的__", g: "S", ct: 38 },
    { id: "hk_018", t: "__欧带你看__", g: "A", ct: 24 },
    { id: "hk_062", t: "你以为 X 其实 Y", g: "A", ct: 19 },
  ].map(h => (
    <Row key={h.id} style={{ fontSize: 9 }}>
      <Mini>{h.id}</Mini>
      <span className="m-grow">{h.t}</span>
      <Chip kind={h.g === "S" ? "ok" : "info"}>{h.g}</Chip>
      <Mini>×{h.ct}</Mini>
    </Row>
  ))}
</>);

// ─── D2 ───
const D2Home = () => (<>
  <div className="m-hstack">
    <Chip kind="warn">P0 · 1</Chip>
    <Mini>总 6 · T-3w</Mini>
    <Btn style={{ marginLeft: "auto" }}>日历</Btn>
    <Btn>迁移</Btn>
  </div>
  {[
    { p0: true, t: "凌晨3点的阿尔卑斯卧铺", b: "意铁", w: "T-3w", f: 8.7 },
    { t: "意大利夜火车攻略", b: "意铁", w: "T-1w", f: 6.3 },
    { t: "黄金周机票 vs 火车", b: "意铁", w: "本周", f: 5.8 },
  ].map(t => (
    <Row key={t.t} kind={t.p0 ? "warn" : ""} style={{ fontSize: 9 }}>
      {t.p0 && <Chip kind="p0">P0</Chip>}
      <span className="m-grow">{t.t}</span>
      <Mini>{t.b}</Mini>
      <Mini>F {t.f}</Mini>
    </Row>
  ))}
</>);

const D2Topic = () => (<>
  <div className="m-hstack">
    <Chip kind="p0">P0</Chip>
    <span style={{ fontSize: 10, fontWeight: 600 }}>t_002 · 凌晨 3 点的阿尔卑斯卧铺</span>
  </div>
  <Mini>4 维归因 · Fresh 8.7 · T-3w 黄金周</Mini>
  <div className="m-vstack">
    <Row style={{ fontSize: 8.5 }}><Chip kind="info">D1</Chip><span className="m-grow">爆款 · 英铁 4 条</span><Mini>↑2.4×</Mini></Row>
    <Row style={{ fontSize: 8.5 }}><Chip kind="info">D2</Chip><span className="m-grow">上升词 · 夜卧 +62%</span></Row>
    <Row style={{ fontSize: 8.5 }}><Chip kind="info">D4</Chip><span className="m-grow">历史空白 · max 0 重叠</span></Row>
    <Row style={{ fontSize: 8.5 }}><Chip kind="info">D6</Chip><span className="m-grow">营销 · 5/1 黄金周</span></Row>
  </div>
  <div className="m-hstack">
    <Btn kind="primary">→ 写脚本</Btn>
    <Btn>收藏</Btn>
    <Btn>推迟</Btn>
  </div>
</>);

const D2Cal = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I2.5 · 营销日历</div>
  <div className="m-grid-4" style={{ fontSize: 8.5, gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
    {["周一","周二","周三","周四","周五","周六","周日"].map(d => (
      <div key={d} style={{ textAlign: "center", color: "var(--ink-3)", fontSize: 7.5 }}>{d}</div>
    ))}
    {Array.from({length: 14}).map((_, i) => (
      <div key={i} style={{
        height: 22, borderRadius: 2, background: i === 5 ? "var(--c-d2)" : (i === 12 ? "var(--c-d2-soft)" : "var(--bg-2)"),
        color: i === 5 ? "white" : "var(--ink-2)", fontSize: 8, display: "flex", alignItems: "center", justifyContent: "center"
      }}>{i + 1}</div>
    ))}
  </div>
  <Row kind="warn" style={{ fontSize: 9 }}><Chip kind="p0">5/1</Chip><span className="m-grow">黄金周 · T-3w 锚点</span></Row>
</>);

const D2Migrate = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I2.7 · 跨业务线迁移</div>
  <Row><Mini>源</Mini><span className="m-grow">英铁: 凌晨3点的阿尔卑斯</span><Chip kind="ok">182w</Chip></Row>
  <div style={{ fontSize: 11, color: "var(--ink-3)", textAlign: "center", margin: "2px 0" }}>↓ 替换实体 · 本地化</div>
  <Row kind="success"><Mini>目</Mini><span className="m-grow">意铁: 79 欧穿越意大利夜车</span><Chip kind="ok">建议</Chip></Row>
  <Btn kind="primary">→ 立项 t_002</Btn>
</>);

// ─── D3 ───
const D3Editor = () => (<>
  <div className="m-hstack">
    <Mini>sc_45s_pov_v3 · 5 段 · 45s</Mini>
    <Btn style={{ marginLeft: "auto" }}>钩子A/B</Btn>
    <Btn>预审</Btn>
  </div>
  <div className="m-timeline">
    <i style={{ flex: 3, background: "var(--c-d3-soft)" }}>钩子3s</i>
    <i style={{ flex: 8, background: "var(--c-d4-soft)" }}>背景8s</i>
    <i style={{ flex: 14, background: "var(--c-d5-soft)" }}>过程14s</i>
    <i style={{ flex: 12, background: "var(--c-d2-soft)" }}>反差12s</i>
    <i style={{ flex: 8, background: "var(--c-d6-soft)" }}>转化8s</i>
  </div>
  <div style={{ fontSize: 9, lineHeight: 1.45, padding: 6, background: "var(--bg-2)", borderRadius: 3 }}>
    <Mini>段 ① 钩子</Mini><br/>
    "全意大利唯一的夜卧 · 票价只要 79 欧" <span style={{ color: "var(--c-d3)" }}>← 套用 hk_023</span>
  </div>
  <div className="m-hstack">
    <Btn kind="primary">→ 找素材 (D4)</Btn>
    <Mini>v3 自动保存</Mini>
  </div>
</>);

const D3Hooks = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I3.4 · 多钩子 A/B · 5 候选</div>
  {[
    { l: "A 数据型", t: "全意大利唯一的夜卧, 79 欧", sc: "9.2", on: true },
    { l: "B 情绪型", t: "凌晨3点, 我在阿尔卑斯", sc: "8.7" },
    { l: "C 反差型", t: "你以为是廉航, 其实是夜车", sc: "8.4" },
    { l: "D 攻略型", t: "意铁夜卧完整攻略", sc: "7.5" },
    { l: "E 故事型", t: "我父亲第一次坐夜车", sc: "7.1" },
  ].map(h => (
    <Row key={h.l} kind={h.on ? "success" : ""} style={{ fontSize: 9 }}>
      <Mini>{h.l}</Mini>
      <span className="m-grow">{h.t}</span>
      <Chip kind={h.on ? "ok" : "info"}>{h.sc}</Chip>
    </Row>
  ))}
</>);

const D3Accounts = () => (<>
  <div className="m-hstack">
    {["默认","实用","文艺"].map((a, i) => (
      <Chip key={a} kind={i === 0 ? "ok" : "info"}>{a}</Chip>
    ))}
    <Mini style={{ marginLeft: "auto" }}>I3.7</Mini>
  </div>
</>);

const D3Audit = () => (<>
  <div className="m-hstack">
    <Chip kind="ok">合规✓</Chip>
    <Chip kind="ok">事实✓</Chip>
    <Chip kind="warn">风险 1</Chip>
    <Mini style={{ marginLeft: "auto" }}>I3.6</Mini>
  </div>
</>);

// ─── D4 ───
const D4Home = () => (<>
  <Mini>D4 · 5 段并行召回</Mini>
  {[
    { i: 1, lab: "钩子", sc: 0.92, ok: true, c: 5 },
    { i: 2, lab: "背景", sc: 0.85, ok: true, c: 4 },
    { i: 3, lab: "过程", sc: 0.78, ok: true, c: 7 },
    { i: 4, lab: "反差", sc: 0.0, gap: true },
    { i: 5, lab: "转化", sc: 0.71, ok: true, c: 3 },
  ].map(s => (
    <Row key={s.i} kind={s.gap ? "danger" : ""} style={{ fontSize: 9 }}>
      <Mini>段{s.i}</Mini>
      <span className="m-grow">{s.lab}</span>
      {s.gap ? <Chip kind="err">缺口</Chip> : <Chip kind="ok">{s.sc} · {s.c}条</Chip>}
    </Row>
  ))}
  <Btn kind="warn">去 KP3 决策段 ④ →</Btn>
</>);

const D4Gap = () => (<>
  <div className="m-hstack">
    <Chip kind="err">硬缺口</Chip>
    <span style={{ fontSize: 10, fontWeight: 600 }}>段 ④ 反差</span>
    <Mini style={{ marginLeft: "auto" }}>KP3</Mini>
  </div>
  <Mini>已查 max 1247 条 · 0 命中</Mini>
  <div className="m-vstack">
    <Row style={{ fontSize: 9 }}>
      <Chip kind="info">A</Chip><span className="m-grow">降级 · 改钩子绕过</span><Btn>选 A</Btn>
    </Row>
    <Row kind="success" style={{ fontSize: 9 }}>
      <Chip kind="ok">B</Chip><span className="m-grow">补采 6 镜位 · ETA 18h · ¥120</span><Btn kind="primary">选 B (推荐)</Btn>
    </Row>
    <Row style={{ fontSize: 9 }}>
      <Chip>C</Chip><span className="m-grow">等待 UGC 召回 · 不确定</span><Btn>选 C</Btn>
    </Row>
  </div>
</>);

const D4Supply = () => (<>
  <div className="m-hstack">
    <Mini>sup_417 · 6 镜位 · ETA 18h</Mini>
    <Chip kind="ok" style={{ marginLeft: "auto" }}>派单成功</Chip>
  </div>
</>);

const D4Upload = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I4.5 · 入库打标</div>
  <Row><span className="m-thumb"/><span className="m-grow">IMG_2401.MOV</span><Chip kind="ok">采集中</Chip></Row>
  <div style={{ fontSize: 9, lineHeight: 1.4 }}>
    <Mini>自动归类</Mini><br/>
    场景: 室内/卧铺 · 时间: 夜 · 情绪: 静谧 · 镜位: 中景
  </div>
  <Row kind="success"><Chip kind="ok">5 种用法</Chip><span className="m-grow">钩子/背景/过程/反差/转化</span></Row>
</>);

// ─── D5 ───
const D5Editor = () => (<>
  <div className="m-hstack">
    <Mini>max · 14 clips · 4 轨</Mini>
    <Mini style={{ marginLeft: "auto" }}>00:42.4 / 00:45.0</Mini>
  </div>
  {/* timeline tracks */}
  {[
    { lab: "V1", segs: [3, 8, 14, 12, 8] },
    { lab: "V2", segs: [0, 4, 6, 10, 4] },
    { lab: "字幕", segs: [3, 8, 14, 12, 8] },
    { lab: "音", segs: [3, 8, 14, 12, 8] },
  ].map((tr, i) => (
    <div key={tr.lab} className="m-hstack" style={{ gap: 4 }}>
      <Mini sz={8}>{tr.lab}</Mini>
      <div style={{ flex: 1, height: 10, display: "flex", borderRadius: 2, overflow: "hidden", background: "var(--bg-2)" }}>
        {tr.segs.map((s, j) => s > 0 ? <i key={j} style={{ flex: s, background: ["var(--c-d3-soft)","var(--c-d4-soft)","var(--c-d5-soft)","var(--c-d2-soft)","var(--c-d6-soft)"][j], borderRight: "0.5px solid white" }}/> : <i key={j} style={{ flex: s }}/>)}
      </div>
    </div>
  ))}
  <Row style={{ fontSize: 9 }}><Chip kind="warn">建议</Chip><span className="m-grow">字幕 23-25s 与音轨错位 0.32s</span><Btn>修</Btn></Row>
  <div className="m-hstack">
    <Btn>封面候选</Btn>
    <Btn kind="primary">→ 审核 (D6)</Btn>
  </div>
</>);

const D5Cover = () => (<>
  <div style={{ fontSize: 9.5, color: "var(--ink-3)" }}>I5.4 · 封面 3 候选</div>
  <div className="m-grid-3" style={{ gap: 5 }}>
    {[
      { t: "数据型", c: "var(--c-d2-soft)" },
      { t: "情绪型", c: "var(--c-d6-soft)" },
      { t: "信息型", c: "var(--c-d1-soft)" },
    ].map(c => (
      <div key={c.t} style={{ aspectRatio: "9/16", background: c.c, borderRadius: 3, position: "relative", padding: 4 }}>
        <span style={{ position: "absolute", bottom: 4, left: 4, fontSize: 8, fontWeight: 600 }}>{c.t}</span>
      </div>
    ))}
  </div>
  <Mini>CTR 预估 · 数据型 4.2% / 情绪 3.8% / 信息 3.1%</Mini>
</>);

// ─── D6 ───
const D6Home = () => (<>
  <Mini>D6 · 3 平台错峰排程</Mini>
  {[
    { p: "小红书", t: "19:00", e: "✨🚂🌙" },
    { p: "抖音",   t: "19:10", e: "📍🌙" },
    { p: "ins",    t: "19:20", e: "🚂✨" },
  ].map(r => (
    <Row key={r.p} style={{ fontSize: 9 }}>
      <span className="m-thumb-sq" style={{ width: 14, height: 14 }}/>
      <span className="m-grow">{r.p}</span>
      <Mini className="m-mono">{r.t}</Mini>
      <Mini>{r.e}</Mini>
    </Row>
  ))}
  <Row kind="success" style={{ fontSize: 8.5 }}>
    <Chip kind="ok">合规✓</Chip>
    <Chip kind="ok">差异化文案</Chip>
    <Chip kind="warn">30min 可撤</Chip>
  </Row>
  <Btn kind="primary">确认排程</Btn>
</>);

const D6Metrics = () => (<>
  <div className="m-hstack">
    <Chip kind="info">+24h</Chip>
    <Mini>I6.5 · 数据回流</Mini>
  </div>
  <div className="m-grid-3">
    <Stat lab="播放" val="58w" sub="↑1.8×"/>
    <Stat lab="互动" val="9.3%" sub="行业 4.1%"/>
    <Stat lab="留资" val="412" sub="预订 27"/>
  </div>
  <Row kind="success" style={{ fontSize: 9 }}>
    <Chip kind="ok">钩子升级</Chip>
    <span className="m-grow">hk_023 → S 级 · 起草 3 延伸</span>
  </Row>
  <Row style={{ fontSize: 9 }}>
    <Chip kind="mem">↻ 写记忆层</Chip>
    <span className="m-grow">表现指纹 + 风格库</span>
  </Row>
</>);

// ─── 记忆层 ───
const MemHooks = () => (<>
  <Mini>钩子库 · 7 维结构</Mini>
  <div className="m-grid-3" style={{ fontSize: 8.5 }}>
    <Stat lab="S 级" val="18"/>
    <Stat lab="A 级" val="76"/>
    <Stat lab="总数" val="324"/>
  </div>
  {[
    { id: "hk_023", t: "凌晨 3 点的__", g: "S" },
    { id: "hk_041", t: "全__唯一的__", g: "S" },
  ].map(h => (
    <Row key={h.id} style={{ fontSize: 8.5 }}>
      <Mini sz={8.5}>{h.id}</Mini>
      <span className="m-grow">{h.t}</span>
      <Chip kind="ok">{h.g}</Chip>
    </Row>
  ))}
</>);

const MemStyle = () => (<>
  <Mini>风格库 · 3 账号 voice</Mini>
  {[
    { n: "意铁默认", s: "克制 · 专业" },
    { n: "实用账号", s: "口语 · 攻略" },
    { n: "文艺账号", s: "诗意 · 慢镜" },
  ].map(a => (
    <Row key={a.n} style={{ fontSize: 9 }}><span className="m-grow">{a.n}</span><Mini>{a.s}</Mini></Row>
  ))}
</>);

const MemTopic = () => (<>
  <Mini>选题模板 · 8 类</Mini>
  {[
    "T-3w 节庆锚点",
    "反差对比 (X vs Y)",
    "数据攻略型",
    "本地化迁移",
  ].map(t => (
    <Row key={t} style={{ fontSize: 9 }}><Chip kind="mem">tpl</Chip><span className="m-grow">{t}</span></Row>
  ))}
</>);

const MemMax = () => (<>
  <Mini>max 素材库 · 5 维标签</Mini>
  <div className="m-grid-3" style={{ fontSize: 8.5 }}>
    <Stat lab="总" val="1247"/>
    <Stat lab="时段" val="6"/>
    <Stat lab="情绪" val="9"/>
  </div>
  <Mini>场景 / 时段 / 情绪 / 镜位 / 用法</Mini>
</>);

const MemPerf = () => (<>
  <Mini>表现指纹 · 钩子×平台×主题</Mini>
  <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 2 }}>
    {Array.from({length: 20}).map((_, i) => (
      <div key={i} style={{
        aspectRatio: 1,
        background: `rgba(139, 92, 246, ${0.1 + (i % 5) * 0.18})`,
        borderRadius: 1.5,
      }}/>
    ))}
  </div>
  <Mini>暗 = 低 hit_rate · 亮 = 高</Mini>
</>);

window.OV_PAGES_END = true;
window.OV_PAGES = {
  SysHome, SysTeammates, SysSkills, SysInbox,
  D1Home, D1Rewrite, D1Trends, D1Attrib, D1Hooks,
  D2Home, D2Topic, D2Cal, D2Migrate,
  D3Editor, D3Hooks, D3Accounts, D3Audit,
  D4Home, D4Gap, D4Supply, D4Upload,
  D5Editor, D5Cover,
  D6Home, D6Metrics,
  MemHooks, MemStyle, MemTopic, MemMax, MemPerf,
};
})();
