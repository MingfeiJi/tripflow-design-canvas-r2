// src/screens-system.jsx · System screens: AI Teammates, Automation, Skills/Rules/Memory, Inbox

// ────────────────── AI Teammates ──────────────────
function TeammatesScreen() {
  const { setRoute } = useApp();
  const teammates = [
    { id: "D1", name: "D1.crawler", role: "爆款抓取", domain: "d1", status: "idle", lastRun: "02:14 完成 · 142 条",
      tasks: ["定时抓取竞品", "q-score 评分", "归因拆解"], owns: "I1.1 / I1.3 / I1.6", calls: 142, intents: 6 },
    { id: "D2", name: "D2.signals", role: "选题洞察", domain: "d2", status: "idle", lastRun: "5min 前 · 6 候选",
      tasks: ["7d 滑窗信号融合", "跨业务线迁移", "立项卡生成"], owns: "I2.1 / I2.5 / I2.7", calls: 38, intents: 7 },
    { id: "D3", name: "D3.gen", role: "脚本创作", domain: "d3", status: "run", lastRun: "段 ③ 中…",
      tasks: ["4 段结构生成", "5 维评分", "多账号风格匹配"], owns: "I3.1 / I3.4 / I3.6 / I3.7", calls: 86, intents: 9 },
    { id: "D4", name: "D4.recall", role: "素材召回", domain: "d4", status: "queued", lastRun: "queued · 等 D3",
      tasks: ["MaterialPack 召回", "缺口决策", "补采清单"], owns: "I4.1 / I4.5 / KP3", calls: 64, intents: 6 },
    { id: "D5", name: "D5.editor", role: "剪辑生产", domain: "d5", status: "idle", lastRun: "昨晚 22:40",
      tasks: ["粗剪 / 字幕 / BGM", "封面候选", "审片"], owns: "I5.1 / I5.4", calls: 47, intents: 5 },
    { id: "D6", name: "D6.publisher", role: "审核发布", domain: "d6", status: "idle", lastRun: "排程 19:00 / 19:10 / 19:20",
      tasks: ["三平台错峰", "+24h 数据回流", "复盘"], owns: "I6.2 / I6.5", calls: 28, intents: 4 },
    { id: "OR", name: "Orchestrator", role: "总管", domain: "warning", status: "idle", lastRun: "watching",
      tasks: ["KP1 简报", "KP6 透明日志", "意图分发"], owns: "全部 KP", calls: 412, intents: 37 },
  ];

  return (
    <div>
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          <Icon name="users" size={18} color="var(--info-fg)"/>
          <span style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" }}>AI Teammates</span>
          <span style={{ fontSize: 12, color: "var(--text-tertiary)" }}>· 7 个 agent · 业务流域分工 · 受 Orchestrator 调度</span>
          <div style={{ flex: 1 }}/>
          <Btn size="sm" kind="ghost" icon={<Icon name="plus" size={11}/>}>新增 teammate</Btn>
        </div>
        <div style={{ fontSize: 11, color: "var(--text-tertiary)", lineHeight: 1.6 }}>
          每个 teammate 是一个有「岗位说明书 (AGENTS.md) + 工具集 + 记忆」的 agent · 你可以 @them 直接派活,也可以让 Orchestrator 自动分发
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {teammates.map(t => {
          const d = t.domain;
          const statusColor = t.status === "run" ? "var(--info-line)" : t.status === "queued" ? "var(--warning-line)" : "var(--text-tertiary)";
          return (
            <div key={t.id} className="tf-card" style={{ padding: 14, cursor: "default" }}
                 onClick={() => d.startsWith("d") ? setRoute(d) : null}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                <span style={{ width: 36, height: 36, borderRadius: 8,
                  background: `var(--${d}-bg)`, color: `var(--${d}-fg)`,
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 12 }}>{t.id}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontWeight: 500, fontSize: 13, fontFamily: "var(--font-mono)" }}>{t.name}</span>
                    <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>· {t.role}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4, fontSize: 10 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor,
                      animation: t.status === "run" ? "tf-pulse 1.6s infinite" : "none" }}/>
                    <span style={{ color: statusColor, fontFamily: "var(--font-mono)" }}>{t.status}</span>
                    <span style={{ color: "var(--text-tertiary)" }}>· {t.lastRun}</span>
                  </div>
                </div>
                <Btn size="xs" kind="ghost">@</Btn>
              </div>

              <div style={{ fontSize: 10, color: "var(--text-tertiary)", marginBottom: 4 }}>负责</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
                {t.tasks.map((task, i) => (
                  <span key={i} style={{ fontSize: 10, padding: "2px 6px", borderRadius: 3,
                    background: "var(--bg-secondary)", color: "var(--text-secondary)" }}>{task}</span>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 10, color: "var(--text-tertiary)",
                paddingTop: 8, borderTop: "0.5px solid var(--border-tertiary)" }}>
                <span><span style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>{t.intents}</span> 意图</span>
                <span><span style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>{t.calls}</span> 调用 · 7d</span>
                <span style={{ flex: 1 }}/>
                <span style={{ fontFamily: "var(--font-mono)" }}>{t.owns}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ height: 14 }}/>
      <Section title="最近一次 5 跳协作 · KP6 切片">
        <div style={{ padding: 12, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-secondary)", lineHeight: 1.8 }}>
          <div><span style={{ color: "var(--info-fg)" }}>OR</span> · <span style={{ color: "var(--text-tertiary)" }}>17:42:01</span> · perceive: user 粘了一条抖音链接 → 路由到 D1</div>
          <div><span style={{ color: "var(--d1-fg)" }}>D1</span> · <span style={{ color: "var(--text-tertiary)" }}>17:42:03</span> · I1.2 reason: 抓元数据 + q-score 拆解</div>
          <div><span style={{ color: "var(--d1-fg)" }}>D1</span> · <span style={{ color: "var(--text-tertiary)" }}>17:42:05</span> · emit: 3 条仿写候选 · 召唤 D3</div>
          <div><span style={{ color: "var(--d3-fg)" }}>D3</span> · <span style={{ color: "var(--text-tertiary)" }}>17:42:08</span> · plan: 选模板 P-08 长POV · 召唤 D4 预查素材</div>
          <div><span style={{ color: "var(--d4-fg)" }}>D4</span> · <span style={{ color: "var(--text-tertiary)" }}>17:42:09</span> · audit: 缺 1 条卧铺正面 · 上 KP3 让人决策</div>
        </div>
      </Section>
    </div>
  );
}

// ────────────────── Automation ──────────────────
function AutomationScreen() {
  const jobs = [
    { id: "auto_001", name: "夜间爆款抓取", trigger: "CRON 02:00 每日", agent: "D1.crawler", domain: "d1",
      action: "全平台抓取 + q-score 排序 + 信号入库", on: true,
      lastRun: "今天 02:14 · 142 条 · 8m12s", nextRun: "明天 02:00", runs: "30/30 · 7d" },
    { id: "auto_002", name: "选题信号融合", trigger: "事件 · D1 抓取完成", agent: "D2.signals", domain: "d2",
      action: "7d 滑窗融合 → 6 候选 → 推 KP1", on: true,
      lastRun: "今天 02:14 · 6 候选", nextRun: "下次 D1 完成时", runs: "30/30 · 7d" },
    { id: "auto_003", name: "+24h 数据回流", trigger: "事件 · 视频发布 +24h", agent: "D6.publisher", domain: "d6",
      action: "拉三平台播放 + 收藏 + 转发 → 写复盘卡", on: true,
      lastRun: "昨天 19:30 · 1 条", nextRun: "今天 19:00", runs: "实时" },
    { id: "auto_004", name: "节庆日历预判", trigger: "T-7 / T-3 / T-1", agent: "D2.signals", domain: "d2",
      action: "节庆日历 + 历史 ROI → 提前预热选题", on: true,
      lastRun: "T-3 黄金周 · 已推", nextRun: "T-1 黄金周", runs: "5/5 · 30d" },
    { id: "auto_005", name: "失败重试", trigger: "事件 · 任何 agent 报错", agent: "Orchestrator", domain: "warning",
      action: "重试 3 次 · 仍失败则升 Inbox · 标记 ⚠", on: true,
      lastRun: "—", nextRun: "—", runs: "0/0 · 7d" },
    { id: "auto_006", name: "周一晨会简报", trigger: "CRON 周一 08:30", agent: "Orchestrator", domain: "warning",
      action: "上周 KP1 + ROI top 10 + 复盘洞察", on: false,
      lastRun: "上周一 08:30", nextRun: "暂停", runs: "12/12" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
        <Icon name="spark" size={18} color="var(--info-fg)"/>
        <div>
          <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" }}>Automation</div>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 2 }}>定时 + 事件 + 升级 三类触发 · agent 在后台跑流水线 · 你只看结果</div>
        </div>
        <div style={{ flex: 1 }}/>
        <Btn size="sm" kind="ghost" icon={<Icon name="plus" size={11}/>}>新建 automation</Btn>
      </div>

      <div className="tf-chip-row" style={{ marginBottom: 10 }}>
        <Chip on>全部 6</Chip><Chip>定时 2</Chip><Chip>事件 3</Chip><Chip>升级 1</Chip><Chip>已暂停 1</Chip>
      </div>

      <div className="tf-card">
        <div className="tf-table-head" style={{ display: "grid", gridTemplateColumns: "180px 200px 1fr 120px 90px", gap: 8, padding: "8px 14px", fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: "0.5px solid var(--border-tertiary)" }}>
          <span>名称</span><span>触发器</span><span>动作</span><span>下次 / 上次</span><span>状态</span>
        </div>
        {jobs.map(j => (
          <div key={j.id} style={{ display: "grid", gridTemplateColumns: "180px 200px 1fr 120px 90px", gap: 8, padding: "12px 14px",
            borderBottom: "0.5px solid var(--border-tertiary)", alignItems: "center", fontSize: 12, opacity: j.on ? 1 : 0.55 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: `var(--${j.domain}-line)` }}/>
              <span style={{ fontWeight: 500 }}>{j.name}</span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-secondary)" }}>{j.trigger}</div>
            <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>
              <span style={{ fontFamily: "var(--font-mono)", color: `var(--${j.domain}-fg)` }}>{j.agent}</span> · {j.action}
            </div>
            <div style={{ fontSize: 10, color: "var(--text-tertiary)", lineHeight: 1.5 }}>
              <div>↑ {j.lastRun}</div>
              <div>→ {j.nextRun}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 28, height: 16, borderRadius: 8, background: j.on ? "var(--success-line)" : "var(--bg-tertiary)", position: "relative" }}>
                <span style={{ position: "absolute", top: 2, left: j.on ? 14 : 2, width: 12, height: 12, borderRadius: "50%", background: "white", transition: "left 0.15s" }}/>
              </span>
              <span style={{ fontSize: 10, color: "var(--text-tertiary)" }}>{j.runs}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 14 }}/>
      <Section title="如何唤起 · 用户控制 automation 的 4 种方式">
        <div style={{ padding: 14, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, fontSize: 11 }}>
          {[
            { t: "① 自然语言", d: "「每天 02 点抓一遍英铁的爆款」→ AI 解析为 CRON + 触发器,生成 automation 让你确认" },
            { t: "② 模板", d: "从 30 个内置模板里选一个 (晨会简报 / +24h 回流 / 周报 / T-3 节庆) · 改两个参数即可" },
            { t: "③ 录制流程", d: "你手动跑一遍流程,Orchestrator 在 KP6 日志里记下 5 跳,问你「要不要每天自动跑」" },
            { t: "④ Agent 自荐", d: "Orchestrator 发现你连续 5 天 19:00 排程 → 主动建议「我帮你自动排?」 · 你点接受" },
          ].map((x, i) => (
            <div key={i} style={{ padding: 10, background: "var(--bg-secondary)", borderRadius: 6 }}>
              <div style={{ fontWeight: 500, marginBottom: 4 }}>{x.t}</div>
              <div style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>{x.d}</div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

// ────────────────── Skills · Rules · Memory ──────────────────
function SkillsScreen() {
  const [tab, setTab] = React.useState("skills");

  return (
    <div>
      <div style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
        <Icon name="shield" size={18} color="var(--d3-fg)"/>
        <div>
          <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" }}>Skills · Rules · Memory</div>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 2 }}>agent 能用什么 (skills) · 不能做什么 (rules) · 记得什么 (memory)</div>
        </div>
      </div>

      <div className="tf-chip-row" style={{ marginBottom: 14 }}>
        {[["skills", "Skills · 妙招", 87], ["rules", "Rules · 红线", 23], ["memory", "Memory · 记忆", 138]].map(([k, l, n]) => (
          <Chip key={k} on={tab === k} onClick={() => setTab(k)}>{l} <span style={{ marginLeft: 6, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{n}</span></Chip>
        ))}
      </div>

      {tab === "skills" && <SkillsTab/>}
      {tab === "rules" && <RulesTab/>}
      {tab === "memory" && <MemoryTab/>}
    </div>
  );
}

function SkillsTab() {
  const groups = [
    { name: "钩子库 · 开头 3 秒模板", count: 42, domain: "d3",
      items: ["第一人称代入 (POV)", "强反差数字", "悬念问句", "时间锚 (凌晨 3 点 / 早 6 点)", "对话直给"] },
    { name: "脚本节奏模板", count: 18, domain: "d3",
      items: ["45s 长 POV (3-12-25-5)", "60s 数据故事", "30s 悬念解谜", "90s 深度种草"] },
    { name: "封面套版", count: 14, domain: "d5",
      items: ["大字三行 + 高光人脸", "对比双联", "单焦点 + 角标", "文案居中黑底白字"] },
    { name: "排程策略", count: 8, domain: "d6",
      items: ["三平台错峰 19:00/19:10/19:20", "竞品发布前 30min", "节庆 T-1 19:30", "灰度首发 + 24h 决策"] },
    { name: "归因方法", count: 5, domain: "d1",
      items: ["q-score 5 维拆解", "钩子 vs 节奏 vs 选题归因", "同模板对比", "上下文反事实"] },
  ];

  return (
    <div>
      <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 10 }}>
        agent 主动调用 · 你可以 @skill 强制使用 · 在 KP6 日志里能看到调用了哪些妙招
      </div>
      <div className="tf-vstack" style={{ gap: 10 }}>
        {groups.map((g, i) => (
          <div key={i} className="tf-card" style={{ padding: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ width: 4, height: 14, borderRadius: 2, background: `var(--${g.domain}-line)` }}/>
              <span style={{ fontWeight: 500, fontSize: 13 }}>{g.name}</span>
              <span style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>· {g.count}</span>
              <div style={{ flex: 1 }}/>
              <Btn size="xs" kind="ghost">查看全部</Btn>
              <Btn size="xs" kind="ghost" icon={<Icon name="plus" size={10}/>}>新增</Btn>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {g.items.map((it, j) => (
                <span key={j} style={{ fontSize: 11, padding: "4px 8px", borderRadius: 4,
                  background: `var(--${g.domain}-bg)`, color: `var(--${g.domain}-fg)`, fontFamily: "var(--font-mono)" }}>{it}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RulesTab() {
  const rules = [
    { kind: "红线", text: "凡涉及价格 / 时刻表数字,必须二次校验官网 · 否则不发布", source: "全局", domain: "warning" },
    { kind: "红线", text: "国铁 / 高铁 等敏感词不出现在标题 / 封面 / 字幕", source: "合规", domain: "warning" },
    { kind: "偏好", text: "脚本默认 45s 长 POV 模板 · 除非用户指定其他", source: "璐璐 LL", domain: "d3" },
    { kind: "偏好", text: "封面字号 ≥ 80pt · 黑底白字 · 不用 emoji", source: "团队风格", domain: "d5" },
    { kind: "偏好", text: "三平台错峰 19:00 / 19:10 / 19:20 · 误差 ±2min", source: "璐璐 LL", domain: "d6" },
    { kind: "偏好", text: "意铁文案保留意大利语单词 (binario, espresso)", source: "意铁业务线", domain: "d3" },
    { kind: "回避", text: "不仿写「卧铺脏 / 服务差」类负面对标", source: "品牌", domain: "d2" },
    { kind: "回避", text: "凌晨 0:00–6:00 不自动发布", source: "运营", domain: "d6" },
  ];

  return (
    <div>
      <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 10 }}>
        红线必守 · 偏好默认 · 回避不主动 · 在 KP6 日志里能看到哪条规则被触发
      </div>
      <div className="tf-card">
        {rules.map((r, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "60px 1fr 120px 30px",
            gap: 10, padding: "10px 14px", borderBottom: i < rules.length - 1 ? "0.5px solid var(--border-tertiary)" : "none",
            alignItems: "center", fontSize: 12 }}>
            <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 3, fontFamily: "var(--font-mono)",
              background: r.kind === "红线" ? "var(--warning-bg)" : r.kind === "偏好" ? `var(--${r.domain}-bg)` : "var(--bg-secondary)",
              color: r.kind === "红线" ? "var(--warning-fg)" : r.kind === "偏好" ? `var(--${r.domain}-fg)` : "var(--text-tertiary)",
              textAlign: "center" }}>{r.kind}</span>
            <span>{r.text}</span>
            <span style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{r.source}</span>
            <Icon name="chevron-r" size={11} color="var(--text-tertiary)"/>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 10, fontSize: 11, color: "var(--text-tertiary)" }}>
        <Btn size="sm" kind="ghost" icon={<Icon name="plus" size={11}/>}>新增规则</Btn>
        <span style={{ marginLeft: 12 }}>· 也可以让 agent 学习: 拒绝某次输出后 3 次, AI 会问「要不要写成规则」</span>
      </div>
    </div>
  );
}

function MemoryTab() {
  return (
    <div className="tf-vstack" style={{ gap: 12 }}>
      <Section title="风格画像 · agent 学到的「璐璐式」">
        <div style={{ padding: 14, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, fontSize: 11 }}>
          {[
            ["开头偏好", "时间锚 + 第一人称 · 例: 凌晨 3 点的 ⟨地点⟩"],
            ["语言节奏", "短句 · 平均 8.2 字 · 标点偏少"],
            ["情感色调", "克制温柔 · 不夸张 · 数据为辅"],
            ["镜头偏好", "POV + 慢镜 · 不喜跳切"],
            ["数字使用", "强反差: ↑3.1× / 14 元 / 凌晨 3 点"],
            ["回避词", "「绝绝子」「狠狠爱了」「YYDS」"],
          ].map(([k, v], i) => (
            <div key={i}>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", marginBottom: 3 }}>{k}</div>
              <div style={{ color: "var(--text-secondary)" }}>{v}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="历史 ROI · 7d 滑窗" right={<Btn size="xs" kind="ghost">查看全部</Btn>}>
        <div style={{ padding: 12, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontSize: 11 }}>
          {[
            ["卧铺 POV", "↑3.1×", "d1"], ["站台早餐", "↑1.8×", "d2"], ["景观列车", "↑1.3×", "d1"],
            ["开箱包厢", "↑1.4×", "d1"], ["对比双城", "↑0.9×", "d2"], ["亲子家庭", "↓0.7×", "warning"],
          ].map(([k, v, d], i) => (
            <div key={i} style={{ padding: 8, background: "var(--bg-secondary)", borderRadius: 4,
              display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>{k}</span>
              <span style={{ fontFamily: "var(--font-mono)", color: `var(--${d}-fg)`, fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="已学到的事实 · 138 条" right={<Btn size="xs" kind="ghost">+ 教 agent 一件事</Btn>}>
        <div style={{ padding: 12, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-secondary)", lineHeight: 1.9 }}>
          <div>· 璐璐周一不开早会 (推迟到 10:30) · <span style={{ color: "var(--text-tertiary)" }}>学于 3w 前</span></div>
          <div>· 意铁 RV (Roma-Venezia) 卧铺是高 ROI 选题 · <span style={{ color: "var(--text-tertiary)" }}>学于 2w 前</span></div>
          <div>· 视频里出现票根特写 → 转化率 ↑1.4× · <span style={{ color: "var(--text-tertiary)" }}>学于 1w 前</span></div>
          <div>· 周二晚发布的「美铁」内容 ROI 最低 · <span style={{ color: "var(--text-tertiary)" }}>学于 5d 前</span></div>
          <div>· 璐璐审稿时常砍掉「过度形容词」 · <span style={{ color: "var(--text-tertiary)" }}>学于 3d 前</span></div>
        </div>
      </Section>
    </div>
  );
}

// ────────────────── Inbox ──────────────────
function InboxScreen() {
  const items = [
    { kind: "P0", title: "凌晨 3 点的阿尔卑斯卧铺 · 本周可立项 1 条",
      from: "D2.signals", t: "今 09:00", domain: "d2",
      body: "英铁同模板上周 +312% · 意铁库存有 14 条夜卧素材已就绪 · 营销日历命中 5/1 黄金周 T-3w · Fresh 8.7", read: false,
      ctas: ["立即进入选题", "查看依据", "推迟到明天"] },
    { kind: "回流", title: "+24h 数据回流 · 昨天发的 3 条已结算",
      from: "D6.publisher", t: "今 19:30", domain: "d6",
      body: "v_yesterday_a 抖音 47w / 小红书 2.1w / TikTok 11k · 平均 ↑1.2× · 1 条触发复盘 (流量低于预期)", read: false,
      ctas: ["查看复盘卡", "归因拆解"] },
    { kind: "升级", title: "缺 1 条卧铺正面机位 · 等你决策",
      from: "D4.recall", t: "今 17:42", domain: "d4",
      body: "脚本 sc_45s_pov_v3 段 ② 需要正面机位 · 库内 0 命中 · 3 个补救方案: ① 反位+台词覆盖 ② AIGC ③ 补采 (3 天)", read: false,
      ctas: ["查看 KP3 决策", "让 D4 自己定"] },
    { kind: "完成", title: "夜间补采清单已派发",
      from: "D4.recall", t: "今 02:14", domain: "d4",
      body: "12 条补采任务 · 已派给 3 个外包账号 · 预计 T-3 收齐", read: true, ctas: ["查看清单"] },
    { kind: "建议", title: "Orchestrator: 你连续 5 天 19:00 排程,要自动化吗?",
      from: "Orchestrator", t: "昨 22:00", domain: "warning",
      body: "我观察到 5/26-5/30 你都把发布排到 19:00/19:10/19:20 · 要我每天自动建排程,你只审核?", read: true,
      ctas: ["接受 · 创建 automation", "拒绝", "再观察一周"] },
    { kind: "完成", title: "周日复盘报告 · 已生成",
      from: "Orchestrator", t: "昨 09:00", domain: "warning",
      body: "本周 18 条发布 · 平均 ROI ↑1.4× · top 3 / bottom 3 / 5 个洞察", read: true, ctas: ["查看报告"] },
  ];

  return (
    <div>
      <div style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
        <Icon name="bell" size={18} color="var(--warning-fg)"/>
        <div>
          <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" }}>Inbox <span style={{ fontSize: 12, color: "var(--warning-fg)", fontFamily: "var(--font-mono)", marginLeft: 6 }}>3 未读</span></div>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 2 }}>agent 推给你的 5 类消息: P0 推送 / 回流 / 升级决策 / 完成 / 自荐</div>
        </div>
        <div style={{ flex: 1 }}/>
        <Btn size="sm" kind="ghost">全部已读</Btn>
      </div>

      <div className="tf-chip-row" style={{ marginBottom: 12 }}>
        <Chip on>全部 6</Chip><Chip>P0 1</Chip><Chip>回流 1</Chip><Chip>升级 1</Chip><Chip>完成 2</Chip><Chip>建议 1</Chip>
      </div>

      <div className="tf-vstack" style={{ gap: 8 }}>
        {items.map((it, i) => (
          <div key={i} className="tf-card" style={{ padding: 14, opacity: it.read ? 0.7 : 1,
            borderLeft: !it.read ? `2px solid var(--${it.domain}-line)` : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 3, fontFamily: "var(--font-mono)", fontWeight: 600,
                background: `var(--${it.domain}-bg)`, color: `var(--${it.domain}-fg)` }}>{it.kind}</span>
              <span style={{ fontWeight: 500, fontSize: 13 }}>{it.title}</span>
              {!it.read && <span style={{ width: 6, height: 6, borderRadius: "50%", background: `var(--${it.domain}-line)` }}/>}
              <div style={{ flex: 1 }}/>
              <span style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{it.from}</span>
              <span style={{ fontSize: 10, color: "var(--text-tertiary)" }}>· {it.t}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.55, marginBottom: 10 }}>{it.body}</div>
            <div style={{ display: "flex", gap: 6 }}>
              {it.ctas.map((c, j) => (
                <Btn key={j} size="sm" kind={j === 0 ? "primary" : "ghost"}>{c}</Btn>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

window.TeammatesScreen = TeammatesScreen;
window.AutomationScreen = AutomationScreen;
window.SkillsScreen = SkillsScreen;
window.InboxScreen = InboxScreen;
