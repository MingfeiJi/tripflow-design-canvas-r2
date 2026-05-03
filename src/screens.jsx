// src/screens.jsx · Main views for home + D1..D6
const { useState: scS } = React;

// ─────────────── HOME / 主控台 (KP1) ───────────────
function HomeScreen() {
  const { setRoute } = useApp();
  return (
    <div className="tf-vstack" style={{ gap: 16 }}>
      <KpCeremony
        id="KP1"
        title="今日 P0 决定 · 璐璐在早会前的 2 分钟"
        sub="昨夜 142 条爆款已抓取 / 1 条跨业务线机会浮出 → 你的早会要不要把它列进?"
        status="08:55 · waiting"
        action="去看 P0"
        onAction={() => setRoute("d2-topic")}
      />
      <AIContextRail/>

      {/* P0 Push */}
      <div className="tf-push-p0">
        <span className="tf-push-tag">P0 · 跨业务线机会</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: "var(--warning-fg)", marginBottom: 4 }}>
            「凌晨 3 点的阿尔卑斯卧铺」· 本周可立项的 1 条
          </div>
          <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.55, marginBottom: 8 }}>
            英铁同模板上周 +312% · 意铁库存里有 14 条夜卧素材已就绪 · 营销日历命中 5/1 黄金周 T-3w · Fresh 8.7 · 钩子库 hk_023 历史 ROI 1.4×。
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <Btn kind="warning" size="sm" onClick={() => setRoute("d2-topic")}>立即进入选题 →</Btn>
            <Btn size="sm" kind="ghost">查看依据</Btn>
            <Btn size="sm" kind="ghost">推迟到明天</Btn>
          </div>
        </div>
      </div>

      {/* 3 项 stat row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        <StatCard d="d1" num="142" lab="昨夜抓爆款" sub="↑ 23 vs 7d 均" onClick={() => setRoute("d1")}/>
        <StatCard d="d2" num="6"   lab="可做选题" sub="1 P0 · 5 普通" onClick={() => setRoute("d2")}/>
        <StatCard d="d6" num="3"   lab="待发布" sub="错峰 19:00 / 19:10 / 19:20" onClick={() => setRoute("d6")}/>
      </div>

      {/* Job Pipeline */}
      <Section title="进行中的作业流" right={<Btn size="sm" kind="ghost" icon={<Icon name="filter" size={11}/>}>筛选</Btn>}>
        <JobRow ds={["d3"]} now="d3" name="sc_45s_pov_v3 · 意铁夜卧" stage="脚本 · 第 3 段生成中" eta="ETA 18s"/>
        <JobRow ds={["d4"]} now="d4" name="material_pack_a8c · 14 clips" stage="素材召回 · 段 ④ 缺口决策待你" warn/>
        <JobRow ds={["d5"]} now="d5" name="max_proj_a8c12f" stage="剪辑 · 字幕生成完成 · 3 建议待审"/>
        <JobRow ds={["d6"]} now="d6" name="job_3a7c · 凌晨 3 点的阿尔卑斯卧铺" stage="审核通过 · 等待 19:00 错峰发布"/>
      </Section>

      {/* Yesterday metrics */}
      <Section title="昨日数据回流 · +24h" right={<span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>09:08 自动同步完成</span>}>
        <div style={{ padding: 12, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          <MetricBlock platform="抖音" base="2.1× 基线" now="3.0×" delta="+43%" trend={[1.8, 2.1, 2.4, 2.8, 3.0, 3.1, 3.0]} good/>
          <MetricBlock platform="小红书" base="1.0× 基线" now="0.9×" delta="-9%" trend={[1.0, 1.1, 0.9, 0.95, 0.9, 0.88, 0.9]}/>
          <MetricBlock platform="TikTok" base="1.4× 基线" now="3.1×" delta="+121%" trend={[1.4, 1.6, 2.0, 2.4, 2.8, 3.0, 3.1]} good star/>
        </div>
        <div style={{ padding: "10px 12px", borderTop: "0.5px solid var(--border-tertiary)", display: "flex", alignItems: "center", gap: 10 }}>
          <Badge kind="success">钩子库自动升级</Badge>
          <span style={{ fontSize: 12, color: "var(--text-secondary)", flex: 1 }}>hk_023「凌晨 3 点」从 A 级升 S · 起草了 3 条延伸方案</span>
          <Btn size="sm" kind="primary" onClick={() => setRoute("d6-metrics")}>查看延伸 →</Btn>
        </div>
      </Section>
    </div>
  );
}

function StatCard({ d, num, lab, sub, onClick }) {
  return (
    <div className="tf-card" style={{ padding: 14, cursor: "pointer" }} onClick={onClick}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
        <DomDot d={d}/>
        <span style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{lab}</span>
        <div style={{ flex: 1 }}/>
        <Icon name="arrow-r" size={12} color="var(--text-tertiary)"/>
      </div>
      <div className="tf-stat-num" style={{ fontSize: 32, lineHeight: 1.1, marginBottom: 4 }}>{num}</div>
      <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{sub}</div>
    </div>
  );
}

function JobRow({ ds, now, name, stage, warn, eta }) {
  const { setRoute } = useApp();
  return (
    <div className="tf-row" onClick={() => setRoute(now)} style={{ cursor: "pointer" }}>
      <div className="tf-pipe">
        {["d1","d2","d3","d4","d5","d6"].map((d, i) => (
          <React.Fragment key={d}>
            <span style={{
              width: 22, height: 22, borderRadius: 4,
              background: now === d ? `var(--${d}-bg)` : "var(--bg-secondary)",
              color: now === d ? `var(--${d}-fg)` : "var(--text-tertiary)",
              border: now === d ? `1px solid var(--${d}-line)` : "0.5px solid var(--border-tertiary)",
              fontSize: 9, fontFamily: "var(--font-mono)",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              opacity: ds.includes(d) || ["d1","d2","d3","d4","d5","d6"].indexOf(d) <= ["d1","d2","d3","d4","d5","d6"].indexOf(now) ? 1 : 0.35,
            }}>{d.toUpperCase().replace("D","")}</span>
            {i < 5 && <span style={{ color: "var(--text-tertiary)", padding: "0 2px", fontSize: 9 }}>→</span>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ flex: 1, marginLeft: 12 }}>
        <div style={{ fontSize: 13, color: "var(--text-primary)", marginBottom: 2 }}>{name}</div>
        <div style={{ fontSize: 11, color: warn ? "var(--warning-fg)" : "var(--text-tertiary)" }}>
          {warn && <Icon name="alert" size={11} style={{ verticalAlign: -1, marginRight: 4 }}/>}
          {stage}
        </div>
      </div>
      {eta && <span style={{ fontSize: 11, color: "var(--info-fg)", fontFamily: "var(--font-mono)" }}>{eta}</span>}
      {warn && <Btn size="sm" kind="warning">去决策</Btn>}
      <Icon name="arrow-r" size={12} color="var(--text-tertiary)"/>
    </div>
  );
}

function MetricBlock({ platform, base, now, delta, trend, good, star }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{platform}</span>
        {star && <span style={{ fontSize: 10, color: "var(--success-fg)" }}>★ 大爆款</span>}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
        <span className="tf-stat-num" style={{ fontSize: 22 }}>{now}</span>
        <span className="tf-stat-num" style={{ fontSize: 11, color: good ? "var(--success-fg)" : "var(--danger-fg)" }}>{delta}</span>
      </div>
      <div style={{ fontSize: 10, color: "var(--text-tertiary)", marginBottom: 4 }}>{base}</div>
      <Spark data={trend} color={good ? "var(--success-line)" : "var(--text-tertiary)"} w={120} h={22}/>
    </div>
  );
}

function Section({ title, right, children }) {
  return (
    <div className="tf-card">
      <div style={{ padding: "10px 14px", borderBottom: "0.5px solid var(--border-tertiary)", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>{title}</span>
        <div style={{ flex: 1 }}/>
        {right}
      </div>
      {children}
    </div>
  );
}

// ─────────────── D1 主页 ───────────────
function D1Home() {
  const { setRoute } = useApp();
  const items = [
    { id: "v_001", q: 9.2, src: "抖音", title: "凌晨 3 点的阿尔卑斯卧铺", biz: "英铁", views: "182w", cm: "↑3.1×" },
    { id: "v_002", q: 8.7, src: "小红书", title: "罗马站台早餐 vlog · 14 元", biz: "意铁", views: "47w", cm: "↑1.8×" },
    { id: "v_003", q: 8.4, src: "TikTok", title: "Eurostar dining car POV", biz: "英铁", views: "92w", cm: "↑2.4×" },
    { id: "v_004", q: 7.9, src: "抖音", title: "美铁 Coast Starlight 日落", biz: "美铁", views: "31w", cm: "↑1.5×" },
    { id: "v_005", q: 7.6, src: "抖音", title: "意铁夜卧 · 包厢开箱 60s", biz: "意铁", views: "28w", cm: "↑1.4×" },
    { id: "v_006", q: 7.4, src: "小红书", title: "瑞士全景观景列车", biz: "英铁", views: "42w", cm: "↑1.3×" },
    { id: "v_007", q: 7.1, src: "TikTok", title: "Trenitalia bar car routine", biz: "意铁", views: "18w", cm: "↑1.2×" },
  ];
  return (
    <div>
      <DomainHead d="d1" title="D1 · 爆款抓取" sub="昨夜 02:14 抓 142 条 · q-score top 9 / 138 candidates →"
        chips={[
          { label: "全部 142", on: true }, { label: "意铁 48" }, { label: "英铁 56" }, { label: "美铁 38" },
          { label: "抖音" }, { label: "小红书" }, { label: "TikTok" },
        ]}
        actions={<>
          <Btn size="sm" icon={<Icon name="link" size={11}/>} onClick={() => setRoute("d1-rewrite")}>粘链接 → 仿写</Btn>
          <Btn size="sm" kind="ghost" icon={<Icon name="trend" size={11}/>} onClick={() => setRoute("d1-trends")}>趋势聚类</Btn>
          <Btn size="sm" kind="ghost" icon={<Icon name="spark" size={11}/>} onClick={() => setRoute("d1-hooks")}>钩子库</Btn>
        </>}
      />
      <AIContextRail/>

      <Section title="P0 · 高分 + 跨业务线" right={<span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>3 条 / 138</span>}>
        {items.slice(0, 3).map((v, i) => <ViralRow key={v.id} v={v} p0/>)}
      </Section>

      <div style={{ height: 12 }}/>
      <Section title="今日 top 9" right={<span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>q ≥ 6.7 · 按时间冷启排序</span>}>
        {items.slice(3).map((v) => <ViralRow key={v.id} v={v}/>)}
      </Section>

      <HandoffCard
        from={{ label: "D1 爆款抓取", cls: "d1" }}
        to={{ label: "D2 选题立项", cls: "d2" }}
        summary="v_001 已加入选题候选池 · 将以 P0 进入 D2"
        action="去 D2 立项"
        why="跨业务线机会:英铁同模板上周 +312% · 5/1 黄金周 T-3w 命中 · 历史 ROI 1.4×"
        onAction={() => setRoute("d2-topic")}
      />
    </div>
  );
}

function ViralRow({ v, p0 }) {
  const { setRoute } = useApp();
  return (
    <div className="tf-row" style={{ cursor: "pointer" }} onClick={() => setRoute("d1-attrib")}>
      <div style={{ width: 56, height: 76, borderRadius: 6, background: "var(--bg-tertiary)", flexShrink: 0, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, var(--d${(v.id.charCodeAt(4)%6)+1}-line), var(--bg-tertiary))`, opacity: 0.4 }}/>
        <Icon name="play-c" size={20} color="white" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", filter: "drop-shadow(0 1px 4px rgba(0,0,0,0.3))" }}/>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
          {p0 && <Badge kind="warning">P0</Badge>}
          <Badge kind={v.biz === "意铁" ? "d2" : v.biz === "英铁" ? "d5" : "d4"}>{v.biz}</Badge>
          <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>· {v.src}</span>
          <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>· {v.views}</span>
          <span style={{ fontSize: 11, color: "var(--success-fg)", fontFamily: "var(--font-mono)" }}>{v.cm}</span>
        </div>
        <div style={{ fontSize: 13, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.title}</div>
        <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 2, fontFamily: "var(--font-mono)" }}>{v.id} · q-score {v.q}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
        <Btn size="sm" kind="primary" icon={<Icon name="copy" size={11}/>}>仿写</Btn>
        <Btn size="sm" kind="ghost">归因</Btn>
      </div>
    </div>
  );
}

function DomainHead({ d, title, sub, chips, actions }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
        <span style={{ width: 10, height: 10, borderRadius: 3, background: `var(--${d}-line)` }}/>
        <span style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" }}>{title}</span>
        <span style={{ fontSize: 12, color: "var(--text-tertiary)" }}>· {sub}</span>
        <div style={{ flex: 1 }}/>
        <div style={{ display: "flex", gap: 6 }}>{actions}</div>
      </div>
      {chips && (
        <div className="tf-chip-row" style={{ flexWrap: "wrap" }}>
          {chips.map((c, i) => <Chip key={i} on={c.on}>{c.label}</Chip>)}
        </div>
      )}
    </div>
  );
}

// ─────────────── D1 子页 · 仿写候选 / 归因 / 趋势 / 钩子库 ───────────────
function D1Rewrite() {
  return (
    <div>
      <DomainHead d="d1" title="I1.2 · 粘链接 → 3 条仿写候选" sub="原视频 @eurail_diary · 抓取 3.2s 前 · q 9.2"
        actions={<Btn size="sm" kind="ghost">查看原视频</Btn>}/>
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 14 }}>
        <div className="tf-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>原视频 · q-score 拆解</div>
          <div style={{ aspectRatio: "9/16", background: "var(--bg-tertiary)", borderRadius: 6, marginBottom: 10, position: "relative" }}>
            <Icon name="play-c" size={28} color="white" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}/>
          </div>
          {[
            { k: "钩子前 3 秒", v: 9.2, w: "凌晨 3 点 · 反差锚" },
            { k: "结构节奏",   v: 8.5, w: "5 段 · 跳切均匀" },
            { k: "信息密度",   v: 7.8, w: "价格 + 路线 + 体感" },
            { k: "情感强度",   v: 8.0, w: "孤独感 + 黎明" },
          ].map(r => (
            <div key={r.k} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", fontSize: 11, marginBottom: 2 }}>
                <span style={{ color: "var(--text-secondary)", flex: 1 }}>{r.k}</span>
                <span className="tf-stat-num" style={{ color: "var(--text-primary)" }}>{r.v}</span>
              </div>
              <div style={{ height: 4, background: "var(--bg-tertiary)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ width: `${r.v*10}%`, height: "100%", background: "var(--d1-line)" }}/>
              </div>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", marginTop: 2 }}>{r.w}</div>
            </div>
          ))}
        </div>

        <div className="tf-vstack" style={{ gap: 10 }}>
          {[
            { kind: "数据型", roi: "1.4×", h: "全意大利唯一的夜卧 · 票价只要 79 欧", note: "钩子用具体数字 · 与原版钩子结构一致" },
            { kind: "悬念型", roi: "1.2×", h: "凌晨 3 点的火车上 · 我看见了从未见过的东西", note: "悬念前置 · 适合 @意铁日记 历史风格" },
            { kind: "反差型", roi: "1.1×", h: "比飞机便宜 5 倍 · 但醒来已经在阿尔卑斯", note: "对比锚点 · 转化向" },
          ].map((c, i) => (
            <div key={i} className={i === 0 ? "tf-card-featured" : "tf-card"} style={{ padding: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <Badge kind={i === 0 ? "info" : "neutral"}>候选 {i+1}</Badge>
                <Badge kind="d1">{c.kind}</Badge>
                <span style={{ fontSize: 11, color: "var(--success-fg)", fontFamily: "var(--font-mono)" }}>预估 ROI {c.roi}</span>
                {i === 0 && <Badge kind="success">推荐</Badge>}
                <div style={{ flex: 1 }}/>
                <Btn size="sm" kind={i === 0 ? "primary" : "default"} icon={<Icon name="arrow-r" size={11}/>}>采用 → 写脚本</Btn>
              </div>
              <div style={{ fontSize: 14, color: "var(--text-primary)", lineHeight: 1.55, marginBottom: 6 }}>"{c.h}"</div>
              <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{c.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function D1Attrib() {
  return (
    <div>
      <DomainHead d="d1" title="I1.6 · 单条归因" sub="v_001 · 凌晨 3 点的阿尔卑斯卧铺 · q 9.2"
        actions={<>
          <Btn size="sm" kind="primary" icon={<Icon name="copy" size={11}/>}>→ 写仿写</Btn>
          <Btn size="sm" kind="ghost">加入选题候选</Btn>
        </>}/>
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr 280px", gap: 14 }}>
        <div className="tf-card" style={{ padding: 0 }}>
          <div style={{ aspectRatio: "9/16", background: "var(--bg-tertiary)", position: "relative" }}>
            <Icon name="play-c" size={36} color="white" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}/>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 12, color: "white", fontSize: 11, background: "linear-gradient(transparent, rgba(0,0,0,0.6))" }}>
              @eurail_diary · 182w 播放 · ↑3.1× 基线
            </div>
          </div>
        </div>

        <div className="tf-card" style={{ padding: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 10 }}>时间轴归因 · 4 维拆解</div>
          {[0, 3, 15, 30, 45].map((t, i, a) => (
            <div key={t} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: i < a.length - 1 ? "0.5px solid var(--border-tertiary)" : "none" }}>
              <span className="tf-stat-num" style={{ fontSize: 11, color: "var(--text-tertiary)", width: 36 }}>{String(t).padStart(2,"0")}s</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, marginBottom: 2 }}>{["钩子段 · 凌晨 3 点反差锚", "情境段 · 列车窗外山脉", "信息段 · 价格 79 欧 · 路线", "情感段 · 孤独感 · 黎明", "CTA 段 · 跨业务线邀请"][i]}</div>
                <div style={{ fontSize: 10, color: "var(--text-tertiary)" }}>{["匹配钩子库 hk_023 (9.2)", "实拍 · 稳定器", "字幕字号合理 · 重读", "BGM 渐弱 · 留白", "悬挂英铁/意铁双链接"][i]}</div>
              </div>
              <Badge kind={["d1","d2","d3","d6","d4"][i]}>{["钩子","情境","信息","情感","CTA"][i]}</Badge>
            </div>
          ))}
        </div>

        <div className="tf-vstack" style={{ gap: 12 }}>
          <div className="tf-card" style={{ padding: 12 }}>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>钩子库匹配</div>
            <div className="tf-stat-num" style={{ fontSize: 24, marginBottom: 4 }}>9.2 / 10</div>
            <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>hk_023「凌晨 X 点的 Y」· 历史 ROI 1.4× · S 级</div>
          </div>
          <div className="tf-card" style={{ padding: 12 }}>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>跨业务线机会</div>
            <div style={{ fontSize: 12, color: "var(--text-primary)", marginBottom: 4 }}>意铁版 → 同模板可做</div>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>5/1 黄金周 T-3w · 库存 14 条夜卧素材</div>
          </div>
          <div className="tf-card-flat" style={{ padding: 12 }}>
            <div style={{ fontSize: 11, color: "var(--info-fg)", marginBottom: 4 }}>Agent 行动</div>
            <div style={{ fontSize: 12 }}>已加入 D2 候选池 · 标 P0</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function D1Trends() {
  const clusters = [
    { name: "夜卧 / 卧铺", n: 28, up: "+62%", ds: "意铁24, 英铁4" },
    { name: "站台早餐", n: 21, up: "+48%", ds: "意铁12, 英铁9" },
    { name: "餐车 vlog", n: 19, up: "+12%", ds: "美铁7, 英铁12" },
    { name: "观景列车", n: 17, up: "+8%", ds: "英铁11, 美铁6" },
    { name: "包厢开箱", n: 14, up: "+22%", ds: "意铁8, 英铁6" },
    { name: "跨境路线", n: 11, up: "-3%", ds: "英铁11" },
  ];
  return (
    <div>
      <DomainHead d="d1" title="I1.3 · 趋势聚类" sub="近 7 天 142 条 · 12 簇 · 按速率排序"/>
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {clusters.map((c, i) => (
          <div key={c.name} className="tf-card" style={{ padding: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</span>
              <div style={{ flex: 1 }}/>
              <span className="tf-stat-num" style={{ fontSize: 12, color: c.up.startsWith("+") ? "var(--success-fg)" : "var(--text-tertiary)" }}>{c.up}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="tf-stat-num" style={{ fontSize: 22 }}>{c.n}</span>
              <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>条 · {c.ds}</span>
              <div style={{ flex: 1 }}/>
              <Spark data={[3,4,5,7,9,11,c.n/2]} color="var(--d1-line)" w={80}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function D1Hooks() {
  const hooks = [
    { id: "hk_023", t: "凌晨 X 点的 Y", level: "S", roi: "1.4×", uses: 8, kind: "数据/反差" },
    { id: "hk_017", t: "比 Z 便宜 N 倍", level: "A", roi: "1.2×", uses: 14, kind: "对比" },
    { id: "hk_041", t: "我看见了从未见过的", level: "A", roi: "1.1×", uses: 6, kind: "悬念" },
    { id: "hk_009", t: "千万别犯这个错", level: "A", roi: "1.1×", uses: 11, kind: "警告" },
    { id: "hk_055", t: "[数字] 件事告诉你", level: "B", roi: "0.95×", uses: 22, kind: "清单" },
  ];
  return (
    <div>
      <DomainHead d="d1" title="I1.5 · 钩子库" sub="248 条 · 完播率前 10% 自动入库"/>
      <AIContextRail/>
      <div className="tf-card">
        {hooks.map(h => (
          <div key={h.id} className="tf-row">
            <Badge kind={h.level === "S" ? "success" : h.level === "A" ? "info" : "neutral"}>{h.level}</Badge>
            <span className="tf-stat-num" style={{ fontSize: 11, color: "var(--text-tertiary)", width: 60 }}>{h.id}</span>
            <span style={{ flex: 1, fontSize: 13 }}>"{h.t}"</span>
            <Badge kind="d1">{h.kind}</Badge>
            <span className="tf-stat-num" style={{ fontSize: 11, color: "var(--success-fg)" }}>ROI {h.roi}</span>
            <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>用 {h.uses} 次</span>
            <Btn size="sm" kind="ghost">套用</Btn>
          </div>
        ))}
      </div>
    </div>
  );
}

window.HomeScreen = HomeScreen;
window.D1Home = D1Home;
window.D1Rewrite = D1Rewrite;
window.D1Attrib = D1Attrib;
window.D1Trends = D1Trends;
window.D1Hooks = D1Hooks;
window.DomainHead = DomainHead;
window.Section = Section;
