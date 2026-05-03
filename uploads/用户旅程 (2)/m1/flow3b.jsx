// m1/flow3b.jsx · F3-S5/S6 补采清单 + 选 C 后

function SupplementList() {
  return (
    <div className="tf" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active="D4"/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-primary)" }}>
          <div className="tf-domain-head">
            <div className="tf-vstack">
              <div style={{ fontSize: 11, color: "var(--text-tertiary)", display: "flex", alignItems: "center", gap: 4 }}>
                <span>D4 素材库</span>
                <Icon name="chevron-r" size={10}/>
                <span>补采任务 · sup_417</span>
              </div>
              <div className="tf-domain-title">补采进行中 · 6/6 镜位 · ETA 18h</div>
            </div>
            <div style={{ flex: 1 }}/>
            <Badge kind="info" style={{ display: "flex", alignItems: "center", gap: 4 }}><span className="tf-pulse-dot"/>D4 后台跑</Badge>
            <Btn size="sm" kind="ghost">取消任务</Btn>
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: 24, display: "grid", gridTemplateColumns: "1fr 360px", gap: 20 }}>
            {/* 6 supplement items */}
            <div className="tf-vstack" style={{ gap: 10 }}>
              <div style={{ fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>6 个补采镜位 · 按优先级</div>
              {[
                { i: 1, t: "亲子 6 岁女孩车厢侧脸 · 暖光", st: "采集中", who: "@意铁亲子日记", eta: "6h", prog: 0.4 },
                { i: 2, t: "亲子 6 岁男孩窗外手指比划 · 阿尔卑斯", st: "采集中", who: "@米兰小日子", eta: "8h", prog: 0.25 },
                { i: 3, t: "亲子 8 岁双胞胎卧铺早餐 · 自然光", st: "排队", who: "未派单", eta: "12h", prog: 0 },
                { i: 4, t: "亲子全家手拉手过站台 · 黄昏", st: "排队", who: "未派单", eta: "12h", prog: 0 },
                { i: 5, t: "父母牵孩子看车次牌 · 中央站", st: "排队", who: "未派单", eta: "18h", prog: 0 },
                { i: 6, t: "孩子第一次进卧铺包厢 · 反应", st: "排队", who: "未派单", eta: "18h", prog: 0 },
              ].map(s => (
                <div key={s.i} className="tf-card" style={{ padding: 12, display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ width: 28, height: 28, flexShrink: 0, borderRadius: 4, background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)" }}>{s.i}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 500 }}>{s.t}</div>
                    <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 2, display: "flex", gap: 8 }}>
                      <span>{s.who}</span>
                      <span>·</span>
                      <span>ETA {s.eta}</span>
                    </div>
                    {s.prog > 0 && (
                      <div style={{ marginTop: 6, height: 4, background: "var(--bg-secondary)", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ width: (s.prog * 100) + "%", height: "100%", background: "var(--info-line)" }}/>
                      </div>
                    )}
                  </div>
                  <Badge kind={s.st === "采集中" ? "info" : "neutral"}>{s.st}</Badge>
                </div>
              ))}
            </div>
            {/* Right: cost + ROI sidebar */}
            <div className="tf-vstack" style={{ gap: 14 }}>
              <div className="tf-card-flat" style={{ padding: 16 }}>
                <div style={{ fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>成本</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "var(--text-tertiary)" }}>预算</span><span style={{ fontFamily: "var(--font-mono)" }}>¥120.00</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "var(--text-tertiary)" }}>已用</span><span style={{ fontFamily: "var(--font-mono)" }}>¥36.00</span></div>
                  <div style={{ height: 4, background: "var(--bg-primary)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ width: "30%", height: "100%", background: "var(--success-line)" }}/>
                  </div>
                </div>
              </div>
              <div className="tf-card-flat" style={{ padding: 16 }}>
                <div style={{ fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>ROI 预估</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 8 }}>
                  <span style={{ fontSize: 22, fontWeight: 500, fontFamily: "var(--font-mono)", color: "var(--success-fg)" }}>1.1×</span>
                  <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>· 30 天可复用</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--text-secondary)", lineHeight: 1.55 }}>
                  类目「亲子」未来 30 天预估生成 4 条脚本 · 这次补采可摊销
                </div>
              </div>
              <div className="tf-push-p0" style={{ padding: 14 }}>
                <div className="tf-push-tag">提示</div>
                <div style={{ flex: 1, fontSize: 12, color: "var(--warning-fg)", lineHeight: 1.55 }}>
                  补采完成会推 P1,你不需要等这里 — 去做 D5 剪辑或 D6 发布吧。
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PostDecisionC() {
  return (
    <div className="tf" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <Topbar/>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <Sidebar active="D3"/>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-primary)" }}>
          <div className="tf-domain-head">
            <div className="tf-vstack">
              <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>D3 脚本 · 来自 KP3 决策 · 选 C 改 4 段</div>
              <div className="tf-domain-title">脚本已重生成 · 4 段版本</div>
            </div>
            <div style={{ flex: 1 }}/>
            <Btn size="sm" kind="ghost">看决策日志</Btn>
            <Btn size="sm" kind="primary" iconRight={<Icon name="arrow-ur" size={11}/>}>送 D5 剪辑</Btn>
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: 24, display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
            {/* Script segments */}
            <div className="tf-vstack" style={{ gap: 12 }}>
              {[
                { id: "S1", t: "0-3s 钩子", body: "凌晨 3 点,我醒了 ——", before: "凌晨 3 点,我醒了 ——" },
                { id: "S2", t: "3-15s 反差", body: "窗外是阿尔卑斯山脉的轮廓,而我花了 200 欧 8 小时", before: "窗外是阿尔卑斯山脉的轮廓,而我花了 200 欧 8 小时" },
                { id: "S3", t: "15-30s CTA", body: "评论区告诉我,你最想睡哪一段路", before: null, removed: true, oldId: "S3 → S4" },
                { id: "S4", t: "30-40s 结", body: "凌晨 4 点 · 米兰中央站到了", before: "凌晨 4 点 · 米兰中央站到了", oldId: "S5 → S4" },
              ].map((s, i) => (
                <div key={i} className="tf-card" style={{ padding: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <Badge kind="neutral" style={{ fontFamily: "var(--font-mono)" }}>{s.id}</Badge>
                    <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{s.t}</span>
                    {s.oldId && <Badge kind="info" style={{ fontFamily: "var(--font-mono)", fontSize: 9 }}>{s.oldId}</Badge>}
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.55, color: "var(--text-primary)" }}>{s.body}</div>
                </div>
              ))}
              {/* removed S3 indicator */}
              <div style={{ padding: 12, borderRadius: 6, border: "0.5px dashed var(--warning-line)", background: "var(--warning-bg)", display: "flex", alignItems: "center", gap: 10 }}>
                <Icon name="x" size={12} color="var(--warning-fg)"/>
                <div style={{ flex: 1, fontSize: 11, color: "var(--warning-fg)", lineHeight: 1.5 }}>
                  <div style={{ fontWeight: 500 }}>原 S3「6 岁女儿在窗边」已删除</div>
                  <div style={{ opacity: 0.85 }}>因 KP3 决策 · 你选了 C(改脚本)· 完播率 -8% · 已记录到学习记忆</div>
                </div>
                <Btn size="sm" kind="ghost">回滚</Btn>
              </div>
            </div>
            {/* Right: 5-dim score (after) */}
            <div className="tf-vstack" style={{ gap: 14 }}>
              <div className="tf-card" style={{ padding: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>5 维评分 · 改后</div>
                {[
                  { k: "钩子", before: 8.2, after: 8.2 },
                  { k: "结构", before: 7.8, after: 7.0 },
                  { k: "节奏", before: 8.5, after: 8.6 },
                  { k: "信息", before: 7.5, after: 7.2 },
                  { k: "情感", before: 8.0, after: 6.4 },
                ].map(s => {
                  const delta = s.after - s.before;
                  return (
                    <div key={s.k} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                      <span style={{ fontSize: 11, color: "var(--text-secondary)", width: 32 }}>{s.k}</span>
                      <span style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)", width: 32, textAlign: "right" }}>{s.before}</span>
                      <Icon name="arrow-r" size={10} color="var(--text-tertiary)"/>
                      <span style={{ fontSize: 12, fontWeight: 500, fontFamily: "var(--font-mono)", width: 32, textAlign: "right" }}>{s.after}</span>
                      <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: delta >= 0 ? "var(--success-fg)" : "var(--warning-fg)", width: 36, textAlign: "right" }}>
                        {delta >= 0 ? "+" : ""}{delta.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="tf-card-flat" style={{ padding: 14 }}>
                <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 6 }}>已记到学习记忆</div>
                <div style={{ fontSize: 11, color: "var(--text-secondary)", lineHeight: 1.55 }}>
                  「璐璐在 S3 镜位缺口时倾向选 C 改脚本」 — 下次会优先把 C 选项放第一位。
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

window.SupplementList = SupplementList;
window.PostDecisionC = PostDecisionC;
