// m1/i12-rewrite.jsx · I1.2 仿写候选

const { useState: useStateI12 } = React;

function I12Rewrite() {
  const [step, setStep] = useStateI12("normal"); // empty / loading / normal
  const [dark, setDark] = useStateI12(false);
  const [selected, setSelected] = useStateI12(0);

  return (
    <div className={"tf" + (dark ? " tf-dark" : "")} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active="D1"/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-primary)" }}>
          <div className="tf-domain-head">
            <div className="tf-vstack">
              <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 2 }}>D1 · I1.2 · 仿写候选</div>
              <div className="tf-domain-title">粘个链接,5 秒看 q-score</div>
            </div>
            <div style={{ flex: 1 }}/>
            <div className="tf-chip-row" style={{ border: "0.5px dashed var(--border-secondary)", padding: 3, borderRadius: 8, background: "var(--bg-secondary)" }}>
              {["normal","loading","empty"].map(s => (
                <span key={s} onClick={() => setStep(s)} className={"tf-chip" + (step === s ? " tf-on" : "")} style={{ fontSize: 10 }}>{s}</span>
              ))}
            </div>
            <button className="tf-icon-btn" onClick={() => setDark(!dark)}>
              <Icon name={dark ? "sun" : "moon"} size={14}/>
            </button>
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Input bar */}
            <div className="tf-card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
              <Icon name="link" size={14} style={{ color: "var(--text-tertiary)" }}/>
              <div style={{ flex: 1, fontFamily: "var(--font-mono)", fontSize: 13, color: step === "empty" ? "var(--text-tertiary)" : "var(--text-primary)" }}>
                {step === "empty" ? "试试 https://v.douyin.com/..." : "https://v.douyin.com/iJk2pQr/  · 抖音 @eurail_diary"}
              </div>
              {step === "loading" && <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--info-fg)" }}><span className="tf-pulse-dot"/>抓取中 · ETA 4s</span>}
              {step !== "empty" && step !== "loading" && <Badge kind="success">已抓取 3.2s</Badge>}
            </div>

            {step === "empty" && <EmptyHint/>}
            {step === "loading" && <SourceLoading/>}

            {step === "normal" && (
              <>
                <SectionLabel2>原视频</SectionLabel2>
                <SourceVideoCard/>

                <SectionLabel2>3 条仿写候选 · 选 1 条进 D3</SectionLabel2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
                  {CANDIDATES.map((c, i) => (
                    <CandCard key={i} c={c} selected={selected === i} onSelect={() => setSelected(i)}/>
                  ))}
                </div>

                <div style={{ display: "flex", gap: 10, paddingTop: 8 }}>
                  <Btn kind="primary" size="lg" iconRight={<Icon name="arrow-ur" size={13}/>}>送选中候选 #{selected + 1} 进 D3 写脚本</Btn>
                  <Btn size="lg" icon={<Icon name="copy" size={13}/>}>复制脚本</Btn>
                  <Btn size="lg" kind="ghost">生成更多候选</Btn>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionLabel2({ children }) {
  return <div style={{ fontSize: 11, color: "var(--text-tertiary)", letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 500 }}>{children}</div>;
}

function EmptyHint() {
  return (
    <div className="tf-card-flat" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>没有链接?试这 3 条最近的:</div>
      {[
        "抖音 · @eurail_diary 凌晨 3 点的阿尔卑斯卧铺 · q 8.7",
        "小红书 · @milan_local 米兰中央站 24 小时 · q 8.4",
        "TK · @five_euro 5 欧穿越欧洲屋脊 · q 8.2",
      ].map((s, i) => (
        <div key={i} style={{ fontSize: 12, color: "var(--info-fg)", padding: "6px 10px", background: "var(--info-bg)", borderRadius: 6, fontFamily: "var(--font-mono)", display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="link" size={11}/>{s}
        </div>
      ))}
    </div>
  );
}

function SourceLoading() {
  return (
    <div className="tf-card" style={{ padding: 16, display: "flex", gap: 16 }}>
      <div className="tf-skel" style={{ width: 192, height: 108 }}/>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="tf-skel" style={{ height: 16, width: "60%" }}/>
        <div className="tf-skel" style={{ height: 12, width: "30%" }}/>
        <div className="tf-skel" style={{ height: 32, width: "100%", marginTop: 8 }}/>
      </div>
    </div>
  );
}

function SourceVideoCard() {
  return (
    <div className="tf-card" style={{ padding: 16, display: "flex", gap: 16 }}>
      <div style={{ width: 192, height: 108, borderRadius: 6, background: "linear-gradient(135deg,#1a3050 0%,#3d5a8a 60%,#9ab8d8 100%)", flexShrink: 0, position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "white", opacity: 0.85 }}>
          <Icon name="play" size={28}/>
        </div>
        <div style={{ position: "absolute", bottom: 6, right: 6, fontSize: 10, color: "white", fontFamily: "var(--font-mono)" }}>00:42</div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>凌晨 3 点的阿尔卑斯卧铺 · 5 欧</div>
        <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>@eurail_diary · 抖音 · 3 天前发布</div>
        <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
          <Badge kind="d1">意铁</Badge>
          <Badge kind="info">夜卧</Badge>
          <Badge kind="info">阿尔卑斯</Badge>
        </div>
        <div style={{ marginTop: "auto", paddingTop: 8, display: "flex", gap: 12, alignItems: "center" }}>
          <div className="tf-card-featured" style={{ padding: "8px 12px", display: "flex", alignItems: "center", gap: 14 }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 500, color: "var(--info-fg)", fontFamily: "var(--font-mono)", lineHeight: 1 }}>8.7</div>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", marginTop: 2 }}>q-score</div>
            </div>
            <div style={{ width: 1, height: 32, background: "var(--border-tertiary)" }}/>
            <div style={{ display: "grid", gridTemplateColumns: "auto auto", gap: "2px 14px", fontSize: 11 }}>
              <span style={{ color: "var(--text-tertiary)" }}>完播</span><span style={{ fontFamily: "var(--font-mono)" }}>78% <span style={{ color: "var(--success-fg)" }}>· 高</span></span>
              <span style={{ color: "var(--text-tertiary)" }}>互动</span><span style={{ fontFamily: "var(--font-mono)" }}>1.2%</span>
              <span style={{ color: "var(--text-tertiary)" }}>增速</span><span style={{ fontFamily: "var(--font-mono)" }}>↑3.1×</span>
              <span style={{ color: "var(--text-tertiary)" }}>冷启</span><span style={{ fontFamily: "var(--font-mono)" }}>0.84</span>
            </div>
          </div>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", flex: 1 }}>
            意铁亲子 75% 算高 · 基线 62%
          </div>
        </div>
      </div>
    </div>
  );
}

const CANDIDATES = [
  { q: 8.2, hookKind: "数据型",   hook: "5 欧睡在欧洲屋脊上,凌晨 3 点的窗外是这样",
    body: "0-3s · 镜头从车厢窗外拉进 · 黑暗中只看到山脊轮廓\n3-15s · 字幕「全程 9 小时 · 票价 5 欧」+ 阿尔卑斯轮廓\n15-30s · 卧铺细节 · 早餐券 · 共享浴室\n30-40s · CTA「评论区告诉我你想坐哪段」\n40-45s · 结",
    why: "保留原数据反差 · 钩子前移到 0s",
  },
  { q: 7.9, hookKind: "悬念型",   hook: "凌晨 3 点的窗外是这样的 — 你猜这是哪条线",
    body: "0-3s · 仅黑屏 + 火车声\n3-15s · 字幕「猜对了我请你睡一晚」\n15-30s · 渐显窗外阿尔卑斯雪山\n30-40s · 路线揭晓 + 价格揭晓\n40-45s · CTA",
    why: "保留情绪锚点 · 强化悬念",
  },
  { q: 7.5, hookKind: "反差型",   hook: "你以为这是头等舱,其实只要 5 欧",
    body: "0-3s · 头等舱级别的窗外景色 · 慢推\n3-15s · 揭示是普通卧铺 · 票价 5 欧\n15-30s · 性价比展开\n30-40s · 「我已经买好了 · 你呢」\n40-45s · 结",
    why: "套用钩子 hk_023 · 历史 ROI 1.2×",
  },
];

function CandCard({ c, selected, onSelect }) {
  return (
    <div className={selected ? "tf-card-featured" : "tf-card"} style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10, cursor: "default" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <Badge kind="info">q {c.q}</Badge>
        <Badge kind="neutral">{c.hookKind}</Badge>
        {selected && <Badge kind="success" style={{ marginLeft: "auto" }}><Icon name="check" size={10}/> 已选</Badge>}
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.4 }}>「{c.hook}」</div>
      <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{c.why}</div>
      <div style={{ background: "var(--bg-secondary)", borderRadius: 6, padding: "8px 10px", fontSize: 11, lineHeight: 1.55, color: "var(--text-secondary)", fontFamily: "var(--font-mono)", whiteSpace: "pre-line", maxHeight: 132, overflow: "hidden" }}>
        {c.body}
      </div>
      <div style={{ display: "flex", gap: 4, marginTop: "auto" }}>
        <Btn size="sm" kind={selected ? "primary" : "default"} onClick={onSelect} style={{ flex: 1 }}>{selected ? "已选" : "选这条"}</Btn>
        <Btn size="sm" kind="ghost"><Icon name="copy" size={11}/></Btn>
      </div>
    </div>
  );
}

window.I12Rewrite = I12Rewrite;
