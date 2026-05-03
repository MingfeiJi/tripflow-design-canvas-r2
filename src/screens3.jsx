// src/screens3.jsx · D4-D6 main views
const { useState: sc3S } = React;

// ─────────────── D4 · 素材召回 ───────────────
function D4Home() {
  const { setRoute } = useApp();
  const segs = [
    { i: 1, lab: "钩子", kw: "凌晨,夜卧,窗外", recall: 5, score: 0.92, ok: true },
    { i: 2, lab: "情境", kw: "月光,阿尔卑斯,雪线,车窗", recall: 5, score: 0.90, ok: true },
    { i: 3, lab: "信息", kw: "包厢,价格牌,路线图", recall: 5, score: 0.85, ok: true },
    { i: 4, lab: "情感", kw: "儿子,亲子,指窗外,月亮", recall: 3, score: 0.42, gap: true },
    { i: 5, lab: "CTA",  kw: "字幕,主页,引导", recall: 5, score: 0.95, ok: true },
  ];
  return (
    <div>
      <DomainHead d="d4" title="D4 · 素材召回 · sc_45s_pov_v3" sub="并行 5 段召回 · 段 ④ 硬缺口"
        actions={<>
          <Btn size="sm" icon={<Icon name="plus" size={11}/>} onClick={() => setRoute("d4-upload")}>上传新素材</Btn>
          <Btn size="sm" kind="warning" onClick={() => setRoute("d4-gap")}>去决策段 ④ 缺口 →</Btn>
        </>}/>
      <AIContextRail/>
      <div className="tf-card">
        {segs.map(s => (
          <div key={s.i} className="tf-row" style={{ background: s.gap ? "var(--warning-bg)" : "transparent" }}>
            <div style={{ width: 40 }}>
              <div className="tf-stat-num" style={{ fontSize: 18, color: "var(--d4-fg)" }}>{s.i}</div>
              <Badge kind="d4">{s.lab}</Badge>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 4 }}>关键词:{s.kw}</div>
              <div style={{ display: "flex", gap: 4 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} style={{
                    width: 50, height: 70, borderRadius: 4, flexShrink: 0,
                    background: i < s.recall ? `var(--d4-bg)` : "var(--bg-tertiary)",
                    border: i < s.recall ? `0.5px solid var(--d4-line)` : "0.5px dashed var(--border-secondary)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--d4-fg)", fontSize: 9, fontFamily: "var(--font-mono)",
                  }}>{i < s.recall ? `clip_${i+1}` : "—"}</div>
                ))}
              </div>
            </div>
            <div style={{ textAlign: "right", width: 100 }}>
              <div className="tf-stat-num" style={{ fontSize: 22, color: s.gap ? "var(--warning-fg)" : "var(--success-fg)" }}>{s.score.toFixed(2)}</div>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)" }}>平均匹配度</div>
              {s.gap && <Badge kind="warning" style={{ marginTop: 4 }}>硬缺口</Badge>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function D4Gap() {
  const { setRoute } = useApp();
  return (
    <div>
      <KpCeremony
        id="KP3"
        title="段 ④ 硬缺口 · 三选一互斥"
        sub="召回 0.42 < 阈值 0.6 · A 替代 / B 派单 18h / C 删段 ④ · 30min 内可撤"
        status="WAITING"
      />
      <DomainHead d="d4" title="KP3 · 段 ④ CTA 硬缺口决策" sub="平均匹配 0.42 < 阈值 0.6 · 30min 内可撤销 · 三选一互斥"/>
      <div className="tf-card-flat" style={{ padding: 14, marginBottom: 14, borderLeft: "3px solid var(--warning-line)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <Icon name="alert" size={14} color="var(--warning-fg)"/>
          <span style={{ fontSize: 13, fontWeight: 500, color: "var(--warning-fg)" }}>缺口详情</span>
        </div>
        <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>段 ④ 「亲子互动 · 儿子指窗外」镜位库存不足 · 召回 top-5 平均 0.42 · 远低于其他 4 段(0.85~0.95)</div>
      </div>
      <AIContextRail/>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {[
          { p: "A", title: "用替代镜位", main: "成本 ¥0 · 速度即时", desc: "用「父子背影」「窗外特写」组合替代 · 牺牲一点情感强度", pros: ["现在就能继续","零成本"], cons: ["情感分预估降 0.4","跟原版略差"], score: 7.2, eta: "0 min" },
          { p: "B", title: "派单补采", main: "成本 ¥120 · ETA 18h", desc: "派 1 摄到米兰中央站 · 拍 6 个亲子镜位 · 入库未来 30 天可复用 4 次", pros: ["原版还原度高","素材库未来增益"], cons: ["要等 18h","小预算"], score: 8.5, eta: "18 h", recommended: true },
          { p: "C", title: "改写删段 ④", main: "成本 ¥0 · 速度 30s", desc: "去掉亲子情感段 · 脚本变 35s · 预审会重跑", pros: ["最快","不依赖采集"], cons: ["情感锚被削弱","可能影响完播率"], score: 6.4, eta: "30 s" },
        ].map(c => (
          <div key={c.p} className={c.recommended ? "tf-card-featured" : "tf-card"} style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 28, height: 28, borderRadius: 6, background: "var(--bg-tertiary)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontWeight: 500 }}>{c.p}</span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{c.title}</span>
              {c.recommended && <Badge kind="info">Agent 推荐</Badge>}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>{c.main}</div>
            <div style={{ fontSize: 12, color: "var(--text-tertiary)", lineHeight: 1.5 }}>{c.desc}</div>

            <div style={{ display: "flex", gap: 12, fontSize: 11, marginTop: 4 }}>
              <div style={{ flex: 1 }}>
                <div style={{ color: "var(--success-fg)", marginBottom: 2 }}>+ 优势</div>
                {c.pros.map((p, i) => <div key={i} style={{ color: "var(--text-secondary)" }}>· {p}</div>)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: "var(--danger-fg)", marginBottom: 2 }}>- 代价</div>
                {c.cons.map((p, i) => <div key={i} style={{ color: "var(--text-secondary)" }}>· {p}</div>)}
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
              <span style={{ fontSize: 10, color: "var(--text-tertiary)" }}>预估完播</span>
              <span className="tf-stat-num" style={{ fontSize: 14 }}>{c.score}</span>
              <div style={{ flex: 1 }}/>
              <Btn size="sm" kind={c.recommended ? "primary" : "default"}
                onClick={() => setRoute(c.p === "B" ? "d4-supply" : "d5")}>
                选 {c.p}
              </Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function D4Supply() {
  const { setRoute } = useApp();
  const shots = [
    { id: "shot_1", desc: "父子并坐看窗外 · 中景", st: "采集中", eta: "2h" },
    { id: "shot_2", desc: "孩子指窗 · 手部特写", st: "采集中", eta: "2h" },
    { id: "shot_3", desc: "窗外掠过站台灯 · POV", st: "排队", eta: "16h" },
    { id: "shot_4", desc: "黎明的车窗倒影", st: "排队", eta: "16h" },
    { id: "shot_5", desc: "亲子对话 · 录音", st: "排队", eta: "16h" },
    { id: "shot_6", desc: "包厢内整体氛围", st: "排队", eta: "16h" },
  ];
  return (
    <div>
      <DomainHead d="d4" title="补采任务 · sup_417" sub="6 镜位 · 派单成功 · 总 ETA 18h · 预算 ¥120"
        actions={<Btn size="sm" kind="primary" onClick={() => setRoute("d5")}>不等了 · 先去 D5</Btn>}/>
      <AIContextRail/>
      <div className="tf-card">
        {shots.map(s => (
          <div key={s.id} className="tf-row">
            <span className="tf-stat-num" style={{ fontSize: 11, color: "var(--text-tertiary)", width: 60 }}>{s.id}</span>
            <span style={{ flex: 1, fontSize: 13 }}>{s.desc}</span>
            <Badge kind={s.st === "采集中" ? "info" : "neutral"}>{s.st}</Badge>
            <span className="tf-stat-num" style={{ fontSize: 11, color: "var(--text-tertiary)", width: 50, textAlign: "right" }}>ETA {s.eta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function D4Upload() {
  return (
    <div>
      <DomainHead d="d4" title="I4.5 · 入库打标" sub="12 条新素材上传 · 自动 embedding + 打标 + 用法生成"/>
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="tf-card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ aspectRatio: "9/16", background: "var(--bg-tertiary)", position: "relative" }}>
              <Icon name="image" size={20} color="var(--text-tertiary)" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}/>
            </div>
            <div style={{ padding: 8 }}>
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-tertiary)", marginBottom: 4 }}>clip_{String(i+1).padStart(3,"0")}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                {[["夜卧","车窗","月光"],["亲子","指窗"],["包厢","开箱"],["站台","早餐"]][i % 4].map((t, j) => (
                  <span key={j} style={{ fontSize: 9, padding: "1px 4px", background: "var(--d4-bg)", color: "var(--d4-fg)", borderRadius: 3 }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────── D5 · 剪辑生产 ───────────────
function D5Editor() {
  const { setRoute } = useApp();
  const sugs = [
    { i: 1, t: "字幕 23-25s 与音轨错位 0.32s", risk: "低", fix: "auto_align(word-level)", impact: "+0.2 节奏分" },
    { i: 2, t: "段 12s 出现口癖「嗯」", risk: "低", fix: "smart_cut · 删 0.4s", impact: "+0.1 信息密度" },
    { i: 3, t: "段 28-30s 节奏略平", risk: "中", fix: "插入 1 个跳切点", impact: "+0.3 节奏分(可能影响连贯)" },
  ];
  return (
    <div>
      <DomainHead d="d5" title="D5 · 剪辑工程 · max_proj_a8c12f" sub="14 clips · 4 轨 · 00:42.4 · 已生成字幕"
        actions={<>
          <Btn size="sm" icon={<Icon name="image" size={11}/>} onClick={() => setRoute("d5-cover")}>封面 3 候选</Btn>
          <Btn size="sm" kind="primary" icon={<Icon name="arrow-r" size={11}/>} onClick={() => setRoute("d6")}>→ 审核 + 发布</Btn>
        </>}/>
      <AIContextRail/>

      {/* timeline */}
      <div className="tf-card" style={{ padding: 12, marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 500 }}>时间线 · 4 轨</span>
          <span style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>00:00 → 00:42.4</span>
        </div>
        {[
          { lab: "V1 · 主轨", color: "d5", clips: [[0,8,"夜卧 POV"],[8,18,"窗外山脉"],[18,25,"包厢信息"],[25,38,"亲子互动"],[38,42,"CTA"]] },
          { lab: "V2 · B-roll", color: "d4", clips: [[2,6,"月光"],[14,17,"价格牌"],[28,32,"窗外掠过"]] },
          { lab: "字幕", color: "d3", clips: [[1,42,"全段 · 字幕"]] },
          { lab: "BGM",  color: "d6", clips: [[0,42,"环境音 + 钢琴 -12dB"]] },
        ].map((tr, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ width: 90, fontSize: 11, color: "var(--text-tertiary)" }}>{tr.lab}</span>
            <div style={{ flex: 1, position: "relative", height: 22, background: "var(--bg-tertiary)", borderRadius: 3 }}>
              {tr.clips.map((c, j) => (
                <div key={j} style={{
                  position: "absolute",
                  left: `${(c[0]/42)*100}%`, width: `${((c[1]-c[0])/42)*100}%`,
                  top: 0, bottom: 0,
                  background: `var(--${tr.color}-bg)`,
                  border: `0.5px solid var(--${tr.color}-line)`,
                  borderRadius: 3,
                  fontSize: 9, color: `var(--${tr.color}-fg)`,
                  display: "flex", alignItems: "center", padding: "0 4px",
                  whiteSpace: "nowrap", overflow: "hidden",
                }}>{c[2]}</div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Section title="Agent 主动建议 · 3 项 · 都有 5s 撤销窗" right={<Btn size="sm" kind="primary">全部接受</Btn>}>
        {sugs.map(s => (
          <div key={s.i} className="tf-row">
            <span className="tf-stat-num" style={{ fontSize: 11, color: "var(--text-tertiary)", width: 28 }}>#{s.i}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, marginBottom: 2 }}>{s.t}</div>
              <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>修复方案: <span style={{ fontFamily: "var(--font-mono)", color: "var(--info-fg)" }}>{s.fix}</span> · 影响: {s.impact}</div>
            </div>
            <Badge kind={s.risk === "低" ? "success" : "warning"}>{s.risk} 风险</Badge>
            <Btn size="sm" kind="ghost">查看</Btn>
            <Btn size="sm" kind="primary">接受</Btn>
          </div>
        ))}
      </Section>

      <HandoffCard
        from={{ label: "D5 粗剪完成", cls: "d5" }}
        to={{ label: "D6 审核 + 排程", cls: "d6" }}
        summary="14 clips · 42.4s · 字幕齐 · 3 项 Agent 建议待审 · 进 D6 后并行做合规审核"
        action="去审核 + 排程"
        why="时间线已稳 · 三平台错峰窗口已锁(19:00 / 19:10 / 19:20)· 合规扫描预计 < 30s"
        onAction={() => setRoute("d6")}
      />
    </div>
  );
}

function D5Cover() {
  const covers = [
    { q: 0.85, title: "凌晨 3 点的阿尔卑斯卧铺", style: "主体居中 · 大字" },
    { q: 0.72, title: "79 欧 · 跨夜阿尔卑斯", style: "数据型 · 数字最大" },
    { q: 0.61, title: "你不知道的意铁夜卧", style: "悬念型 · 手写字" },
  ];
  return (
    <div>
      <DomainHead d="d5" title="I5.4 · 封面 3 候选" sub="主体识别 + 历史封面 ROI 评分"/>
      <AIContextRail/>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {covers.map((c, i) => (
          <div key={i} className={i === 0 ? "tf-card-featured" : "tf-card"} style={{ padding: 12 }}>
            <div style={{ aspectRatio: "9/16", background: `linear-gradient(135deg, var(--d5-line), var(--d3-line))`, borderRadius: 6, marginBottom: 10, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.25)" }}/>
              <div style={{ position: "absolute", left: 16, right: 16, top: "50%", transform: "translateY(-50%)", color: "white", fontSize: 18, fontWeight: 600, lineHeight: 1.2, textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>{c.title}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <Badge kind={i === 0 ? "success" : "neutral"}>q {c.q}</Badge>
              <span style={{ fontSize: 11, color: "var(--text-tertiary)", flex: 1 }}>{c.style}</span>
            </div>
            <Btn size="sm" kind={i === 0 ? "primary" : "default"} style={{ width: "100%", justifyContent: "center" }}>{i === 0 ? "推荐 · 采用" : "采用"}</Btn>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────── D6 · 审核发布 ───────────────
function D6Home() {
  const { setRoute } = useApp();
  const platforms = [
    { name: "小红书", time: "19:00", caption: "凌晨 3 点的阿尔卑斯,79 欧带你看",  tags: ["#意铁夜卧","#欧洲铁路","#深度游"], emoji: "✨🚂🌙" },
    { name: "抖音",   time: "19:10", caption: "全意大利少见的夜卧,79 欧到阿尔卑斯", tags: ["#夜卧","#欧洲行","#意大利"], emoji: "" },
    { name: "TikTok", time: "19:20", caption: "Rome to Vienna · €79 · Italian sleeper train you didn't know", tags: ["#italianrail","#sleepertrain","#europebudget"], emoji: "" },
  ];
  return (
    <div>
      <DomainHead d="d6" title="D6 · 审核 · 发布" sub="3 平台 · 错峰排程 · 30min 内可撤"
        actions={<>
          <Btn size="sm" icon={<Icon name="history" size={11}/>} onClick={() => setRoute("d6-metrics")}>+24h 数据回流</Btn>
          <Btn size="sm" kind="primary" icon={<Icon name="send" size={11}/>}>确认排程</Btn>
        </>}/>
      <AIContextRail/>

      <Section title="合规审核 · 5/6 通过 · 1 自动修复" right={<Badge kind="success">通过</Badge>}>
        {[
          { ok: true, t: "敏感词扫描", note: "0 命中" },
          { ok: true, t: "字幕同步", note: "误差 < 0.05s" },
          { ok: true, t: "音乐版权", note: "已挂 BGM 库 free 池" },
          { ok: true, t: "品牌出现", note: "意铁 Logo 占比 1.2% · 合规" },
          { ok: false, t: "路人侧脸 · 23.5s", note: "已自动加蒙版 · 可 ⌘Z 撤" },
          { ok: true, t: "结尾 CTA", note: "符合主页引导规范" },
        ].map((c, i) => (
          <div key={i} className="tf-row">
            <Icon name={c.ok ? "check" : "alert"} size={14} color={c.ok ? "var(--success-fg)" : "var(--warning-fg)"}/>
            <span style={{ flex: 1, fontSize: 13 }}>{c.t}</span>
            <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{c.note}</span>
            {!c.ok && <Badge kind="warning">已自动修</Badge>}
          </div>
        ))}
      </Section>

      <div style={{ height: 14 }}/>
      <Section title="三平台文案差异化 + 错峰排程">
        {platforms.map((p, i) => (
          <div key={p.name} className="tf-row" style={{ alignItems: "flex-start", padding: 14 }}>
            <div style={{ width: 80, flexShrink: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
              <div className="tf-stat-num" style={{ fontSize: 11, color: "var(--info-fg)" }}>{p.time}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, lineHeight: 1.5, marginBottom: 6 }}>{p.caption} {p.emoji}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {p.tags.map((t, j) => (
                  <span key={j} style={{ fontSize: 10, padding: "2px 6px", background: "var(--bg-secondary)", borderRadius: 3, color: "var(--info-fg)" }}>{t}</span>
                ))}
              </div>
            </div>
            <Btn size="sm" kind="ghost">编辑</Btn>
          </div>
        ))}
      </Section>
    </div>
  );
}

function D6Metrics() {
  return (
    <div>
      <KpCeremony
        id="+24h"
        title="昨天发的视频 · 数据已回流 · 记忆层已沉淀"
        sub="hk_023 从 A 升 S · 3 条延伸方案已起草 · 这是闭环的最后一站"
        status="✓ DONE"
      />
      <DomainHead d="d6" title="I6.5 · +24h 数据回流" sub="昨天发的 sc_45s_pov_v3 · 已采集 24h 全量"/>
      <AIContextRail/>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 14 }}>
        <MetricBlock platform="抖音" base="2.1× 基线" now="3.0×" delta="+43%" trend={[1.8, 2.1, 2.4, 2.8, 3.0, 3.1, 3.0]} good/>
        <MetricBlock platform="小红书" base="1.0× 基线" now="0.9×" delta="-9%" trend={[1.0, 1.1, 0.9, 0.95, 0.9, 0.88, 0.9]}/>
        <MetricBlock platform="TikTok" base="1.4× 基线" now="3.1×" delta="+121%" trend={[1.4, 1.6, 2.0, 2.4, 2.8, 3.0, 3.1]} good star/>
      </div>

      <Section title="Agent 起草 · 3 条延伸方案" right={<Badge kind="info">基于 hk_023 已升 S</Badge>}>
        {[
          { kind: "延伸", t: "凌晨 5 点的多洛米蒂",      hook: "hk_023", roi: "1.3×", desc: "同钩子模板 · 换地点 · 库存匹配 0.92", recommended: true },
          { kind: "迁移", t: "英铁版本 · 苏格兰高地夜卧", hook: "hk_023", roi: "1.1×", desc: "跨业务线复用 · 30min 推送窗口" },
          { kind: "续集", t: "我儿子第二次坐夜卧",       hook: "hk_032", roi: "1.0×", desc: "亲子情感锚 · 与昨天爆款联动" },
        ].map((d, i) => (
          <div key={i} className={d.recommended ? "tf-row" : "tf-row"} style={{ background: d.recommended ? "var(--info-bg)" : "transparent" }}>
            <Badge kind="d2">{d.kind}</Badge>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, marginBottom: 2 }}>{d.t}</div>
              <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>套钩子 {d.hook} · {d.desc}</div>
            </div>
            <Badge kind="success">ROI {d.roi}</Badge>
            {d.recommended && <Badge kind="info">推荐</Badge>}
            <Btn size="sm" kind={d.recommended ? "primary" : "default"}>→ 立项</Btn>
          </div>
        ))}
      </Section>
    </div>
  );
}

window.D4Home = D4Home;
window.D4Gap = D4Gap;
window.D4Supply = D4Supply;
window.D4Upload = D4Upload;
window.D5Editor = D5Editor;
window.D5Cover = D5Cover;
window.D6Home = D6Home;
window.D6Metrics = D6Metrics;
