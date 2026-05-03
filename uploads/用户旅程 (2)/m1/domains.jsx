// m1/domains.jsx · D2/D3/D5/D6 简版主页 + DomainShell 复用壳

function DomainShell({ active, title, sub, children }) {
  const [dark, setDark] = React.useState(false);
  return (
    <div className={"tf" + (dark ? " tf-dark" : "")} style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active={active}/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-primary)" }}>
          <div className="tf-domain-head">
            <div className="tf-vstack">
              <div className="tf-domain-title">{title}</div>
              <div className="tf-domain-sub">{sub}</div>
            </div>
            <div style={{ flex: 1 }}/>
            <button className="tf-icon-btn" onClick={() => setDark(!dark)}><Icon name={dark ? "sun" : "moon"} size={14}/></button>
          </div>
          <div style={{ flex: 1, overflow: "hidden" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

// === D2 选题池 ===
function D2Selection() {
  return (
    <DomainShell active="D2" title="D2 选题池 · 7 天滑窗" sub="38 候选 · 13 升温 · 5 待决策">
      <div style={{ padding: 24, display: "grid", gridTemplateColumns: "1fr 280px", gap: 16, height: "100%" }}>
        <div className="tf-card" style={{ padding: 16, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 10 }}>主题热度矩阵 · 横轴 7d · 纵轴 业务相关</div>
          <svg viewBox="0 0 600 320" style={{ width: "100%", flex: 1 }}>
            <line x1="40" y1="280" x2="580" y2="280" stroke="var(--border-secondary)" strokeWidth="0.5"/>
            <line x1="40" y1="20" x2="40" y2="280" stroke="var(--border-secondary)" strokeWidth="0.5"/>
            <line x1="380" y1="20" x2="380" y2="280" stroke="var(--warning-line)" strokeWidth="0.5" strokeDasharray="3 3"/>
            <text x="385" y="32" fontSize="9" fill="var(--warning-fg)">阈值 7.0</text>
            {[
              { x: 480, y: 60, r: 8, c: "var(--success-fg)", lbl: "意铁亲子" },
              { x: 440, y: 110, r: 7, c: "var(--success-fg)", lbl: "夜火车" },
              { x: 510, y: 170, r: 6, c: "var(--success-fg)" },
              { x: 400, y: 210, r: 5, c: "var(--warning-fg)" },
              { x: 350, y: 90, r: 5, c: "var(--text-tertiary)" },
              { x: 320, y: 150, r: 4, c: "var(--text-tertiary)" },
              { x: 280, y: 200, r: 4, c: "var(--text-tertiary)" },
              { x: 200, y: 130, r: 3, c: "var(--text-tertiary)" },
              { x: 150, y: 250, r: 2, c: "var(--text-tertiary)" },
            ].map((d, i) => (
              <g key={i}>
                <circle cx={d.x} cy={d.y} r={d.r} fill={d.c} fillOpacity={0.7}/>
                {d.lbl && <text x={d.x + d.r + 4} y={d.y + 3} fontSize="10" fill="var(--text-secondary)">{d.lbl}</text>}
              </g>
            ))}
          </svg>
        </div>
        <div className="tf-vstack" style={{ gap: 8, overflow: "auto" }}>
          <div style={{ fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase" }}>5 待决策</div>
          {[
            { t: "意铁亲子日记 · 6 岁视角", h: 8.7, p0: true },
            { t: "夜火车窗外延时", h: 8.2 },
            { t: "卧铺早餐对比 4 国", h: 7.8 },
            { t: "Eurail 7 国通票实测", h: 7.5 },
            { t: "意大利小镇站台拼图", h: 7.2 },
          ].map((x, i) => (
            <div key={i} className="tf-card" style={{ padding: 10 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 500, flex: 1 }}>{x.t}</span>
                {x.p0 && <Badge kind="warning">P0</Badge>}
              </div>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>热度 {x.h}</div>
              <div style={{ marginTop: 6, display: "flex", gap: 4 }}>
                <Btn size="sm">通过 → D3</Btn>
                <Btn size="sm" kind="ghost">缓</Btn>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DomainShell>
  );
}

// === D3 脚本工坊 ===
function D3Workshop() {
  return (
    <DomainShell active="D3" title="D3 脚本工坊 · t_002" sub="4 段 · 5 维 7.6 · 进行中">
      <div style={{ padding: 24, display: "grid", gridTemplateColumns: "1fr 300px", gap: 16, height: "100%" }}>
        <div className="tf-vstack" style={{ gap: 10, overflow: "auto" }}>
          {[
            { id: "S1", t: "0-3s 钩子", body: "凌晨 3 点,我醒了 ——", refs: ["hk_023"] },
            { id: "S2", t: "3-15s 反差", body: "窗外是阿尔卑斯山脉的轮廓,而我花了 ¥2400 睡了 8 小时。", refs: ["v_8023"] },
            { id: "S3", t: "15-30s 故事", body: "6 岁的女儿第一次见到雪山,她说想跳下去。", refs: ["缺 v_xxxx"] },
            { id: "S4", t: "30-45s CTA", body: "评论区告诉我,你最想睡哪一段路。", refs: ["hk_007"] },
          ].map(s => (
            <div key={s.id} className="tf-card" style={{ padding: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <Badge kind="neutral">{s.id}</Badge>
                <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{s.t}</span>
                <div style={{ flex: 1 }}/>
                <Btn size="sm" kind="ghost">改</Btn>
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.55, marginBottom: 8 }}>{s.body}</div>
              <div style={{ display: "flex", gap: 4 }}>
                {s.refs.map(r => (
                  <Badge key={r} kind={r.startsWith("缺") ? "warning" : "neutral"} style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}>{r}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="tf-vstack" style={{ gap: 10 }}>
          <div className="tf-card" style={{ padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 10 }}>5 维评分</div>
            {[
              { k: "钩子", v: 8.2 }, { k: "结构", v: 7.8 }, { k: "节奏", v: 8.5 },
              { k: "信息", v: 7.5 }, { k: "情感", v: 8.0 },
            ].map(d => (
              <div key={d.k} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: "var(--text-secondary)", width: 32 }}>{d.k}</span>
                <div style={{ flex: 1, height: 5, background: "var(--bg-secondary)", borderRadius: 3 }}>
                  <div style={{ width: (d.v * 10) + "%", height: "100%", background: "var(--success-line)", borderRadius: 3 }}/>
                </div>
                <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", width: 26, textAlign: "right" }}>{d.v}</span>
              </div>
            ))}
            <div style={{ marginTop: 8, paddingTop: 8, borderTop: "0.5px solid var(--border-tertiary)", display: "flex", justifyContent: "space-between", fontSize: 12 }}>
              <span style={{ color: "var(--text-tertiary)" }}>综合</span>
              <span style={{ fontFamily: "var(--font-mono)", fontWeight: 500, color: "var(--success-fg)" }}>7.6 / 10</span>
            </div>
          </div>
          <div className="tf-card-flat" style={{ padding: 12, fontSize: 11, color: "var(--text-secondary)", lineHeight: 1.55 }}>
            <div style={{ fontWeight: 500, marginBottom: 4, color: "var(--text-primary)" }}>建议</div>
            S3 故事段缺亲子镜位 — 送 D4 召回会触发 KP3 决策。
          </div>
          <Btn kind="primary">送 D4 选素材</Btn>
        </div>
      </div>
    </DomainShell>
  );
}

// === D5 剪辑 ===
function D5Edit() {
  return (
    <DomainShell active="D5" title="D5 剪辑 · t_002" sub="4 段 · 00:42 · 字幕已对齐">
      <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
        <div className="tf-card" style={{ padding: 16, display: "flex", gap: 16 }}>
          <div style={{ width: 200, aspectRatio: "9/16", background: "linear-gradient(135deg,#1a3050,#9ab8d8)", borderRadius: 6, position: "relative", flexShrink: 0 }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 20, background: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="play" size={14}/>
              </div>
            </div>
            <div style={{ position: "absolute", bottom: 8, left: 8, right: 8, fontSize: 11, color: "white", fontWeight: 500, textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}>凌晨 3 点,我醒了 ——</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 10 }}>预览 · t_002.draft.v0</div>
            <div className="tf-vstack" style={{ gap: 6, fontSize: 11 }}>
              <D5Row k="时长" v="00:42 / 目标 00:45"/>
              <D5Row k="字幕" v={<><Badge kind="success">已对齐</Badge> 4 段 · whisper-large-v3</>}/>
              <D5Row k="封面" v={<><Badge kind="warning">3 候选</Badge> 待选</>}/>
              <D5Row k="BGM" v="未选 · D5 推荐 3 首"/>
            </div>
          </div>
        </div>
        <div className="tf-card" style={{ padding: 14 }}>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", marginBottom: 8 }}>时间线</div>
          <div style={{ display: "flex", height: 48, borderRadius: 4, overflow: "hidden" }}>
            {[
              { id: "S1", w: 7, c: "var(--d1-line)", t: "钩子" },
              { id: "S2", w: 28, c: "var(--d4-line)", t: "反差" },
              { id: "S3", w: 33, c: "var(--d3-line)", t: "故事" },
              { id: "S4", w: 32, c: "var(--success-line)", t: "CTA" },
            ].map(seg => (
              <div key={seg.id} style={{ width: seg.w + "%", background: seg.c, opacity: 0.85, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 11, fontWeight: 500, borderRight: "1px solid var(--bg-primary)" }}>
                {seg.id} · {seg.t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DomainShell>
  );
}

function D5Row({ k, v }) {
  return <div style={{ display: "flex", gap: 10 }}><span style={{ color: "var(--text-tertiary)", width: 32 }}>{k}</span><span style={{ flex: 1, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6 }}>{v}</span></div>;
}

// === D6 发布 ===
function D6Publish() {
  return (
    <DomainShell active="D6" title="D6 发布 · 24h" sub="今日 3 已发 · 1 爆款回流 D2">
      <div style={{ padding: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, height: "100%" }}>
        <div className="tf-card" style={{ padding: 16, overflow: "auto" }}>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", marginBottom: 10 }}>排期 · 本周</div>
          {[
            { d: "周三 09:30", t: "意铁亲子日记 · 6 岁视角", st: "已发", up: "↑3.1×" },
            { d: "周三 18:00", t: "夜火车窗外延时", st: "已发" },
            { d: "周四 09:30", t: "卧铺早餐对比 4 国", st: "排期" },
            { d: "周五 09:30", t: "Eurail 7 国通票", st: "草稿" },
          ].map((x, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "0.5px solid var(--border-tertiary)" }}>
              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-tertiary)", width: 80 }}>{x.d}</span>
              <span style={{ flex: 1, fontSize: 12 }}>{x.t}</span>
              <Badge kind={x.st === "已发" ? "success" : x.st === "排期" ? "info" : "neutral"}>{x.st}</Badge>
              {x.up && <span style={{ fontSize: 11, color: "var(--success-fg)", fontFamily: "var(--font-mono)" }}>{x.up}</span>}
            </div>
          ))}
        </div>
        <div className="tf-card" style={{ padding: 16 }}>
          <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", marginBottom: 10 }}>24h 数据回流</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10, marginBottom: 14 }}>
            {[
              { k: "曝光", v: "82.3万", up: "+24%" },
              { k: "完播", v: "78%", up: "+16pp" },
              { k: "互动", v: "1.2%", up: "+0.4pp" },
              { k: "新增粉", v: "+3,418", up: "+2.1×" },
            ].map(m => (
              <div key={m.k} className="tf-card-flat" style={{ padding: 10 }}>
                <div style={{ fontSize: 10, color: "var(--text-tertiary)" }}>{m.k}</div>
                <div style={{ fontSize: 17, fontWeight: 500, fontFamily: "var(--font-mono)" }}>{m.v}</div>
                <div style={{ fontSize: 10, color: "var(--success-fg)", fontFamily: "var(--font-mono)" }}>{m.up}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 11, color: "var(--text-secondary)", padding: 10, background: "var(--info-bg)", borderRadius: 6, lineHeight: 1.55 }}>
            <strong style={{ color: "var(--info-fg)" }}>已回流 D2:</strong> 钩子 hk_023「凌晨时段」升级 A → S · 已自动建议给 3 条同业务线在排选题。
          </div>
        </div>
      </div>
    </DomainShell>
  );
}

window.D2Selection = D2Selection;
window.D3Workshop = D3Workshop;
window.D5Edit = D5Edit;
window.D6Publish = D6Publish;
window.DomainShell = DomainShell;
