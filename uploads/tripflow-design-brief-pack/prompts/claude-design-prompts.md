# Claude Design Prompt Pack · TripFlow

> **专门给 Claude Design 用的 prompt 集合**(不是给通用 Claude 的)。每个 prompt 自带产品上下文、屏幕清单、跳转关系,**复制粘贴就能跑**,目标是产出 Figma-style 多屏可交互原型,平铺在画布上 + 屏间箭头跳转 + 真可点击。
>
> 跟 `design-prompt-cookbook.md` 的区别:那一份输出 HTML 文件,这一份输出 Claude Design 的 interactive prototype。**两份按你的工具选用**,不要混。

---

## 怎么用 · 3 步

### Step 1 · 开新会话,贴 BASE CONTEXT

每次新对话第一条消息,贴 **§ BASE CONTEXT**(下面那一大段)。这是产品定位 + 视觉规范的"内核",所有后续 prompt 都依赖它。

### Step 2 · 跟一句

```
读完上面的上下文,确认你理解了 TripFlow 的产品定位和设计原则后,
告诉我你准备好了。我接下来会让你做具体的原型任务。
```

让它先消化、确认,再给具体任务,质量明显更好。

### Step 3 · 贴具体 PROMPT

从 § P1-P10 中挑一个,贴进去。Claude Design 会平铺出多屏画板 + 跳转箭头。

### Step 4 · 看效果 → 用 § ITERATION 纠偏

第一版基本不会全对,用 **§ ITERATION** 里的纠偏话术追加,**不要重新贴整个上下文**(浪费 token)。

---

## 推荐做的顺序(按 M1 优先级)

| 优先级 | Prompt | 说明 |
|---|---|---|
| 🔴 P0 | P1 D1 + I1.2 仿写候选 | M1 必做,验证整套范式 |
| 🔴 P0 | P2 KP6 透明日志抽屉 | 跨域底座,先做最划算 |
| 🟡 P1 | P3 D2 选题 + KP2 卡片 | 主流程入口 |
| 🟡 P1 | P5 D4 + KP3 缺口决策 | 决策点模式的最佳示范 |
| 🟡 P1 | P4 端到端动线 | 跨域流转视觉验证 |
| 🟢 P2 | P6 / P7 / P8 | D3 / D5 / D6 主页 |
| 🟢 P2 | P9 命令面板 | Pull 入口 |
| 🟢 P2 | P10 组件原子库 | 沉淀 design system |

---

## § BASE CONTEXT(每次会话第一条贴这个)

```
You're a senior product designer specializing in Agent-first workbench
products like Linear, Cursor, and Raycast. We're designing TripFlow.

═══ PRODUCT ═══
TripFlow is an Agent workbench for content operations (内容运营). The user
is "璐璐" — a content operator at a travel media company. Her workday spans
6 SubAgents: capture viral videos / find topics / write scripts / find
materials / edit videos / publish to platforms.

═══ THE PARADIGM (CRITICAL) ═══
TripFlow is NOT a chatbot, NOT a tool palette, NOT a Notion clone. It's an
"Agent-first workbench" with three interaction priorities:
  P0 · PUSH      Agent proactively delivers signals/decisions to the user
  P1 · DECISION  When Agent can't decide, user picks via 3-choice card
  P2 · PULL      User initiates via ⌘K command palette (last resort)

Every screen must have AT LEAST one PUSH anchor (banner / notification dot /
right-corner bubble) and a transparent agent log drawer accessible via ⌘\.

═══ VISUAL LANGUAGE ═══
Reference: Linear, Cursor, Raycast (dense, neutral, professional, dark-mode-
friendly). NOT like: Notion (too soft), Slack (too colorful), Figma (too
tool-y), ChatGPT (too chat-centric).

Style rules:
- 0.5px borders (not 1px or 2px), no shadows, no gradients, no glassmorphism
- 6/8/12px corner radius (not 16px+, not full-rounded except avatars)
- Font weights: only 400 and 500 (no 600/700)
- Font sizes: only 11/12/14/18/22 (no 13/15/16/20)
- Spacing: 4/8/12/16/24/32 multiples of 4
- High info density — Linear-tight, not Notion-airy
- NO ✨ / 🤖 / 🎉 emojis or "AI sparkle" decorations
- Sentence case everywhere, never Title Case or ALL CAPS

═══ COLORS ═══
Neutral foundation (90% of UI):
- bg: white / #F7F7F5 / #F0EFEB (light)  ·  #0A0A0A / #161616 / #1F1F1F (dark)
- text: #1A1A1A / #5F5E5A / #888780 (light)  ·  #EFEFEC / #9C9A92 / #6B6A65 (dark)
- borders: rgba(0,0,0,0.08) at 0.5px

Status colors (5%, semantic only):
- info: #E6F1FB bg / #0C447C text
- success: #EAF3DE bg / #27500A text
- warning: #FAEEDA bg / #633806 text  ← Push P0 uses warning (amber, not red)
- danger: #FCEBEB bg / #791F1F text

Domain colors (5%, only on sidebar/badges/log prefixes):
- D1 viral: Coral #D85A30
- D2 topic: Purple #7F77DD
- D3 script: Teal #1D9E75
- D4 material: Amber #BA7517
- D5 edit: Blue #378ADD
- D6 publish: Pink #D4537E

═══ GLOBAL LAYOUT (every screen uses this skeleton) ═══
┌─ TopBar 48px ── [Logo TripFlow] [BizLine chip] ............ [⌘K] [🔔] [Avatar]
├─ Sidebar 88px (collapsed) / 220px (expanded) ── 6 domain items D1-D6
├─ MainArea (flex-1, max-width 1280px) ── domain-specific content
└─ RightDrawer 480px (toggleable via ⌘\) ── transparent agent log

═══ COPY TONE ═══
Like a senior colleague's professional briefing, never like an AI assistant.
- ✅ "昨天那条 TK ↑3.1× · 我已起草 3 条延伸"
- ❌ "🎉 Great news! Your video went viral! Click to see AI suggestions!"
- ✅ "实时源延迟 · 已用 14 天范围"
- ❌ "抓取失败,请重试"

═══ ANTI-PATTERNS (auto-fail) ═══
NEVER produce:
- Chat-only interfaces or chatbot-style screens
- Form-filling interfaces requiring users to specify everything
- "Error, please retry" dead-end screens
- Decorative AI icons (✨ 🤖 🎉)
- Title Case headers
- Box shadows, gradients, glassmorphism
- 13/15/16/20px font sizes
- Full-rounded buttons (except avatars)
- Light mode only (always design dark mode in parallel)

When you understand all of the above, reply: "Got it. Ready for the prototype task."
```

---

## § P1 · D1 爆款抓取 + I1.2 仿写候选(M1 必做 🔴)

```
Build an INTERACTIVE PROTOTYPE for TripFlow's D1 (Viral Capture) domain.
This is the M1 milestone — produce 5 screens laid out left-to-right on
the canvas with arrows showing transitions. Every button must be truly
clickable, not visual placeholders.

═══ SCREENS (5 total) ═══

SCREEN 1 · D1 Main Dashboard
- TopBar with TripFlow logo, biz-line chip "意铁", ⌘K, notification 🔔, avatar
- Sidebar: 6 domains, D1 active (coral accent)
- DomainHeader: "D1 爆款抓取 · 142 新" + filter chips [7d] [14d] [30d] / [意铁] [英铁]
- Push P0 banner (amber background, 64px tall):
  "今日 3 条最值得看 · 1. 阿尔卑斯夜卧 q 8.7 · 2. 米兰中央站 q 8.4 · 3. 5 欧穿越 q 8.2"
  Right side button "全部看 ↗"
- 9-card grid (3×3) of viral video cards, each 220×260:
  [thumbnail 16:9] [q-score badge + biz badge] [title 2 lines] [@creator · 24h ↑3.2x]
  Hover state shows 3 buttons: [写仿写] [归因] [打标]

SCREEN 2 · I1.2 Rewrite Candidates (clicking [写仿写] on any card OR pasting URL)
- Same TopBar + Sidebar
- Top: InputBar showing pasted URL + auto-trigger label "已自动抓取"
- SourceVideoCard horizontal: thumbnail 192×108 + title + creator + q-score 8.7
- q-score hover popover (show this state in a 2nd version of this screen):
  "完播率 78% · 互动 1.2% · ↑3.1x · 意铁亲子 75% 算高,基线 62%"
- 3 RewriteCandidate cards horizontal:
  Card 1: q 8.2 + hook preview + script excerpt (collapsed) + [复制] [→ D3]
  Card 2: q 7.9 + ...
  Card 3: q 7.5 + ...
- Right drawer: transparent agent log (collapsed initially, can be opened)

SCREEN 3 · q-score breakdown popover (state variant of Screen 2)
- Same as Screen 2 but with the q-score popover EXPANDED, showing the
  4-dimension breakdown with mini bar chart and threshold annotations.

SCREEN 4 · I1.6 Single Attribution (clicking [归因] on any card)
- Split layout: video player on left (60%), attribution panel on right (40%)
- Attribution panel:
  · Time-bound segments: 0-3s "钩子类型:数据" / 3-15s "悬念释放" /
    15-30s "情感共鸣点" / 30-45s "CTA 强化"
  · "为什么火" summary: "5 欧的反差 + 阿尔卑斯锚点 + 凌晨 3 点的稀缺时段"
  · 3 recommended actions:
    ① 同主题反向(山顶日出)→ q 估 7.8
    ② 跨业务线(英铁夜卧) → q 估 8.1
    ③ 时长变换(15s 短版) → q 估 7.5
  · Bottom buttons: [→ 写仿写] [→ 加入钩子库]

SCREEN 5 · D1 Empty State (variant of Screen 1)
- Same skeleton as Screen 1, but main area shows:
  "今天还没抓到爆款 · 通常 09:00 后刷新"
  + small icon + 3 chips: [手动触发抓取] [看历史] [切到 D2 选题]
- Demonstrates that empty states are NEVER blank — they always offer paths.

═══ TRANSITIONS (clickable arrows on canvas) ═══
- Screen 1 → Screen 2: clicking any card's [写仿写] button OR pasting URL
- Screen 2 → Screen 3: hover on q-score badge
- Screen 1 → Screen 4: clicking any card's [归因] button
- Screen 4 → Screen 2: clicking [→ 写仿写] action
- Screen 5 ↔ Screen 1: state toggle (no real transition, just demo)

═══ LAYOUT ON CANVAS ═══
Place all 5 screens in a row left-to-right. Draw labeled arrows between them
showing the transitions above. Title each screen at the top with its name.

═══ STYLE ═══
Strictly follow BASE CONTEXT visual rules. Domain color for D1 is Coral #D85A30
— use it sparingly: only on sidebar active state, log prefix "act/D1", and
maybe on q-score badge accents. Push banner uses warning amber, NOT red.

Output the full interactive prototype with both light and dark mode versions
if your tooling supports it.
```

---

## § P2 · KP6 透明日志抽屉(跨域底座 🔴)

```
Build an INTERACTIVE PROTOTYPE of TripFlow's transparent agent log drawer
(KP6). This is a global component used across all 6 domains. Critical to
the "Agent not blackbox" principle.

═══ SCREENS (4 total) ═══

SCREEN 1 · Drawer Closed (default state)
- Standard TripFlow main canvas (any domain background, e.g. D2 topic page)
- Bottom-right corner: small triangle/chevron indicator showing "log available"
- Demonstrates the drawer is hidden but accessible

SCREEN 2 · Drawer Open · Live Streaming State
- Right-side drawer slides in, 480px wide, full height
- Sticky header:
  "Session s_abc123 · Intent: C2.1 (写脚本组合)"
  Progress bar: ●perceive ●reason ●act ◐observe ○audit ○emit
- Scrollable log body, monospace 11px, lines streaming top-to-bottom:
  09:08:02 · perceive · user_input "写一条 45s 意铁亲子"
  09:08:02 · reason · intent_extract C2.1 (confidence 0.94)
  09:08:02 · reason · slot_fill biz=it length=45 audience=family
  09:08:03 · act/D2 · get_topic_context ↳ topic_t002
  09:08:03 · act/D3 · knowledge_search wiki/scripts/45s_pov.md ↳ 5 hits
  09:08:03 · act/D3 · get_hooks wiki/hooks/it_family.md ↳ hk_023 (8.7) ●
  09:08:04 · observe · plan: use 45s_pov template + hook hk_023
  09:09:38 · observe · llm_complete 1124tok ● [ETA done]
  09:09:39 · audit · audit_script ✓ pass
  09:09:39 · emit · Script ✓ sc_45s_pov_v3 → D3
- Each line color-coded by stage:
  · perceive (text-tertiary gray)
  · reason (info blue)
  · act/D2 (purple), act/D3 (teal) — domain colors as prefix
  · observe (text-secondary)
  · audit (success green or danger red)
  · emit (success green)
- Bottom: command input "⌘K to send a message"

SCREEN 3 · Drawer Open · Expanded Line State (variant of Screen 2)
- One log line is clicked open, showing JSON payload below it:
  {
    "tool": "get_hooks",
    "input": { "biz": "it", "audience": "family", "k": 5 },
    "output": [{ "id": "hk_023", "score": 8.7, ... }, ...]
  }
- Other lines remain collapsed
- Demonstrates "transparent ≠ overwhelming"

SCREEN 4 · Drawer Open · Audit Warn / Degradation State
- Same drawer, but log shows a degradation event:
  09:11:02 · act/D4 · detect_gaps ⚠ 硬缺口 23-25s
  09:11:02 · audit · gap_threshold breach (0.42 < 0.6)
  09:11:03 · ◐ waiting for user decision...
- Below the active session, a top-banner-style notification in the drawer:
  "Decision required → see GapModal in main area"
- This screen demonstrates how the drawer signals when user input is needed

═══ TRANSITIONS ═══
- Screen 1 → Screen 2: click bottom-right indicator OR press ⌘\
- Screen 2 → Screen 3: click any log line's expand arrow
- Screen 2 → Screen 4: time progression (Agent encounters issue)
- All screens have Esc/⌘\ to close back to Screen 1

═══ STYLE ═══
- Drawer uses bg-primary with 0.5px left border
- Log lines: JetBrains Mono 11px, line-height 1.7
- Stage prefix tags: 4px×6px padding, radius-sm, color per stage
- Streaming animation: 200-500ms delay per line (use staggered fade-in)
- Long-running tasks have pulsing ● indicator and ETA hint
- Background overlay: NONE (this drawer doesn't overlay, it's docked right)

Place all 4 screens left-to-right. Title each with its state name. The
drawer must look like a real working terminal-meets-finder, not a chat.
```

---

## § P3 · D2 选题洞察 + KP2 选题卡详情

```
Build an INTERACTIVE PROTOTYPE for TripFlow's D2 (Topic Insight) domain.

═══ SCREENS (4 total) ═══

SCREEN 1 · D2 Main · Topic Grid
- Standard skeleton, D2 active in sidebar (purple #7F77DD accent)
- DomainHeader: "D2 选题洞察 · 本周 6 张" + chips [本周][本月][按业务线] + view toggle [grid][calendar]
- SignalsRow: 4 metric cards horizontal:
  · 选题热度 ↑12  hover "比上周 +23%"
  · 关键词上升 3
  · 营销日历 5/1
  · 博主新发 8
- TopicGrid 3×2 (6 cards):
  Card 1 (P0 highlighted, purple 2px border):
    [Fresh 8.7] [P0 badge] t_002
    Title: "凌晨 3 点的阿尔卑斯卧铺"
    WHY: "D1 仿写候选 + 3 条爆款 + 仅小红书 1 篇" [data source ↗]
    Hook suggestion: "5 欧睡在欧洲屋脊上" (data type · ROI 1.4x)
    Buttons: [深度调研] [写脚本 →]
  Cards 2-6: similar but lower fresh-score, no P0 badge

SCREEN 2 · KP2 Topic Detail (clicking any card)
- Replaces main area (not new route, expanded view)
- Back button "← 返回 D2"
- Title bar: "选题 t_002 · 凌晨 3 点的阿尔卑斯卧铺"
- 4-dimension attribution expanded:
  ① 选题热度 8.5/10  来源:raw/viral_videos 7d 聚类 · 12 条相似 [查看相似爆款 ↗]
  ② 上升关键词 9.2/10  "夜卧""阿尔卑斯" 7d 搜索量 ↑400% [查看趋势图 ↗]
  ③ 历史查重 通过  该业务线近 90d 无相同选题
  ④ 营销日历 5/1 黄金周  提前 3 周窗口 [日历对照 ↗]
- 5 hook suggestions list with type tags:
  ① "5 欧睡在欧洲屋脊上" (数据型 · ROI 1.4x)
  ② "凌晨 3 点的窗外是这样" (悬念型 · ROI 1.2x)
  ③ "你以为头等舱,其实只要 5 欧" (反差型 · ROI 1.3x)
  ④ "我妈第一次坐欧洲夜卧" (故事型 · ROI 1.0x)
  ⑤ "省钱党看过来" (共鸣型 · ROI 0.9x)
- Bottom: [→ 写脚本(主按钮)] [→ 写仿写] [收藏]

SCREEN 3 · D2 Calendar View (toggle from Screen 1)
- Same skeleton, calendar view replacing grid
- Month calendar showing topic candidates plotted on dates
- 5/1 黄金周 highlighted with 3-week pre-window indicator
- Click a date to filter topics for that timeframe

SCREEN 4 · I2.7 Cross-bizline Migration Wizard
- Modal-style overlay, 800px wide
- Title: "把'苏格兰夜火车'从 [英铁] 迁到 [意铁]"
- Diff View 2-column:
  Left "英铁原版" | Right "意铁迁移版"
  · Title: 苏格兰夜火车 | 阿尔卑斯夜卧 ⬅ auto-replaced (green highlight)
  · Route: 伦敦→爱丁堡 | 米兰→维也纳 ⬅ auto-replaced
  · Price: £140 | €130 ⬅ auto-replaced
  · Cultural anchors:
    哈利波特 ⚠ red highlight | ⚠ NEEDS HUMAN REPLACEMENT
    威士忌 ⚠ | ⚠ NEEDS HUMAN REPLACEMENT
- Checklist below:
  ☑ Route replaced  ☑ Price updated
  ☐ Cultural anchor 1 (哈利波特 → ?) [Suggest: 罗密欧朱丽叶]
  ☐ Cultural anchor 2 (威士忌 → ?) [Suggest: 格拉帕酒]
- Bottom: [完成迁移 → D3] [跳过 · 标记待补]

═══ TRANSITIONS ═══
- Screen 1 → Screen 2: click any topic card
- Screen 2 → Screen 1: click "← 返回 D2"
- Screen 1 ↔ Screen 3: click [grid]/[calendar] view toggle
- Screen 1 / 2 → Screen 4: click [迁移] in I2.7 menu (small button somewhere)
- Screen 4 → D3 (mention only): click [完成迁移 → D3]

Place screens left-to-right with arrows. Use D2's Purple #7F77DD as the
accent color for sidebar active and badge highlights.
```

---

## § P4 · 端到端动线 · D2 → D3 → D4 → D5 → D6(完整一天 🟡)

```
Build an INTERACTIVE PROTOTYPE showing the END-TO-END USER FLOW of 璐璐's
typical workday — from morning briefing at 09:00 to publishing at 19:00.
This is THE flow that proves TripFlow's value. 8 screens horizontal,
representing the 13-node main journey (compressed).

═══ SCREENS (8 total, left-to-right) ═══

SCREEN 1 · 09:00 Morning Briefing (KP1)
- Main dashboard, no domain active
- Big Push P0 banner: "今日 3 条最值得看" with 3 items
- 3 metric cards: [142 新爆款] [6 新选题] [1 高潜仿写]
- Bottom mini-row: [进行中 2] [待发布 3]
- Sub-banner: "昨天那条 TK ↑3.1× · 我已起草 3 条延伸 [看 ↗]" (B6 data return)

SCREEN 2 · 09:04 D2 Topic Selection
- D2 active. 6 topic cards. P0 card t_002 highlighted.
- User clicks t_002 → expanded view (or just transition arrow)

SCREEN 3 · 09:08-09:14 D3 Script Editor
- D3 active (teal accent). "← 来自 D2 · 选题 t_002" badge at top
- 5-segment editor: 开头 / 钩 / 正文 / CTA / 结
- Segment 2 selected, A/B hook drawer open on right showing 5 hook candidates
- 5-dim score panel: 钩子 8.2 / 结构 7.8 / 节奏 8.5 / 信息 7.5 / 情感 8.0 · 总评 8.0
- Bottom: [→ 找素材(主按钮)]

SCREEN 4 · 09:18-09:22 D4 Material Recall + Gap Detection
- D4 active (amber). "← 来自 D3 · 脚本 sc_45s_pov_v3" badge
- CoverageStrip at top: 5 segments colored bars, segment 4 (CTA 30-40s)
  RED indicating 0.42 hard gap
- ClipGrid below: top-5 clips per segment, segment 4 marked ⚠ hard gap
- Center overlay: KP3 GapModal forced into view —
  "段 ④ CTA · 亲子互动 · 硬缺口 · 替代 0.42 低于 0.6"
  Three buttons: [A 补采 · PDF 拍摄单] [B 删段 · 回 D3 重写 39s] [C 替代 · ⚠ alt 标记]
  Bottom: "⌘Z 30 分钟内可撤销"

SCREEN 5 · 09:24-09:32 D5 Edit Workspace (post-decision: user picked C)
- D5 active (blue). "← 来自 D4 · 14 clips" badge. Segment 4 marked ⚠ alt
- Preview area top (9:16 vertical, 360px tall) with playback controls
- Suggestion list right: "⚠ 字幕偏差 +0.32s 段 23-25s [一键修正]"
- Timeline bottom: 4 tracks (V/A口播/A BGM/TX字幕), segment 23-25s in TX
  shown red with drift annotation
- Bottom button: [→ 审核 + 发布]

SCREEN 6 · 09:38-09:42 D6 Publish Workflow
- D6 active (pink). "← 来自 D5 · max_proj_a8c12f" badge
- AuditPanel top: 6 checklist items, 5 ✓ + 1 ⚠ (路人侧脸 23.5s 未遮挡 [一键修])
- CaptionTabs middle: 3 platform tabs [小红书][抖音][TikTok], current 小红书
  Caption text editor + diff toggle
- SchedulePanel bottom: 3 rows
  19:00 抖音 @意铁日记 已排程 撤回 4:32
  19:10 小红书 @小欧家庭 已排程 撤回 14:32
  19:20 TikTok @eurail_family 已排程 撤回 24:32
  AI 推荐时间: 19:00-21:00 ROI 峰值 [查看 6 小时柱状对比 ↗]

SCREEN 7 · +24h Data Return Push
- Back to main dashboard (Screen 1 layout) but next morning
- BIG Push P0 banner with TK ↑3.1× data + 3 derivative suggestions
- DataDashboard panel: 3 platforms with 24h numbers
  抖音 12.4w ↑1.2x  | 小红书 3.8w ↑0.9x  | TikTok 38.2w ↑3.1x ✦
- 3 action recommendations:
  ① 二次仿写(角度变换)→ 进 D3 · 估 ROI 1.4x
  ② 跨业务线迁移(英铁版)→ 进 D2 I2.7 · 估 ROI 1.1x
  ③ 长度变换(15s 短版)→ 进 D3 · 估 ROI 0.8x

SCREEN 8 · Agent Log (overlay across all screens, but show one variant)
- Right-side drawer open, showing accumulated log across the entire flow
- Header: "Today · 4h 12min · 12 tool calls · 1 user decision"
- Log entries grouped by time, showing the full session
- Demonstrates "you can always see what Agent did"

═══ TRANSITIONS (clickable arrows between screens) ═══
- 1 → 2: click P0 banner item OR sidebar D2
- 2 → 3: click [写脚本 →] on topic card (C2.1 cross-domain)
- 3 → 4: click [→ 找素材] (C3.1 cross-domain)
- 4 (modal) → 5: pick option C in GapModal
- 5 → 6: click [→ 审核 + 发布]
- 6 → 7: time skip (annotated arrow "+24h")
- Any screen → 8: ⌘\ to open log drawer

═══ STYLE ═══
- Each screen uses its domain accent color (only on sidebar + minor highlights)
- "← 来自 X" badges at top of D3/D4/D5/D6 screens use upstream domain color
- Cross-domain transitions visually emphasized with thicker arrows on canvas
- Push P0 banner consistent across screens (warning amber background)
- Time labels above each screen ("09:00", "09:04", "+24h") to anchor the journey

This is the marquee demo — make it visually stunning. Place the 8 screens
left-to-right, draw labeled arrows showing transitions. Above the row,
add a horizontal time strip: 09:00 → 09:04 → 09:08 → 09:18 → 09:24 → 09:38
→ 09:42 → +24h.
```

---

## § P5 · D4 + KP3 缺口决策 5 状态详图(决策点模式范本 🟡)

```
Build an INTERACTIVE PROTOTYPE focused on D4 (Material Management) and its
critical decision point KP3 (Gap Decision Modal). This is THE prototype
that demonstrates the "decision point" interaction pattern.

═══ SCREENS (6 total) ═══

SCREEN 1 · D4 Main · Coverage Visible (no gaps)
- D4 active (amber). "← 来自 D3 · 脚本 sc_45s_pov_v3" badge
- CoverageStrip top: 5 segments all GREEN (each ≥ 0.7 match)
- ClipGrid below grouped by segment, top-5 each
- Bottom: [→ 自动粗剪(主按钮)]

SCREEN 2 · D4 Main · Soft Gap Detected (segment 0.5-0.7)
- Same as Screen 1, but segment 3 (15-30s) is YELLOW
- INFO toast at top (not modal): "段 ③ 软缺口 · 仍可继续 · 预估影响小"
- Workflow continues without forcing decision

SCREEN 3 · D4 Main · Hard Gap Detected (KP3 modal triggered)
- Same as Screen 1, but segment 4 (30-40s) is RED with ⚠
- KP3 GapModal overlays center-screen, focus locked:
  ┌────────────────────────────────────────────┐
  │ 段 ④ CTA(30-40s)· 亲子互动 · 硬缺口         │
  │ 替代 top-5 平均匹配度 0.42(低于 0.6 阈值) │
  │ 你怎么走?                                  │
  │                                            │
  │ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
  │ │A 补采    │ │B 删段    │ │C 替代    │      │
  │ │PDF 拍摄单│ │回 D3     │ │⚠ alt    │      │
  │ │暂停项目  │ │重写 39s  │ │继续      │      │
  │ │ROI 持平  │ │ROI -0.1x │ │ROI -0.3x │      │
  │ │ [选 A]   │ │ [选 B]   │ │ [选 C]   │      │
  │ └──────────┘ └──────────┘ └──────────┘      │
  │                                            │
  │ ⌘Z · 30 分钟内可撤销                       │
  └────────────────────────────────────────────┘
- Backdrop dim 0.45 black

SCREEN 4 · KP3 Decision A · Reshoot Plan
- After clicking [选 A]
- Slide-up panel showing PDF preview of shoot list:
  # 补拍单 · 项目 sc_45s_pov_v3
  镜头 1 · 8 秒 · 亲子互动 · 火车车厢内 · 孩子贴窗 + 父母指点 · 白天自然光
  镜头 2 · ...
- Buttons: [发到拍摄群] [下载 PDF] [暂停项目] [↩ 改变主意]
- Status indicator top: "项目已暂停,等素材回流"

SCREEN 5 · KP3 Decision B · Edit Script
- After clicking [选 B]
- Returns to D3 script editor (teal active in sidebar)
- Segment 4 (CTA) shows EDITING MODE highlight
- Annotation: "需要重写过渡 · 总时长将变 39s · Agent 已建议:"
- 2 suggested rewrites of segment 4 shown inline as cards
- Top: "← 改变主意,回 D4 缺口决策"

SCREEN 6 · KP3 Decision C · Continue with Alternate
- After clicking [选 C]
- Returns to D4 main view (Screen 1 style) but segment 4 marked ⚠ alt
- Top banner amber: "已用近似替代 · 段 ④ 标记为 alt · 发布前会再次提醒"
- Timeline shows segment 4 with diagonal stripe pattern
- ⌘Z hint top-right: "23:51 内可撤销决策"
- [→ 自动粗剪] button now active

═══ TRANSITIONS ═══
- 1 → 2: simulated time progression (Agent re-detects)
- 2 → 3: another segment fails harder
- 3 → 4: click [选 A] in modal
- 3 → 5: click [选 B] in modal
- 3 → 6: click [选 C] in modal
- 4/5/6 → 3: click ⌘Z or "改变主意" within 30min window

═══ STYLE NOTE ═══
The KP3 modal is the EMOTIONAL LOW POINT of the entire product. Designed
correctly, the user feels "I have paths forward." Designed wrong, they
feel stuck. Make sure:
- 3 buttons EQUAL WIDTH (互斥感)
- Each button has bold action verb (2-3 chars) + 1-line risk preview
- Bottom always shows ⌘Z window remaining
- NO red color on the modal itself (only on the gap indicator) — modal
  is a calm decision space, not an alarm

Place all 6 screens left-to-right. Above the row, add labels:
"Empty → Soft → Hard Modal → Path A → Path B → Path C"
Draw decision-tree-style arrows from Screen 3 to 4/5/6.
```

---

## § P6 · D3 脚本编辑器(中等优先 🟢)

```
Build an INTERACTIVE PROTOTYPE for D3 (Script Creation) — the editor
domain where 璐璐 spends most of her time.

═══ SCREENS (4 total) ═══

SCREEN 1 · D3 Main Editor · Initial Script
- D3 active (teal). "← 来自 D2 · 选题 t_002" badge
- Script title bar with version "sc_45s_pov_v3 ▼"
- 5-segment editor (left, ~60% width):
  Segment 1 · 开头 (0-3s): "凌晨 3 点的窗外..."
  Segment 2 · 钩 (3-15s): "..."
  Segment 3 · 正文 (15-30s): "..."
  Segment 4 · CTA (30-40s): "..."
  Segment 5 · 结 (40-45s): "..."
  Each segment hoverable showing tools: [改写] [换钩子] [TTS 试听] [删除]
- Right panel (~40%):
  · 5-dim score: 钩子 8.2 / 结构 7.8 / 节奏 8.5 / 信息 7.5 / 情感 8.0
    Total: 8.0 · "建议优先改善:信息密度偏低 · 加 1 个数据点"
  · Reference chips: wiki/scripts/45s_pov.md ✦, wiki/hooks/it_family.md ✦,
    wiki/cold_facts/it_trains.md ✦
- Bottom: [→ 找素材(primary)] [审核] [换风格] [→ D4]

SCREEN 2 · I3.4 Hook Carousel Drawer (clicking [换钩子] on segment 1)
- Drawer slides from right, 480px wide
- Title: "多钩子候选 · 5 类风格"
- 5 hook cards stacked vertically:
  ① 数据型 · ROI 1.4x · q 8.7
    "5 欧睡在欧洲屋脊上"
    [TTS 试听 ▶] [采用 ⏎]
  ② 反差型 · ROI 1.2x
    "你以为这是头等舱,其实只要 5 欧"
    [TTS 试听] [采用]
  ③ 疑问型 · ROI 1.1x · "凌晨 3 点的火车上,你能看到什么?"
  ④ 故事型 · ROI 0.9x · "我第一次坐欧洲夜卧时..."
  ⑤ 共鸣型 · ROI 1.0x · "省钱党看过来"
- Bottom: "Currently selected · ① 数据型 · [应用到段落 ⏎] [生成更多候选]"

SCREEN 3 · I3.6 Audit Modal (warning level)
- Centered modal, dim backdrop 0.45 black
- Title: "脚本预审 · 检测到 2 处需关注"
- 2 warning sections:
  ⚠ 段 ②(3-15s)· 夸大词
    "全意大利唯一的夜卧" → 建议改
    ① "意大利少见的夜卧"  [应用]
    ② "5 欧的稀缺夜卧"    [应用]
    ③ 自己改  ④ 强制继续
  ⚠ 段 ④(30-40s)· CTA 指向不明
    缺少明确的"下一步"
    ① 加 "评论区告诉我..."  [应用]
    ② 加 "点赞收藏..."      [应用]
    ③ 自己改  ④ 强制继续
- Bottom: [全部应用建议] [我自己改] [强制继续 →]
- IMPORTANT: never block — "强制继续" is always available

SCREEN 4 · I3.7 Multi-Account Style Tabs
- 3 tabs at top: [@意铁日记] [@小欧家庭] [@eurail_family]
- Current tab: @意铁日记
- Sub-header: 风格画像 · "数据驱动 · 略带犬儒 · 第一人称 · 学习自该账号过去 10 条"
- Same 5-segment editor below, but content rewritten in this account's voice
- Switching tabs swaps the script content (same source, different style)

═══ TRANSITIONS ═══
- 1 → 2: click any segment's [换钩子] button
- 2 → 1: select a hook + click [应用到段落 ⏎]
- 1 → 3: click [审核] OR click [→ 找素材] (auto-triggers audit)
- 3 → 1: click [我自己改] (return to editor)
- 3 → D4 (next prototype): click [强制继续 →] OR [全部应用建议] then continue
- 1 → 4: click [换风格] OR click any account tab

═══ STYLE ═══
- Editor uses high-density layout, like Cursor or Linear's writing mode
- Reference chips small, clickable, with ✦ for high-quality sources
- Score panel uses bar chart visualization (5 horizontal bars, 0-10 scale)
- Hook drawer cards: amber accent for type tag, ROI badge using info color
- Audit modal NOT alarming — calm, instructional tone

Place 4 screens left-to-right with arrows.
```

---

## § P7 · D5 时间轴 + KP4 字幕修正

```
Build an INTERACTIVE PROTOTYPE for D5 (Edit Production), focusing on the
multi-track timeline and subtitle drift correction (KP4).

═══ SCREENS (4 total) ═══

SCREEN 1 · D5 Main · Editing Workspace
- D5 active (blue). "← 来自 D4 · MaterialPack · 14 clips" badge
- Top half: video Preview (9:16 default, 360px tall) with playback controls
  · Time: 00:23.5 / 00:38.4
  · Ratio switcher: [9:16] [1:1] [16:9]
- Right panel: Suggestion list — "Agent 建议 · 3 项"
  ⚠ 字幕偏差 +0.32s · 段 23-25s [一键修正]
  ⚠ 口癖检测 · 段 12s "嗯..." [剪掉]
  ✦ 节奏优化 · 段 28-30s 略平 [加运镜]
- Bottom: 4-track Timeline (full width)
  V (Blue):    [clip_2407][clip_2418][clip_2421][...]
  A 口播 (Teal): [voiceover ──────────────────────]
  A BGM (Gray):  [bgm ─────────────────────────]
  TX 字幕 (Amber): [字幕 ─ ─ ─ ⚠红色错位段 ─ ─ ─]
  Time ruler 0-45s
- Bottom buttons: [→ 审核 + 发布(主)] [Max 完整工程 ↗]

SCREEN 2 · KP4 Subtitle Drift Detail (click on the red TX segment)
- Zoomed-in timeline view showing 22-26s window (4 seconds)
- 4 tracks aligned vertically:
  V:  [clip_2418]
  A口播: ──█──█──█── (waveform, peaks at 23.5)
  A BGM: ──────────
  TX:   ─▼─▼──▼── (subtitle markers, all shifted right ~0.32s)
- Annotation: "偏差 0.32s · 阈值 0.2s · ⚠ 红色高亮"
- Action panel right side:
  · [一键修正(default · word-level whisper 重对齐)]
  · [手动调整]
  · [忽略此提示]

SCREEN 3 · After One-Click Fix · 5-Second Undo Window
- Same as Screen 2 but TX track now aligned (green check)
- Top banner: "已修正 · 偏差 0.32s → 0.05s ✓ · 5 秒内可 [撤销]"
- Countdown shown: "撤销窗口 · 4...3...2..."
- After 5s, banner fades, change becomes permanent

SCREEN 4 · D5 Cover Selection (I5.4)
- Same workspace, cover selection panel slides in from right
- 3 cover candidates with auto-extracted keyframes:
  Cover 1 (q 0.8): keyframe + suggested title position + score
  Cover 2 (q 0.7): ...
  Cover 3 (q 0.6): ...
- Each has [选 1] [选 2] [选 3] buttons + [自己上传] fallback

═══ TRANSITIONS ═══
- 1 → 2: click on red TX segment OR click [一键修正] in suggestion list
- 2 → 3: click [一键修正]
- 3 → 1 (after 5s OR clicking 撤销 then re-fix)
- 1 → 4: click [封面] in workspace toolbar

═══ STYLE ═══
- Timeline uses dense, professional video editor aesthetic (like Premiere
  or Final Cut, but more restrained — Linear-tight)
- 4 tracks colored consistently (V=blue, A=teal, BGM=gray, TX=amber)
- Drift indicator: subtle red glow on misaligned segment, not alarming
- Undo countdown: subtle, non-anxiety-inducing
- Suggestion list: each suggestion compact, one-line action button

Place 4 screens left-to-right with arrows.
```

---

## § P8 · D6 排程 + KP5 撤回窗

```
Build an INTERACTIVE PROTOTYPE for D6 (Publish & Distribute), focusing on
the multi-platform schedule panel and the 30-min recall window (KP5 · B8).

═══ SCREENS (5 total) ═══

SCREEN 1 · D6 Main · Audit + Captions + Schedule
- D6 active (pink). "← 来自 D5 · max_proj_a8c12f" badge
- AuditPanel (top section):
  6 checklist items:
  ☑ 版权
  ☑ 广告法
  ⚠ 路人侧脸 23.5s 未遮挡 [一键修] [查看 ↗]
  ☑ 字幕拼写
  ☑ 平台敏感词
  ☑ 时长合规(45s ≤ 60s)
  Summary: "5/6 通过 · 1 警告(可一键自动修)"
- CaptionTabs (middle):
  3 tabs [小红书] [抖音] [TikTok], current "小红书"
  Caption editor: "5 欧睡在欧洲屋脊上!\n凌晨 3 点的阿尔卑斯有多美?\n#意铁 #夜卧"
  Diff toggle on right: shows what's different on 抖音 / TikTok versions
- SchedulePanel (bottom):
  3 platform rows with countdowns:
  19:00 抖音 @意铁日记      已排程 · 撤回 4:32
  19:10 小红书 @小欧家庭    已排程 · 撤回 14:32
  19:20 TikTok @eurail_family 已排程 · 撤回 24:32
  AI 推荐: "19:00-21:00(本业务线 ROI 峰)" [查看 6 小时柱状对比 ↗]
  [全部撤回] [改时间] [立即发布]

SCREEN 2 · KP5 Schedule · Near-Cancel-Window State
- Same as Screen 1, but 抖音 row shows:
  19:00 抖音 ... 撤回 4:32 → ANIMATING DOWN to 0:30 (countdown red, pulsing)
- Other rows still in safe zone
- When < 5min: row turns yellow background
- Bottom warning: "抖音临近不可撤回(5 分钟阈值)"

SCREEN 3 · B8 Recall Modal (clicking 撤回 on the 抖音 row)
- Centered modal:
  "撤回 19:00 抖音发布?"
  "原因(必填,反哺审核规则):"
  Radio choices:
  ① 路人未遮挡
  ② 临时改主意
  ③ 数据初步不佳
  ④ 自由输入: [text field]
  Bottom: [取消] [确认撤回 · 30min 内可重排]

SCREEN 4 · After Recall · Re-edit Workflow
- D5 active again (timeline view from previous prototype)
- Top banner: "项目 max_proj_a8c12f 已回滚到草稿 · 增量审核模式"
- Segment 23-25s highlighted (the path that needs the mask added)
- Action: user adds mask, exports, returns to D6
- Note: "Agent 检测到同 project_id 修改 · 跳过完整 D6 审,仅审改动段"

SCREEN 5 · I6.5 Data Return Dashboard (+24h)
- Main dashboard view with prominent Push P0 banner:
  "昨天那条 TK ↑3.1× · 钩子 hk_023 升级 A → S · 我已起草 3 条延伸"
- DataDashboard panel showing 3 platforms:
  抖音 · 12.4w · ↑1.2x  vs 基线
  小红书 · 3.8w · ↑0.9x  vs 基线
  TikTok · 38.2w · ↑3.1x ✦  vs 基线
- 3 action recommendations panel:
  ① 二次仿写(角度变换)→ 进 D3 · 估 ROI 1.4x
  ② 跨业务线迁移(英铁版)→ 进 D2 I2.7 · 估 ROI 1.1x
  ③ 长度变换(15s 短版)→ 进 D3 · 估 ROI 0.8x
- "Action ≤ 30min after data return" indicator

═══ TRANSITIONS ═══
- 1 → 2: time progression (24:00 → 18:55 simulation)
- 2 → 3: click [撤回] on 抖音 row
- 3 → 4: click [确认撤回] (with reason filled)
- 4 → D6 again (after re-edit): click [→ 重新审核 + 发布]
- 1 → 5: time progression "+24h"

═══ STYLE NOTE ═══
- Schedule countdown is a live-feel element — show pulsing on near-cancel
- Recall modal is calm, not alarming (this is a routine action, not panic)
- Push P0 banner on Screen 5 is the "data return rewards loop" — make it
  feel celebratory but not over-the-top (no 🎉 emojis, just clean numbers)

Place 5 screens left-to-right.
```

---

## § P9 · ⌘K 命令面板(Pull 入口)

```
Build an INTERACTIVE PROTOTYPE of TripFlow's ⌘K command palette — the
single Pull entry point. Reference Linear / Raycast aesthetic.

═══ SCREENS (4 total) ═══

SCREEN 1 · ⌘K Just Triggered (empty input)
- Backdrop: dim 0.45 black over the current page
- Center modal: 600px wide, radius-lg, no shadow, just a clean panel
- Top: borderless input, 18px font, placeholder "做什么、找什么"
- Below input: 4 grouped result sections:
  · Recent (top 3 items: 最近脚本 sc_45s_pov_v3, 选题 t_002, 视频 v_xxx)
  · Pinned (2 items: 固定的常用业务线 / 草稿)
  · Suggested (3 items based on time of day: "今早 6 个新选题", "昨天的数据", "待审 1 条")
  · Quick navigation (D1-D6 jumps with shortcuts G→D1)
- Bottom: keyboard hints "⏎ select · ⌘⏎ new tab · Esc close"

SCREEN 2 · User Typed "写" (intent recognition)
- Same modal, input shows "写"
- Results filtered, with new "Intent triggers" section:
  · 写一条 45s 意铁亲子 → I3.1 (D3 teal prefix · confidence 0.94)
  · 写仿写候选 → I1.2 (D1 coral prefix · confidence 0.78)
  · 写跨业务线迁移 → I2.7 (D2 purple prefix · confidence 0.62)
- Each intent line shows:
  [domain color prefix] [intent name] [confidence pill] [⏎ to trigger]
- Other sections (Recent etc.) compress below

SCREEN 3 · User Typed Full Sentence "写一条 45s 意铁亲子"
- Same modal, input shows full sentence
- Top result: I3.1 highlighted with confidence 0.94
- Below: parsed slots displayed:
  biz: 意铁  ·  length: 45s  ·  audience: 亲子  ·  type: 短视频
  All slots filled (no missing red)
- Bottom: "⏎ 立即触发 · ⌘E 编辑 slots · Esc 取消"

SCREEN 4 · ⌘K · Quick Bizline Switch
- Same modal, but user typed "切到英铁"
- Result: bizline switcher recognized
  [Switch business line] · 意铁 → 英铁
- Below: implications shown:
  "侧栏过滤将切换 · 当前进行中项目保留"
- Bottom: "⏎ confirm · Esc cancel"

═══ TRANSITIONS ═══
- 1 → 2: type "写"
- 2 → 3: continue typing
- 3 → trigger I3.1 (mention only, transitions to D3 editor)
- 1 → 4: type "切到英铁"
- All screens: Esc → close to underlying page

═══ STYLE ═══
- VERY tight design like Raycast — no padding waste
- No icons in result rows (use color prefix tags instead)
- Confidence pill: 11px, info background, 800-stop text
- Domain color prefix: 4px wide colored vertical bar at line start
- Keyboard hints at bottom always visible, in tertiary text color

Place 4 screens left-to-right.
```

---

## § P10 · 组件原子库(Design System reference)

```
Build a COMPONENT LIBRARY reference page showing all 8 atomic components
of TripFlow, each in their full variation matrix. This is for the
internal design system, not user-facing.

═══ STRUCTURE ═══

Single canvas, 8 sections vertically stacked. Each section has:
- Component name as h2
- Variants laid out in a grid
- Each variant labeled with usage notes and class hint

Sections:

1. BUTTON
   - Variants: primary / secondary / ghost / danger
   - Sizes: sm 28px / md 32px / lg 40px
   - States: default / hover / active / disabled / focus
   - Special: with-arrow (sendPrompt indicator) / with-icon
   - Total: 4 × 3 × 5 = 60 cells (compress as 4 rows × 5 columns size variants per state)

2. CARD
   - Variants: raised (white + border) / flat (secondary bg) / featured (2px info border)
   - Padding sizes: 12 / 16 / 20px
   - With/without header, with/without action footer

3. INPUT
   - Variants: text / number / search / textarea
   - States: default / focus (info ring) / error (danger border) / disabled
   - With/without placeholder, with/without helper text

4. BADGE / TAG / CHIP
   - Variants: info / success / warning / danger / neutral / domain (D1-D6)
   - Sizes: small (16px) / regular (20px)
   - With/without icon, removable variant with × button

5. TOAST / NOTIFICATION
   - Variants: info / success / warning / danger
   - Positions: top-right / top-center
   - With action button / without

6. MODAL
   - Variants: confirm (small, 400px) / detail (large, 600px) / decision (fixed 480px, 3-button)
   - Backdrop styles: dim / solid

7. DRAWER
   - Variants: right-side log (480px) / right-side detail (400px)
   - With sticky header, scroll body, optional footer
   - Open/closed states

8. TABS
   - Variants: underline (default) / pill (only for filters, not nav)
   - Sizes: regular (12px) / large (14px)
   - With/without count badges, with/without close × on each tab

═══ ALSO INCLUDE ═══

Top of page · COLOR PALETTE swatch grid:
- Neutrals (3 backgrounds + 3 texts + 2 borders, light + dark side-by-side)
- Status colors (4 with bg + text combos)
- Domain colors (6 with sample applications)

Top of page · TYPOGRAPHY scale:
- 5 font sizes (11/12/14/18/22) with examples
- 2 weights (400/500)
- Mono variant (JetBrains Mono for log)

Top of page · SPACING & RADIUS demo:
- 4/8/12/16/24/32 px spacers visualized
- 6/8/12 corner radius samples

═══ STYLE ═══
- Show light mode AND dark mode side-by-side for every component
- Annotate each variant with its Tailwind class hint or hex value
- Use clean grid layout, generous spacing (this IS a reference doc,
  but components themselves are dense)

This is a single tall canvas, not multiple screens. Treat it like a
Figma design system file — long, scrollable, comprehensive.
```

---

## § ITERATION · 纠偏 prompts(原型出来后用)

第一版基本不会全对。**不要重新贴 BASE CONTEXT**,直接用以下追加话术。

### 视觉跑偏类

```
你刚才出的版本有以下视觉问题,只改这些,其他保留:

【问题】[具体问题,如"用了渐变 / 阴影"]
【参照】BASE CONTEXT § VISUAL LANGUAGE 明确禁止 box-shadow, gradients,
glassmorphism,只允许 0.5px borders。重做受影响的屏。

【问题】[字体出现了 600/700 字重]
【参照】只允许 400 / 500 两档。检查所有 heading 和 button label。

【问题】[Push banner 用了红色]
【参照】Push P0 用 warning amber #FAEEDA bg + #633806 text。
红色只用于 danger 场景(撤回 / 错误)。

请直接重新出受影响的屏幕,完整 HTML/canvas,不要只给 diff。
```

### 交互跑偏类

```
你出的原型缺少关键的可交互行为:

【问题】[具体,如"决策 modal 三个按钮没有真的链接到不同后续页面"]
【期望】点击 [选 A] 跳到 Screen 4(补采 plan)
       点击 [选 B] 跳到 Screen 5(回 D3 改脚本)
       点击 [选 C] 跳到 Screen 6(继续 D5,标记 alt)
请绑定真实跳转,不要只是视觉占位。

【问题】[Push banner 不可关闭 / 不能跳转]
【期望】banner 上的 "看 3 条 ↗" 按钮要真的 link 到对应页面。
banner 本身可以关闭(× 按钮),但 P0 级别不能关闭。
```

### 范式跑偏类(最严重)

```
你出的方向偏离了 TripFlow 的核心范式。

【问题】整体感觉像一个 chatbot / 一个工具栏 / 一个 Notion 页面
【参照】TripFlow 是 Agent-first workbench,参考 Linear / Cursor / Raycast。
关键差异:
- 用户打开界面看到的是 PUSH(Agent 已经准备好的东西),不是输入框
- 决策点是显式的、互斥三选一,不是 OK/Cancel
- 透明日志右抽屉是底座,Agent 永远不黑盒

请重新检查:
1. 主屏第一眼看到的是什么?(应该是 Push banner + 已有数据,不是空白 + 输入框)
2. 用户操作流程中,他需要"挑选"什么吗?(应该 Agent 已经选好,用户确认/否决)
3. Agent 在做什么用户能看到吗?(右抽屉透明日志必须可调出)

如果 ≥2 项不通过,重做。
```

### 屏幕缺失类

```
你只出了 [N] 屏,但 prompt 要求 [M] 屏。缺的是:
- Screen X · [name](作用 · ...)
- Screen Y · [name]
请补出这几屏,并把它们也用箭头连接到主流程上。
```

### 暗色模式缺失类

```
你只出了亮色版本。BASE CONTEXT 明确要求暗色模式同时设计。
请把所有 [N] 屏的暗色版本也出出来,放在亮色版下方一行,
方便对照。
```

### 域色错用类

```
你的 D[N] 屏使用了错误的域色。

【参照】
- D1 viral: Coral #D85A30
- D2 topic: Purple #7F77DD
- D3 script: Teal #1D9E75
- D4 material: Amber #BA7517
- D5 edit: Blue #378ADD
- D6 publish: Pink #D4537E

域色只用在:① 侧栏当前域的激活态  ② Push 中跨域跳转的标识
③ 透明日志中 act/D{N} 的 prefix。其他地方不用域色。
请检查并修正。
```

---

## § FAQ · 常见踩坑

### Q1 · Claude Design 一次画不下 8 屏怎么办

把 P4(端到端动线)拆成两段:
- Part A: D2 → D3 → D4(选题到缺口决策,4 屏)
- Part B: D5 → D6 → +24h(剪辑到数据回流,4 屏)

每段独立做,完成后用 share link 拼接审视。

### Q2 · Claude Design 出图后不能跳转,只是静态

追加 prompt:

```
所有按钮、卡片、跳转关系都需要绑定真实的 frame-to-frame transition,
不要只是视觉占位。请检查每个屏幕上的 CTA 按钮,确保它们都连接到了
对应的目标 frame。
```

### Q3 · 想要 Figma 多画板视图(平铺)

prompt 末尾加:

```
把所有屏幕以画板形式平铺展示在一张画布上,从左到右按 user flow 顺序排列。
每个画板之间用粗箭头标注跳转关系,箭头上标注触发条件
(如 "click [→ 找素材]" 或 "+24h CRON")。画板顶部统一标注屏号和名字。
```

### Q4 · 文案出现了简体/繁体混用 / 英文残留

```
所有 UI 文案统一用简体中文,不要英文残留(除了技术术语如 "CRON",
"Push" 这种约定俗成的词)。重新检查每屏文案。
```

### Q5 · 想看 5 状态(empty/loading/normal/error/timeout)

5 状态会让屏数 ×5,容易超出 Claude Design 一次画的容量。建议:

- **不要在每个域 prompt 里要求 5 状态**(只画 normal)
- **单独做"5 状态详图"的 prompt**,只针对 1-2 个关键页(比如 KP3 缺口决策)

5 状态详图的 prompt 模板:

```
针对 [组件/页面名称],单独建一张画布,横向 5 屏,展示完整 5 状态:
- empty: 数据为 0 / 首次使用 → 不能空白,给示例 + 引导 + 1 个 CTA
- loading: 加载中 → skeleton + ETA + 透明日志同步流式
- normal: 数据正常返回 → 主交互态
- error: API 失败 / 命中 0 → 三级降级 banner,banner 说明降级原因
        + [手动重试][反馈][继续]三键
- timeout: 超 P95 阈值 → 展示已完成部分 + push "后台继续中"

每屏标注状态名称。所有状态严格遵循 BASE CONTEXT 视觉规范。
```

### Q6 · 输出后想分享给开发/运营审

Claude Design 的 share link 选 view-only 权限,链接发给开发/运营。
他们打开就是干净的全屏预览,不能编辑,但可以点击跳转、看动线。

如果要下载:export → HTML,本地浏览器打开就是完整可交互的原型。

---

## 附录 · 一周节奏对照表(给你做项目 PM 用)

| Day | 做哪个 prompt | 验收标准 |
|---|---|---|
| 1 | P1 (D1 + I1.2) | 能粘贴链接 → 看到 5 屏跳转 → 5 状态 |
| 2 | P2 (KP6 透明日志) | 4 屏展开/折叠 + 流式视觉 |
| 3 | P3 (D2 + KP2) | 4 屏 + 卡片展开详情 |
| 4 | P5 (D4 + KP3) | 6 屏 + 三决策路径分支可点 |
| 5 | P4 (端到端动线) | 8 屏全流程 + 时间标尺 |
| 6 | P6 + P7 (D3 + D5) | 各 4 屏 + 关键交互 |
| 7 | P8 + P9 (D6 + ⌘K) | 各 4-5 屏 + 撤回机制 |

7 天后:38 意图剩余按 P1 模板复制,P10 组件库随时迭代。
