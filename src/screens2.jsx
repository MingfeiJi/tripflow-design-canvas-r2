// src/screens2.jsx · D2-D6 main views
const { useState: sc2S } = React;

// ─────────────── D2 · 选题洞察 ───────────────
function D2Home() {
  const { setRoute } = useApp();
  const topics = [
    { id: "t_002", p0: true, fresh: 8.7, title: "凌晨 3 点的阿尔卑斯卧铺", sources: ["爆款x4","上升词","历史空白","5/1黄金周"], biz: "意铁", win: "T-3w" },
    { id: "t_017", fresh: 7.4, title: "罗马站台早餐 14 元路线", sources: ["爆款x2","上升词","T-1w"], biz: "意铁", win: "T-1w" },
    { id: "t_024", fresh: 7.1, title: "意铁 vs 高铁 时长对比", sources: ["历史空白","上升词"], biz: "意铁", win: "本周" },
    { id: "t_031", fresh: 6.8, title: "包厢 6 人 vs 4 人开箱", sources: ["爆款x3"], biz: "意铁", win: "本周" },
    { id: "t_038", fresh: 6.5, title: "夜卧的 3 个隐藏功能", sources: ["上升词","历史空白"], biz: "意铁", win: "本周" },
    { id: "t_044", fresh: 6.2, title: "米兰 → 威尼斯 一日往返", sources: ["爆款x1"], biz: "意铁", win: "下周" },
  ];
  return (
    <div>
      <DomainHead d="d2" title="D2 · 选题洞察" sub="6 张可做 · 1 P0 · 5 普通 · 已与 90d 历史去重"
        chips={[{ label: "全部 6", on: true }, { label: "P0 1" }, { label: "T-3w" }, { label: "T-1w" }, { label: "本周" }]}
        actions={<>
          <Btn size="sm" icon={<Icon name="calendar" size={11}/>} onClick={() => setRoute("d2-cal")}>营销日历</Btn>
          <Btn size="sm" kind="ghost" icon={<Icon name="globe" size={11}/>} onClick={() => setRoute("d2-migrate")}>跨业务线迁移</Btn>
        </>}
      />
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {topics.map(t => (
          <div key={t.id} className={t.p0 ? "tf-card-featured" : "tf-card"} style={{ padding: 14, cursor: "pointer" }} onClick={() => setRoute("d2-topic")}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
              {t.p0 && <Badge kind="warning">P0</Badge>}
              <Badge kind="d2">{t.biz}</Badge>
              <Badge kind="neutral">{t.win}</Badge>
              <div style={{ flex: 1 }}/>
              <span className="tf-stat-num" style={{ fontSize: 11, color: "var(--text-tertiary)" }}>fresh {t.fresh}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, lineHeight: 1.4 }}>{t.title}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
              {t.sources.map((s, i) => <span key={i} style={{ fontSize: 10, padding: "2px 6px", background: "var(--bg-secondary)", borderRadius: 4, color: "var(--text-secondary)" }}>{s}</span>)}
            </div>
            <Btn size="sm" kind={t.p0 ? "primary" : "default"} style={{ width: "100%", justifyContent: "center" }}>→ 写脚本</Btn>
          </div>
        ))}
      </div>
    </div>
  );
}

function D2Topic() {
  const { setRoute } = useApp();
  return (
    <div>
      <KpCeremony
        id="KP2"
        title="t_002 立项 · 这是今天唯一的 P0 选题"
        sub="4 维信号都已对齐 · 立项后会自动建脚本作业并进入 D3"
        status="P0 · 09:08"
        action="立项 → 写脚本"
        onAction={() => setRoute("d3")}
      />
      <DomainHead d="d2" title="t_002 · 凌晨 3 点的阿尔卑斯卧铺" sub="P0 · 4 维归因 · Fresh 8.7"
        actions={<>
          <Btn size="sm" kind="primary" icon={<Icon name="arrow-r" size={11}/>} onClick={() => setRoute("d3")}>→ 写脚本</Btn>
          <Btn size="sm" kind="ghost">收藏</Btn>
          <Btn size="sm" kind="ghost">推迟</Btn>
        </>}/>
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { d: "d1", t: "信号 1 · 爆款抓取", main: "英铁同模板 4 条爆款", sub: "@eurail_diary 182w · @uk_rails 92w · 平均 ↑2.4× 基线", link: () => setRoute("d1-attrib") },
          { d: "d2", t: "信号 2 · 上升关键词", main: "「夜卧」「凌晨」+62%", sub: "近 7 天搜索量 · 抖音/小红书联合统计", link: () => {} },
          { d: "d4", t: "信号 3 · 历史空白", main: "意铁 90d 内 0 条同主题", sub: "已对照 max 库 1247 条 · 0 重叠", link: () => {} },
          { d: "d6", t: "信号 4 · 营销日历", main: "5/1 黄金周 · T-3w 窗口", sub: "意铁邮件营销同步 · 投放窗口 4/26-5/3", link: () => setRoute("d2-cal") },
        ].map(s => (
          <div key={s.t} className="tf-card" style={{ padding: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <DomDot d={s.d}/>
              <span style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{s.t}</span>
              <div style={{ flex: 1 }}/>
              <Btn size="sm" kind="ghost" onClick={s.link}>原始信号 →</Btn>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{s.main}</div>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ height: 14 }}/>
      <Section title="钩子建议 · 5 候选 · 按风格" right={<Btn size="sm" kind="ghost">重新生成</Btn>}>
        {[
          { kind: "数据", h: "全意大利唯一的夜卧 · 票价只要 79 欧", roi: "1.4×", lib: "hk_023" },
          { kind: "悬念", h: "凌晨 3 点的火车上,我看见了从未见过的", roi: "1.2×", lib: "hk_041" },
          { kind: "反差", h: "比飞机便宜 5 倍,但醒来已在阿尔卑斯", roi: "1.1×", lib: "hk_017" },
          { kind: "故事", h: "我儿子第一次坐夜卧 · 凌晨 3 点指着窗外", roi: "1.0×", lib: "hk_032" },
          { kind: "共鸣", h: "想做一回欧洲版本的「绿皮火车」", roi: "0.95×", lib: "hk_088" },
        ].map((h, i) => (
          <div key={i} className="tf-row">
            <Badge kind="d3">{h.kind}</Badge>
            <span style={{ flex: 1, fontSize: 13 }}>"{h.h}"</span>
            <span style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{h.lib}</span>
            <Badge kind="success">ROI {h.roi}</Badge>
            <Btn size="sm" kind={i === 0 ? "primary" : "default"}>采用</Btn>
          </div>
        ))}
      </Section>

      <HandoffCard
        from={{ label: "D2 立项", cls: "d2" }}
        to={{ label: "D3 写脚本", cls: "d3" }}
        summary="t_002 已立项 · 已带钩子建议(hk_023)+ 5 段结构进入 D3"
        action="开始写脚本"
        why="P0 选题 · 4 维信号齐 · 钩子已锁(数据型 1.4×)· 5 段结构由历史模板自动生成"
        onAction={() => setRoute("d3")}
      />
    </div>
  );
}

function D2Migrate() {
  const diffs = [
    { seg: "钩子", en: "凌晨 3 点的苏格兰高地卧铺", it: "凌晨 3 点的阿尔卑斯卧铺", auto: true },
    { seg: "路线", en: "London → Edinburgh · Caledonian Sleeper", it: "Roma → Vienna · Trenitalia ICN 295", auto: true },
    { seg: "价格", en: "£169 / 一人 · 包含早餐", it: "€79 / 一人 · 不含早餐", auto: true },
    { seg: "文化锚 1", en: "「就像哈利波特里的霍格沃茨特快」", it: "需替代 → 推荐:罗密欧与朱丽叶夜车", auto: false, warn: true },
    { seg: "文化锚 2", en: "「窗外是苏格兰威士忌酒厂」", it: "需替代 → 推荐:窗外是意大利格拉帕酒庄", auto: false, warn: true },
    { seg: "CTA",     en: "「@英铁日记 主页有路线」",     it: "「@意铁日记 主页有路线」",      auto: true },
  ];
  return (
    <div>
      <DomainHead d="d2" title="I2.7 · 跨业务线迁移" sub="英铁 → 意铁 · @eurail_diary 凌晨 3 点的卧铺"
        actions={<Btn size="sm" kind="primary">全部确认 → 立项</Btn>}/>
      <AIContextRail/>
      <div className="tf-card">
        {diffs.map((d, i) => (
          <div key={i} className="tf-row">
            <Badge kind="neutral">{d.seg}</Badge>
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 16px 1fr", gap: 10, alignItems: "center" }}>
              <div style={{ fontSize: 12, color: "var(--text-tertiary)", textDecoration: d.auto ? "line-through" : "none" }}>{d.en}</div>
              <Icon name="arrow-r" size={12} color="var(--text-tertiary)"/>
              <div style={{ fontSize: 12, color: d.warn ? "var(--warning-fg)" : "var(--text-primary)", fontWeight: d.warn ? 500 : 400 }}>{d.it}</div>
            </div>
            {d.auto ? <Badge kind="success">自动 ✓</Badge> : <Badge kind="warning">需确认</Badge>}
            {!d.auto && <Btn size="sm">确认</Btn>}
          </div>
        ))}
      </div>
    </div>
  );
}

function D2Cal() {
  const events = [
    { d: "4/26", t: "5/1 黄金周 T-3w", typ: "营销", hits: 1, p0: true },
    { d: "4/29", t: "意大利共和国日预热", typ: "节日" },
    { d: "5/1",  t: "5/1 黄金周 T-0", typ: "营销", hits: 4, p0: true },
    { d: "5/8",  t: "母亲节亲子主题", typ: "节日", hits: 2 },
    { d: "5/15", t: "European Day of Trains", typ: "行业" },
    { d: "6/2",  t: "意大利共和国日", typ: "节日", hits: 1 },
  ];
  return (
    <div>
      <DomainHead d="d2" title="I2.5 · 营销日历" sub="未来 6 周 · 6 节点 · 命中 8 张选题"/>
      <AIContextRail/>
      <div className="tf-card">
        {events.map((e, i) => (
          <div key={i} className="tf-row" style={{ background: e.p0 ? "var(--warning-bg)" : "transparent" }}>
            <span className="tf-stat-num" style={{ fontSize: 14, color: e.p0 ? "var(--warning-fg)" : "var(--text-primary)", width: 60 }}>{e.d}</span>
            <Badge kind={e.typ === "营销" ? "warning" : e.typ === "节日" ? "info" : "neutral"}>{e.typ}</Badge>
            <span style={{ flex: 1, fontSize: 13 }}>{e.t}</span>
            {e.hits && <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>命中 {e.hits} 张</span>}
            <Icon name="arrow-r" size={12} color="var(--text-tertiary)"/>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────── D3 · 脚本创作 ───────────────
function D3Editor() {
  const { setRoute } = useApp();
  const segs = [
    { i: 1, lab: "钩子", t: 3, n: "全意大利唯一的夜卧 · 票价只要 79 欧", note: "套用 hk_023 · 数据型钩子" },
    { i: 2, lab: "情境", t: 12, n: "凌晨 3 点醒来 · 窗外是阿尔卑斯山的轮廓 · 月光打在雪线上 · 这一刻独属于夜卧的乘客", note: "实拍/库存 8 条候选" },
    { i: 3, lab: "信息", t: 15, n: "ICN 295 · 罗马 → 维也纳 · 全程 14 小时 · 包厢 6/4/2 人三档 · 79 欧起", note: "结构化信息 · 字幕同步" },
    { i: 4, lab: "情感", t: 10, n: "我儿子第一次坐夜卧 · 指着窗外问「爸爸那是月亮吗?」 · 他不知道那是阿尔卑斯山的雪", note: "亲子情感锚 · ⚠ 需补素材" },
    { i: 5, lab: "CTA",  t: 5, n: "@意铁日记主页有完整路线 · 这一站值得为它失眠一夜", note: "CTA + 主页引流" },
  ];
  return (
    <div>
      <DomainHead d="d3" title="D3 · 脚本编辑器 · sc_45s_pov_v3" sub="选题 t_002 · 5 段 · 45s · v3 自动保存"
        actions={<>
          <Btn size="sm" icon={<Icon name="spark" size={11}/>} onClick={() => setRoute("d3-hooks")}>多钩子 A/B</Btn>
          <Btn size="sm" icon={<Icon name="users" size={11}/>} onClick={() => setRoute("d3-accounts")}>多账号风格</Btn>
          <Btn size="sm" icon={<Icon name="shield" size={11}/>} onClick={() => setRoute("d3-audit")}>预审</Btn>
          <Btn size="sm" kind="primary" icon={<Icon name="arrow-r" size={11}/>} onClick={() => setRoute("d4")}>→ 找素材</Btn>
        </>}/>
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 14 }}>
        <div className="tf-card">
          {segs.map(s => (
            <div key={s.i} className="tf-row" style={{ alignItems: "flex-start", padding: 14, background: s.note.includes("⚠") ? "var(--warning-bg)" : "transparent" }}>
              <div style={{ width: 40, flexShrink: 0 }}>
                <div className="tf-stat-num" style={{ fontSize: 18, color: "var(--d3-fg)" }}>{s.i}</div>
                <div style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{s.t}s</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                  <Badge kind="d3">{s.lab}</Badge>
                  <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>段 {s.i}/5</span>
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.55, color: "var(--text-primary)", marginBottom: 6 }}>{s.n}</div>
                <div style={{ fontSize: 11, color: s.note.includes("⚠") ? "var(--warning-fg)" : "var(--text-tertiary)" }}>{s.note}</div>
              </div>
              <Btn size="sm" kind="ghost" icon={<Icon name="copy" size={11}/>}>改写</Btn>
            </div>
          ))}
        </div>

        <div className="tf-vstack" style={{ gap: 12 }}>
          <div className="tf-card" style={{ padding: 12 }}>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>5 维评分</div>
            <div className="tf-stat-num" style={{ fontSize: 26, marginBottom: 4 }}>7.6 / 10</div>
            <div style={{ fontSize: 11, color: "var(--text-secondary)", marginBottom: 10 }}>钩子 8.2 / 结构 7.8 / 节奏 8.5 / 信息 7.5 / 情感 8.0</div>
            {[
              { k: "钩子", v: 8.2 }, { k: "结构", v: 7.8 }, { k: "节奏", v: 8.5 },
              { k: "信息", v: 7.5 }, { k: "情感", v: 8.0 },
            ].map(r => (
              <div key={r.k} style={{ marginBottom: 6 }}>
                <div style={{ display: "flex", fontSize: 10, marginBottom: 2 }}>
                  <span style={{ color: "var(--text-secondary)", flex: 1 }}>{r.k}</span>
                  <span className="tf-stat-num">{r.v}</span>
                </div>
                <div style={{ height: 3, background: "var(--bg-tertiary)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ width: `${r.v*10}%`, height: "100%", background: "var(--d3-line)" }}/>
                </div>
              </div>
            ))}
          </div>

          <div className="tf-card" style={{ padding: 12 }}>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>预审 · 1 警告</div>
            <div style={{ fontSize: 12, color: "var(--warning-fg)", marginBottom: 6 }}>段 ② 「全意大利唯一的」可能触夸大</div>
            <Btn size="sm" kind="warning" style={{ width: "100%", justifyContent: "center" }}>查看建议 →</Btn>
          </div>

          <div className="tf-card-flat" style={{ padding: 12 }}>
            <div style={{ fontSize: 11, color: "var(--info-fg)", marginBottom: 4 }}>下一步</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>段 ④ 标了亲子素材缺口 · 进 D4 后会自动触发硬缺口决策(KP3)</div>
          </div>
        </div>
      </div>

      <HandoffCard
        from={{ label: "D3 脚本 v3", cls: "d3" }}
        to={{ label: "D4 素材召回", cls: "d4" }}
        summary="脚本 7.6/10 · 5 段 · 段 ④ 已标素材缺口 · 进入 D4 后并行召回"
        action="去找素材"
        why="脚本已通过预审(2 warn 不阻断)· 段 ④「亲子互动」预测召回 < 0.6,会触发 KP3 硬缺口决策"
        accent="warn"
        onAction={() => setRoute("d4")}
      />
    </div>
  );
}

function D3HooksAB() {
  const styles = ["数据","悬念","疑问","故事","共鸣"];
  return (
    <div>
      <DomainHead d="d3" title="I3.4 · 多钩子 A/B" sub="段 ① · 5 类风格 · 各 1 候选 · 带 ROI"/>
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        {styles.map((s, i) => {
          const roi = [1.4, 1.2, 1.1, 1.0, 0.95][i];
          return (
            <div key={s} className={i === 0 ? "tf-card-featured" : "tf-card"} style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
              <Badge kind="d3">{s}</Badge>
              <div style={{ fontSize: 13, lineHeight: 1.5, flex: 1 }}>"{["全意大利唯一的夜卧","凌晨 3 点的火车上","你知道夜卧的早餐多便宜吗?","我儿子第一次坐夜卧那晚","欧洲版本的绿皮火车"][i]}"</div>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", display: "flex", alignItems: "center", gap: 6 }}>
                <Icon name="play-c" size={10}/>试听 TTS · 3.1s
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Badge kind={roi >= 1.2 ? "success" : "neutral"}>{roi}×</Badge>
                <div style={{ flex: 1 }}/>
                <Btn size="sm" kind={i === 0 ? "primary" : "default"}>采用</Btn>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function D3Audit() {
  return (
    <div>
      <DomainHead d="d3" title="I3.6 · 脚本预审 · strict" sub="2 处需确认 · 都是 warn 级 · 不阻断"
        actions={<>
          <Btn size="sm">全部应用建议</Btn>
          <Btn size="sm" kind="ghost">强制继续</Btn>
        </>}/>
      <AIContextRail/>
      <div className="tf-vstack" style={{ gap: 12 }}>
        <div className="tf-card" style={{ padding: 14, borderLeft: "3px solid var(--warning-line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <Icon name="alert" size={14} color="var(--warning-fg)"/>
            <span style={{ fontSize: 13, fontWeight: 500 }}>段 ② · 夸大词</span>
            <Badge kind="warning">warn</Badge>
          </div>
          <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 4 }}>原文:</div>
          <div style={{ fontSize: 13, padding: "8px 10px", background: "var(--warning-bg)", borderRadius: 4, marginBottom: 10 }}>"<span style={{ background: "rgba(197,138,58,0.3)", padding: "0 2px" }}>全意大利唯一的</span>夜卧 · 票价只要 79 欧"</div>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 6 }}>3 个改写建议</div>
          {["意大利少见的夜卧 · 票价只要 79 欧", "罗马 → 维也纳 · 79 欧的过夜卧铺", "凌晨醒来阿尔卑斯 · 79 欧的卧铺"].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 8, padding: "8px 10px", background: i === 0 ? "var(--success-bg)" : "var(--bg-secondary)", borderRadius: 4, marginBottom: 4 }}>
              <span style={{ flex: 1, fontSize: 12 }}>{s}</span>
              <Btn size="sm" kind={i === 0 ? "primary" : "ghost"}>{i === 0 ? "推荐 · 应用" : "应用"}</Btn>
            </div>
          ))}
        </div>

        <div className="tf-card" style={{ padding: 14, borderLeft: "3px solid var(--warning-line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <Icon name="alert" size={14} color="var(--warning-fg)"/>
            <span style={{ fontSize: 13, fontWeight: 500 }}>段 ⑤ · CTA 不清晰</span>
            <Badge kind="warning">warn</Badge>
          </div>
          <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>"@意铁日记主页有完整路线" → 建议加入 1 个具体动作动词</div>
        </div>
      </div>
    </div>
  );
}

function D3Accounts() {
  return (
    <div>
      <DomainHead d="d3" title="I3.7 · 多账号风格" sub="同脚本 · 3 账号差异化 · 学习自历史 10 条"/>
      <AIContextRail/>
      <div className="tf-chip-row" style={{ marginBottom: 12 }}>
        <Chip on>@意铁日记 · 文艺向</Chip>
        <Chip>@轨道实验室 · 数据向</Chip>
        <Chip>@慢旅行家 · 故事向</Chip>
      </div>
      <div className="tf-card">
        {[
          { lab: "钩子", t: "凌晨 3 点的火车上,我看见了从未见过的", note: "悬念前置 · 与文艺向匹配" },
          { lab: "情境", t: "月光打在雪线上 · 这是夜卧才有的私享", note: "用「私享」替代「独属」(账号偏好)" },
          { lab: "信息", t: "罗马 → 维也纳 · 14 小时 · 79 欧起", note: "保留 · 跨账号通用" },
          { lab: "情感", t: "儿子指着窗外问「爸爸那是月亮吗?」", note: "保留 · 文艺向最强项" },
          { lab: "CTA",  t: "主页见 · 这一夜值得失眠", note: "去掉 @ 直引 · 改用钩子句式收尾" },
        ].map((s, i) => (
          <div key={i} className="tf-row">
            <Badge kind="d3">{s.lab}</Badge>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, marginBottom: 2 }}>"{s.t}"</div>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)" }}>{s.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

window.D2Home = D2Home;
window.D2Topic = D2Topic;
window.D2Migrate = D2Migrate;
window.D2Cal = D2Cal;
window.D3Editor = D3Editor;
window.D3HooksAB = D3HooksAB;
window.D3Audit = D3Audit;
window.D3Accounts = D3Accounts;
