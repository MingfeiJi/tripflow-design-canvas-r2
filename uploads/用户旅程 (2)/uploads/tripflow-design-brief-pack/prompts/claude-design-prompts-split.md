# Claude Design Prompts · 单屏拆分版

> **为什么这一份**:Claude Design 一次画 5-8 屏经常超限/失败。这一份把每个任务拆成"一次只画 1 屏"的小 prompt,串起来用。
>
> **怎么串**:先画屏 A,再让它"基于刚才的屏 A,新增屏 B,加跳转",这样每次只新增 1 屏的工作量,稳定多了。
>
> **跟前面 prompt pack 的关系**:概念目标一致,这一份是**操作版**。前一份当成"我要做哪些屏"的清单,这一份当成"怎么一屏一屏画出来"。

---

## 操作流(每个会话)

```
Step 1 · 贴 § BASE(产品+视觉锚定,一次性)
Step 2 · 等它确认 "Ready"
Step 3 · 贴 § S1(画第 1 屏)
Step 4 · 看效果,跑偏就用 § FIX 纠偏
Step 5 · 贴 § S2-ADD(基于 S1,新增第 2 屏 + 跳转)
Step 6 · 重复 Step 5 直到拼完整套
```

**关键**:每屏画完都验证再走下一步,不要一口气贴 5 个 ADD prompt(它会忘前面的)。

---

## 哪些任务用这份拆分版

下面我做了 **3 套完整流**(覆盖你最需要的):

| 流 | 屏数 | M1 优先级 |
|---|---|---|
| **Flow 1 · D1 + I1.2 仿写候选**(M1 杀手级 demo) | 5 屏 | 🔴 必做 |
| **Flow 2 · KP6 透明日志抽屉**(跨域底座) | 4 屏 | 🔴 必做 |
| **Flow 3 · D4 + KP3 缺口决策**(决策点范本) | 6 屏 | 🟡 推荐 |

每个流配:
- 1 个 § BASE(每个会话开头贴一次)
- N 个 § S{i}(画第 i 屏)
- N-1 个 § S{i}-ADD(基于已有屏新增第 i 屏 + 跳转)
- 1 套 § FIX(通用纠偏)

---

# § BASE · 每个会话开头都贴这个

```
You're a senior product designer for an Agent-first workbench called
TripFlow. Reference aesthetic: Linear, Cursor, Raycast — dense, neutral,
professional. NOT Notion, NOT Slack, NOT Figma, NOT ChatGPT.

PRODUCT in 1 sentence:
TripFlow is a workbench where 6 SubAgents help "璐璐" (a content operator)
do her workday: capture viral videos / find topics / write scripts /
find materials / edit / publish.

PARADIGM (most critical):
Not a chatbot. Not a tool palette. Agent PUSHES things to user proactively
(banners, badges, notifications). User makes decisions on 3-choice cards
when Agent can't decide. ⌘K command palette is the LAST resort, not the
default. Every screen has a transparent agent log accessible via right
drawer.

VISUAL RULES (strict):
- 0.5px borders only — no 1px, no 2px (except featured), no shadows,
  no gradients, no glassmorphism
- Corner radius: 6 / 8 / 12 only
- Font weights: 400 / 500 only — no 600/700
- Font sizes: 11 / 12 / 14 / 18 / 22 — no 13/15/16/20
- Spacing: multiples of 4 (4/8/12/16/24/32)
- High info density, Linear-tight not Notion-airy
- NO ✨ 🤖 🎉 emojis or "AI sparkle" decorations
- Sentence case (no Title Case, no ALL CAPS)

COLORS:
Neutral (90% of UI):
  bg: #FFFFFF / #F7F7F5 / #F0EFEB (light)  ·  #0A0A0A / #161616 / #1F1F1F (dark)
  text: #1A1A1A / #5F5E5A / #888780 (light)  ·  #EFEFEC / #9C9A92 / #6B6A65 (dark)
  border: rgba(0,0,0,0.08) at 0.5px

Status (5%):
  info: bg #E6F1FB · text #0C447C
  success: bg #EAF3DE · text #27500A
  warning: bg #FAEEDA · text #633806  ← Push P0 uses warning AMBER, NOT RED
  danger: bg #FCEBEB · text #791F1F

Domain accents (5%, only on sidebar active + log prefix + small badges):
  D1 viral: Coral #D85A30
  D2 topic: Purple #7F77DD
  D3 script: Teal #1D9E75
  D4 material: Amber #BA7517
  D5 edit: Blue #378ADD
  D6 publish: Pink #D4537E

GLOBAL LAYOUT (every screen uses this skeleton):
  TopBar 48px · [TripFlow logo] [bizline chip] ........ [⌘K] [🔔] [avatar]
  Sidebar 88px · 6 domain items D1-D6
  MainArea flex-1 · domain content
  RightDrawer (optional) 480px · transparent agent log

COPY TONE: like a senior colleague's briefing, not an AI assistant.
✅ "昨天那条 TK ↑3.1× · 我已起草 3 条延伸"
❌ "🎉 太好了!您的视频火了!"
✅ "实时源延迟 · 已用 14 天范围"
❌ "抓取失败,请重试"

When you've read all of this, reply ONLY with:
"Ready. Tell me which screen to build first."

Do NOT start designing yet. Wait for the next message.
```

---

---

# 🔴 FLOW 1 · D1 主页 + I1.2 仿写候选

> **目标**:5 屏的 M1 核心 demo。屏 1 = D1 主页,屏 2 = I1.2 主流程,屏 3 = q-score 拆解,屏 4 = 归因,屏 5 = empty state。

---

## § F1-S1 · D1 主页(第一屏,从 0 开始)

```
Build ONE SCREEN — the D1 (Viral Capture) main dashboard. Just this one
screen, no transitions yet, no other screens.

LAYOUT (top to bottom):

1. TopBar 48px
   - Left: TripFlow logo · "意铁" bizline chip (pill, 0.5px border)
   - Right: ⌘K hint pill · 🔔 with red dot (3 unread) · avatar circle 28px

2. Sidebar 88px (collapsed) on the LEFT
   - 6 domain items vertically: D1 (active, coral accent + "142") /
     D2 / D3 / D4 (with ⚠ dot) / D5 (with ●) / D6 ("3")
   - Each item: 2-letter prefix + tiny status dot/number
   - D1 has coral #D85A30 left edge bar (2px) + coral text

3. DomainHeader 56px (in main area)
   - Left: "D1 爆款抓取" h2 (18px, weight 500) · "142 新" small text-secondary
   - Middle: chips [7d active][14d][30d] · vertical separator · [意铁][英铁]
   - Right: view toggle [grid][list] (grid active)

4. Push P0 banner (right below header, full width minus padding)
   - Background: warning #FAEEDA
   - Border: 0.5px warning border
   - Height: 64px, padding 12px 16px
   - Left: small "P0" label uppercase, warning text color, letter-spacing
   - Center: "今日 3 条最值得看 · 阿尔卑斯夜卧 q 8.7 · 米兰中央站 q 8.4 · 5 欧穿越 q 8.2"
   - Right: button "全部看 ↗" (ghost style on warning bg)

5. VideoGrid · 3×3 cards (9 total)
   Each card 220×260, raised style (white bg, 0.5px border, radius 8):
   - Top: thumbnail 220×124 (16:9, gray placeholder with play icon)
   - Below thumbnail: 2 small badges side by side · [q 8.7] (info bg) · [意铁] (neutral)
   - Title: 14px, 2 lines max with ellipsis · e.g. "凌晨 3 点的阿尔卑斯卧铺 · 5 欧的反差"
   - Footer: "@博主名 · 24h ↑3.2x" 12px text-secondary

   Show 9 cards with varied data:
   c1: q 8.7, "凌晨 3 点的阿尔卑斯卧铺", @eurail_life, ↑3.2x
   c2: q 8.4, "米兰中央站偷拍 60 秒", @railway_diary, ↑2.8x
   c3: q 8.2, "5 欧穿越意大利", @meticheap, ↑3.5x
   c4: q 7.9, ...etc (make them feel real, varied numbers)

6. NO right drawer yet (we add it in S2)

STYLE CHECK before you finalize:
- Push banner is AMBER, not red ✓
- All borders 0.5px ✓
- No shadows, no gradients ✓
- D1 coral only on sidebar + maybe q-score badge accent ✓
- Sentence case in all text ✓
- Both light AND dark mode versions (place dark mode below light)

Output: this single screen, in light AND dark mode (stacked or side-by-side).
Do NOT add other screens. Do NOT add transitions. Just this one screen, polished.
```

---

## § F1-S2-ADD · 加 I1.2 仿写候选(第二屏 + 跳转)

```
Keep the D1 main screen you just built. Now ADD a second screen to the
RIGHT of it on the canvas, with a clickable arrow connecting them.

NEW SCREEN: I1.2 Rewrite Candidates
Trigger: clicking [写仿写] on hover state of any card in Screen 1
       OR pasting a video URL into the input bar

LAYOUT (top to bottom):

1. Same TopBar + Sidebar (D1 still active)

2. DomainHeader changes to: "D1 · I1.2 仿写候选"
   - Back arrow "← 返回 D1" on left

3. InputBar (full width)
   - Pasted URL visible: "https://v.douyin.com/abc123"
   - Right side: small label "已自动抓取 · 4.2s"
   - 0.5px border, radius 8, height 40px

4. SourceVideoCard (horizontal layout)
   - Left: thumbnail 192×108 with play overlay
   - Right: title "凌晨 3 点的阿尔卑斯卧铺" (18px) ·
           "@eurail_life · 抖音" (12px text-secondary) ·
           q-score 8.7 large pill (with hover hint dotted underline)

5. Section heading: "3 条仿写候选" 14px text-secondary

6. RewriteCandidates · 3 cards in a row (each ~33% width)

   Card 1:
     - Top: q 8.2 badge + 钩子 type badge "数据型"
     - Hook line (16px, weight 500): "5 欧睡在欧洲屋脊上"
     - Script excerpt (12px text-secondary, 3 lines):
       "0-3s 钩子:5 欧的反差视觉冲击..."
       "3-15s 悬念释放:这就是凌晨 3 点的..."
       "15-30s 情感:你以为的头等舱..."
     - Footer buttons: [复制脚本] [→ D3 写] (D3 button uses teal accent)
     - Hover hint at top right: tiny "?" with "为什么是它" tooltip

   Card 2:
     - q 7.9, 反差型, "你以为是头等舱,其实只要 5 欧"
     - similar layout

   Card 3:
     - q 7.5, 悬念型, "凌晨 3 点的窗外是这样"
     - similar layout

7. NO drawer yet, but ADD a small triangle indicator at bottom-right
   of the screen (suggests log can be opened)

CANVAS LAYOUT:
- Place new screen to the RIGHT of D1 main screen
- Draw a labeled arrow from D1 main screen → I1.2 screen:
  Arrow label: "click [写仿写] on any card · paste URL"
- Both screens horizontally aligned

STYLE CHECK:
- Q-score badges use info bg (#E6F1FB) with 800-stop text
- Type badges (数据型/反差型/悬念型) use neutral bg, no special color
- Action buttons: [复制脚本] is secondary (border + transparent),
  [→ D3 写] is secondary too but with teal text + teal arrow
- Both light and dark mode

Output: BOTH screens (D1 main + I1.2) on canvas, with arrow.
Do NOT touch the D1 main screen layout, only add the new one.
```

---

## § F1-S3-ADD · 加 q-score 拆解 popover(第三屏)

```
Keep both existing screens. Now ADD a third screen to the right showing
the I1.2 view BUT with the q-score popover EXPANDED on the SourceVideoCard.

NEW SCREEN: I1.2 with q-score breakdown
Trigger: hovering on the q-score badge "8.7" in Screen 2

LAYOUT:
- Same as Screen 2 (full I1.2 page)
- BUT a popover floats above the q-score badge, anchored to it

POPOVER content (320px wide, raised card with 0.5px border):
  Title: "q-score 拆解 · 8.7 / 10" (14px, weight 500)

  4 mini horizontal bar charts:
    完播率   ████████░░  78%   (基线 62%)
    互动率   ██████░░░░  1.2%  (基线 0.8%)
    增速     ██████████  ↑3.1x (基线 1x)
    冷启     ███████░░░  72%   (基线 60%)

  Each bar: small bar + percent + small "(基线 X%)" annotation

  Footer line (12px text-secondary, top border 0.5px):
    "意铁亲子线高完播阈值 75% · 此条 78% 算高"

CANVAS LAYOUT:
- Place to right of Screen 2
- Arrow from Screen 2 → Screen 3 labeled "hover q-score badge"

STYLE CHECK:
- Bars use info color for filled portion, tertiary bg for unfilled
- Popover has thin shadow? NO — use 0.5px border instead
- Backdrop dimmed slightly behind popover? NO — popover floats, page stays bright
- Both light and dark mode

Output: ALL THREE screens on canvas now (D1 main → I1.2 → I1.2+popover),
all with arrows.
```

---

## § F1-S4-ADD · 加归因详情屏(第四屏)

```
Keep the 3 existing screens. Add a FOURTH screen showing I1.6 single
attribution detail.

NEW SCREEN: I1.6 Attribution Detail
Trigger: clicking [归因] on hover of any card in D1 main screen

LAYOUT:

1. Same TopBar + Sidebar (D1 active)

2. DomainHeader: "← 返回 D1 · 归因详情"

3. Split layout (60% video / 40% attribution):

LEFT (60%):
  - Video player area (taller, ~480px tall, 16:9 placeholder)
  - Below player: timeline scrubber 0:00 - 0:45 with current time marker
  - Play/pause + speed buttons

RIGHT (40%):
  - Section "为什么火 · 时间轴归因" 14px weight 500

  - 4 timeline-bound segments (each clickable to jump to that time):
    [0-3s]   钩子类型:数据
             "5 欧" 数字反差 + 视觉锚点
    [3-15s]  悬念释放
             "凌晨 3 点的窗外是这样的"
    [15-30s] 情感共鸣点
             头等舱的反差感 → 共鸣
    [30-45s] CTA 强化
             开放式提问 + 收藏暗示

  Each segment has a small left vertical bar in coral (D1 color),
  collapsible/expandable arrow.

  - Below segments, "总评" section in flat card:
    "5 欧的反差 + 阿尔卑斯锚点 + 凌晨 3 点的稀缺时段
     三层叠加 · 钩子 0-3s 转化率高 · 适合复用至同业务线"

  - Section "推荐 3 个仿写动作" 14px weight 500
    Three rows, each with action + estimated q-score:
    ① 同主题反向(山顶日出)        预估 q 7.8
    ② 跨业务线(英铁夜卧)          预估 q 8.1
    ③ 时长变换(15s 短版)          预估 q 7.5
    Each row is hoverable, with [→] arrow on the right.

  - Footer buttons:
    [→ 写仿写] (primary) · [→ 加入钩子库] (secondary)

CANVAS LAYOUT:
- Place to right of Screen 3 (if canvas too tight, put below Screen 1)
- Arrow from D1 main screen → Screen 4: "click [归因] on any card"
- Arrow from Screen 4 → Screen 2: "click [→ 写仿写]"

STYLE CHECK:
- Time-bound segments feel like a reading-rhythm, not a list of buttons
- Coral accent only on left bars + small accents, not overwhelming
- "推荐 3 个仿写动作" section visually slightly separated (top border)
- Both light and dark mode

Output: 4 screens on canvas with all transition arrows.
```

---

## § F1-S5-ADD · 加 D1 empty state(第五屏)

```
Keep the 4 existing screens. Add a FIFTH screen showing D1 main in EMPTY
state — demonstrating that empty states are NEVER blank.

NEW SCREEN: D1 Main · Empty State
Trigger: it's 08:00, before today's CRON has run

LAYOUT:
- Identical TopBar + Sidebar + DomainHeader to Screen 1
- BUT main area is empty-state instead of the video grid

EMPTY STATE design:
  - Vertical center-aligned column, max-width 480px, in main area
  - Top: small icon (clock/sun, 32px, text-tertiary, NOT decorative emoji)
  - h3 (18px weight 500): "今天还没抓到爆款"
  - Body (14px text-secondary): "通常 09:00 后会刷新 · 现在是 08:42"
  - 3 path chips (horizontal row, gap 8px):
    [手动触发抓取] (primary)
    [看历史 7 天]   (secondary)
    [切到 D2 选题]  (secondary, with purple accent on icon)
  - Below chips, divider 0.5px
  - Helper line (12px text-tertiary):
    "提示:Agent 每天 02:00 自动后台抓取 · 也可在设置中调整时间"

CANVAS LAYOUT:
- Place this screen ABOVE Screen 1 (D1 main · normal state)
  with a vertical "state toggle" relationship
- OR if vertical doesn't work, place to far right
- Annotation arrow: "Empty state · 同一页面不同时段"

STYLE CHECK:
- Empty state must NOT feel like a 404 / error page
- 3 paths must visibly offer ways out — never just one option
- Icon is functional (lucide clock/calendar), NOT a decorative illustration
- Both light and dark mode

Output: ALL 5 screens on canvas. Add a small caption under the row:
"Flow 1 · D1 + I1.2 · 5 screens covering main + branch + states"
```

---

# 🔴 FLOW 2 · KP6 透明日志抽屉

> **目标**:4 屏展示 Agent 透明日志的核心交互。这是 Flow 1 完成后必做的下一个,因为它是所有意图的公共底座。

---

## § F2-S1 · 抽屉 closed 默认态(第一屏)

```
Build ONE SCREEN — TripFlow main canvas with the agent log drawer in its
default CLOSED state.

LAYOUT:

1. Standard skeleton: TopBar + Sidebar (D2 active for variety, purple accent) +
   MainArea showing D2 topic grid (3 visible cards, doesn't need to be full)

2. The KEY element of this screen: a small INDICATOR at bottom-right corner
   showing the log is available but hidden:
   - Position: fixed bottom-right, 16px from edges
   - Size: small pill, height 28px, padding 4px 10px
   - Style: bg-secondary, 0.5px border, radius 6
   - Content: small "▸" chevron icon + "agent log" text 11px + "⌘\\" hint pill
   - Has a subtle pulsing dot if there's recent activity

3. Right-corner notification dot above the indicator (slightly above):
   - Tiny circle 8px, info color
   - Means "3 new log entries since you last opened"
   - Tooltip on hover: "3 new entries"

This screen demonstrates:
- The log is ALWAYS accessible but never intrusive
- User knows when there's new activity
- ⌘\ shortcut is hinted at the trigger itself

D2 main area can be sketched lightly — that's not the focus.
The FOCUS is the bottom-right indicator. Make it elegant.

STYLE CHECK:
- Indicator is restrained, NOT a big button
- No shadow on indicator
- Pulsing dot is subtle (low opacity, slow pulse)
- Both light and dark mode

Output: this single screen with the closed-drawer indicator visible.
```

---

## § F2-S2-ADD · 抽屉打开 streaming 流式态(第二屏)

```
Keep Screen 1. Add Screen 2 to the right showing the drawer OPEN with
LIVE streaming logs.

NEW SCREEN: Drawer open · streaming state
Trigger: clicking the bottom-right indicator OR pressing ⌘\

LAYOUT:
- Same main canvas (slightly dimmed by drawer? NO — drawer is docked, doesn't overlay)
- Right side: drawer slides in, 480px wide, full height (top to bottom)

DRAWER STRUCTURE (top to bottom):

1. Sticky Header (60px, 0.5px bottom border)
   - Top row: "Session s_abc123" (mono 12px) · close button × top-right
   - Sub row: "Intent: C2.1 写脚本组合" 14px · time "09:08:02 - now (1m 38s)"
   - Bottom row: 6-stage progress strip:
     ●perceive ●reason ●act ◐observe ○audit ○emit
     Filled circles for completed stages, half-filled for current, hollow for pending

2. Scrollable log body (mono font 11px, line-height 1.7)
   Show ~12 log lines, each format:
   [time] [stage_prefix] [domain_label] [content]

   Stage prefix colors:
   - perceive: tertiary gray
   - reason: info blue
   - act/D2: purple #7F77DD
   - act/D3: teal #1D9E75
   - observe: text-secondary
   - audit: success green or danger red
   - emit: success green

   Sample lines (use these exactly):
   09:08:02 · perceive · user_input "写一条 45s 意铁亲子"
   09:08:02 · reason   · intent_extract C2.1 (0.94 confidence)
   09:08:02 · reason   · slot_fill biz=it length=45 audience=family
   09:08:03 · act/D2   · get_topic_context ↳ topic_t002
   09:08:03 · act/D3   · knowledge_search wiki/scripts/45s_pov.md ↳ 5 hits
   09:08:03 · act/D3   · get_hooks wiki/hooks/it_family.md ↳ hk_023 (8.7)
   09:08:04 · observe  · plan: 45s_pov template + hook hk_023
   09:09:38 · observe  · llm_complete 1124tok ✓
   09:09:39 · audit    · audit_script ✓ pass
   09:09:39 · emit     · Script sc_45s_pov_v3 → D3 ✓
   09:11:02 · act/D4   · detect_gaps ⚠ 硬缺口 23-25s ●
   09:11:03 · ◐ waiting for user decision...

   The last line has a pulsing ● indicator (Agent is working / waiting).

3. Bottom command bar (sticky, 0.5px top border)
   - Input field placeholder: "⌘K to send · / for commands"
   - Right: small "?" icon for shortcuts help

CANVAS LAYOUT:
- Place to right of Screen 1, same vertical alignment
- Arrow Screen 1 → Screen 2: label "click indicator OR ⌘\\"

STYLE CHECK:
- Mono font is JetBrains Mono or SF Mono, 11px
- Stage prefix has tiny color pill, 4px×6px padding, radius 4
- Time is text-tertiary
- Drawer has 0.5px LEFT border only (no shadow, not floating)
- Both light and dark mode

Output: 2 screens on canvas with arrow.
```

---

## § F2-S3-ADD · 单行展开看 JSON(第三屏)

```
Keep Screens 1 & 2. Add Screen 3 to the right: the drawer with one log
line EXPANDED to show its JSON payload.

NEW SCREEN: Drawer · expanded line state
Trigger: clicking the expand arrow on a log line

LAYOUT:
- Same canvas + drawer as Screen 2
- One specific line is expanded (use the get_hooks line):
  09:08:03 · act/D3 · get_hooks wiki/hooks/it_family.md ↳ hk_023 (8.7) ▼

- Below that expanded line, an inset JSON block (bg-secondary, 0.5px border,
  radius 6, padding 12px, indent 16px from left):
  {
    "tool": "get_hooks",
    "input": {
      "biz": "it",
      "audience": "family",
      "k": 5
    },
    "output": [
      {
        "id": "hk_023",
        "score": 8.7,
        "type": "数据型",
        "text": "5 欧睡在欧洲屋脊上"
      },
      // ... 4 more
    ],
    "latency_ms": 142
  }

- The expanded line itself has the chevron rotated to ▼
- Other lines stay collapsed
- A small "collapse" link bottom-right of the JSON block

CANVAS LAYOUT:
- To right of Screen 2
- Arrow Screen 2 → Screen 3: "click ▶ on any log line"
- Also reverse arrow Screen 3 → Screen 2: "click ▼ to collapse"

STYLE CHECK:
- JSON syntax highlighting: keys in info color, strings in success color,
  numbers in warning color (subtle, not rainbow)
- Indent and structure must be clear
- Other lines stay visible above and below the expanded one
- Both light and dark mode

Output: 3 screens on canvas with arrows.
```

---

## § F2-S4-ADD · 待决策 / 降级态(第四屏)

```
Keep Screens 1-3. Add Screen 4 showing the drawer when Agent is WAITING
for user decision (post-degradation state).

NEW SCREEN: Drawer · audit warn / waiting decision

LAYOUT:
- Same canvas + drawer as Screen 2
- Log shows the Agent has hit a gap and is now waiting:

  09:11:02 · act/D4 · detect_gaps ⚠ 硬缺口 23-25s
  09:11:02 · audit  · gap_threshold breach (0.42 < 0.6)
  09:11:03 · ◐ waiting for user decision...

  These last 3 lines are highlighted with a warning left-border (2px amber)

- A NEW section appears at the BOTTOM of the drawer body, above the input:

  ┌──────────────────────────────────────┐
  │ ⚠ Decision required                  │
  │ → see GapModal in main area          │
  │ [Open in main view]                  │
  └──────────────────────────────────────┘

  Card style: warning bg (#FAEEDA), 0.5px warning border, radius 6,
  padding 12px, takes full drawer width minus padding

- The "Open in main view" button is small ghost-style on the warning bg

- Above the input bar, a thin status strip:
  "Agent paused · awaiting your decision"
  (12px, warning text color, 0.5px top border)

CANVAS LAYOUT:
- To right of Screen 3
- Arrow Screen 2 → Screen 4: "time progression · Agent encounters gap"
- Arrow Screen 4 → main canvas: "click [Open in main view]"

STYLE CHECK:
- The "decision required" card is calm, not alarming (amber, not red)
- The waiting indicator (◐) is a slow pulse animation
- The drawer doesn't auto-scroll to bottom — user can still see prior context
- Both light and dark mode

Output: ALL 4 screens of Flow 2 on canvas with arrows.
Add caption: "Flow 2 · KP6 Transparent Agent Log · 4 states"
```

---

# 🟡 FLOW 3 · D4 + KP3 缺口决策

> **目标**:6 屏展示决策点交互范式的最佳示范。强烈建议拆 2-3 个会话做(每个会话 2-3 屏),因为决策点细节多。

---

## § F3-S1 · D4 主页 · all green covered(第一屏)

```
Build ONE SCREEN — D4 (Material Management) main, with FULL coverage state
(no gaps, all 5 segments green).

LAYOUT:

1. TopBar + Sidebar (D4 active, amber #BA7517 accent)

2. DomainHeader: "← 来自 D3 · 脚本 sc_45s_pov_v3" badge in teal (D3 color)
   showing the upstream link · "D4 素材召回" h2

3. CoverageStrip (full width, 80px tall, the HERO of D4)
   - Title: "5 段覆盖率 · 全段达标"
   - Visual: horizontal bar split into 5 segments by time:
     0-3s   开头   ████████  0.85  green
     3-15s  钩    ████████  0.90  green
     15-30s 正文  ████████  0.85  green
     30-40s CTA   ████████  0.78  green
     40-45s 结    ████████  0.95  green
   - Each segment has time range above + segment name below
   - Numbers in segment use color coding (here all green since >0.7)

4. SearchBar + Facet (40px tall)
   - Left: search input "语义搜索素材..."
   - Right: facet chips [对象][地点][时长][标签]

5. ClipGrid · grouped by segment (5 groups)
   For each segment, a sub-section:
   - Segment header: "段 ① 开头 · top 5"
   - 5 thumbnails in a row (120×120 each, 8px gap)
   - Each thumbnail has a small match-score badge bottom-left (0.92, 0.88...)
   - Hover state shows the thumbnail's right-click menu (only show on 1 card)

   Show only 2 segments fully (① and ②), others can be teaser rows.

6. Bottom action: [→ 自动粗剪] primary button (D5 blue accent on the arrow)

STYLE CHECK:
- CoverageStrip is the visual anchor — make it prominent but not gaudy
- Match-score badges use neutral bg, slightly larger text
- Thumbnails: 8px radius, 0.5px border, no shadow
- Both light and dark mode

Output: this single screen.
```

---

## § F3-S2-ADD · soft gap 软缺口态(第二屏)

```
Keep Screen 1. Add Screen 2: same D4 main BUT one segment now has a soft
gap (0.5-0.7) that doesn't block workflow.

NEW SCREEN: D4 Main · Soft Gap Warning

LAYOUT:
- Identical to Screen 1
- Differences:
  · CoverageStrip: segment ③ (15-30s 正文) is YELLOW now (0.65)
  · A subtle TOAST-style banner at top of main area (NOT modal):
    bg neutral, 0.5px top warning border, 36px tall
    Content: "段 ③ 软缺口 · 0.65 · 仍可继续 · 预估完播率影响 -3%"
    Right side: [忽略] [人工审视] small ghost buttons
  · ClipGrid for segment ③ shows the lower scores explicitly
  · Bottom [→ 自动粗剪] is still active (workflow continues)

CANVAS LAYOUT:
- Place to right of Screen 1
- Arrow Screen 1 → Screen 2: "Agent re-detects · soft gap"

STYLE CHECK:
- Banner is INFORMATIONAL, not alarming
- Workflow is NOT blocked
- Yellow segment in CoverageStrip is yellow, not red
- Both light and dark mode

Output: 2 screens on canvas.
```

---

## § F3-S3-ADD · hard gap + KP3 modal(第三屏 — 关键!)

```
Keep Screens 1-2. Add Screen 3: D4 main with HARD gap detected and the
KP3 GapModal triggered (focus locked).

NEW SCREEN: D4 Main · Hard Gap · KP3 Modal Active

LAYOUT:
- Same D4 main behind the modal (CoverageStrip shows segment ④ in RED 0.42)
- Modal overlay centered, backdrop dim 0.45 black

KP3 GAPMODAL design (THE most important component in TripFlow — make it perfect):

Modal container:
- Width 560px (NOT 480 — needs room for 3 buttons clearly)
- Height auto-fit
- Padding 24px
- Background bg-primary
- 0.5px border (NOT shadowed)
- Radius 12

Top section:
- Small label: "DECISION REQUIRED · D4" (uppercase, 11px, warning text color, letter-spacing 0.5)
- h2 (18px, weight 500): "段 ④ CTA(30-40s)· 亲子互动 · 硬缺口"
- Subtitle (14px, text-secondary):
  "替代 top-5 平均匹配度 0.42 · 阈值 0.6 · 你怎么走?"

Middle section · 3 BUTTON CARDS (the key UI):
- Layout: horizontal grid, 3 columns, 8px gap
- Each card: 
  · Min height 140px
  · 0.5px border
  · Radius 8
  · Padding 16px
  · Background bg-primary (NOT colored — that would tip the scale)
  · Hover: border becomes secondary (slightly darker), bg becomes secondary

  Card A:
    - Top: small letter "A" in info color circle (24px), "补采" h3 (16px, weight 500)
    - Body (12px, text-secondary, 3 lines):
      "PDF 拍摄单 · 暂停项目 1-3 天 · ROI 持平 · 等回拍"
    - Bottom button: "选 A · 生成拍摄单" (secondary style, full width)

  Card B:
    - Top: "B" + "删段"
    - Body: "回 D3 重写过渡 · 总时长变 39s · ROI -0.1x · 立即继续"
    - Bottom button: "选 B · 回 D3 改" (secondary style)

  Card C:
    - Top: "C" + "替代继续"
    - Body: "⚠ alt 标记 · 用 0.42 近似继续 · ROI -0.3x · 发布前再提示"
    - Bottom button: "选 C · 标记 alt 继续" (secondary style)

Bottom section (top border 0.5px, padding-top 16px):
- Left: "⌘Z · 30 分钟内可撤销" (12px, text-tertiary)
- Right: small "查看完整缺口分析" link (info color)

STYLE CHECK (THIS MODAL IS CRITICAL):
- 3 buttons MUST be equal width
- NO red color anywhere on the modal — the modal is a CALM decision space
- Red is only on the gap indicator on CoverageStrip behind
- ⌘Z hint is always visible (anti-anxiety)
- Cards do NOT have different colors (don't tip the scale toward one option)
- Action verb in each card is short (2 chars: 补采 / 删段 / 替代)
- Risk preview is one line, factual, NOT scary

CANVAS LAYOUT:
- Place to right of Screen 2
- Arrow Screen 2 → Screen 3: "Agent detects hard gap"

Output: 3 screens. THIS IS THE ANCHOR — if the modal looks wrong, the
whole product looks wrong. Iterate on this until it's right.
```

---

> ⚠️ **建议 break point**:在这里开新会话,因为后面 3 屏(决策 A / B / C 三条路径)会让 prompt 累积太多。
>
> **新会话操作**:贴 § BASE → 让它 ready → 贴 § F3-S3-RECAP(下面这个) → 然后 S4/S5/S6。

---

## § F3-S3-RECAP · 新会话起点(只做后面 3 屏时用)

```
Recap context: I'm continuing work on TripFlow's D4 + KP3 Gap Decision flow.
You've been briefed on the design system already (Linear/Cursor aesthetic,
0.5px borders, no shadows, sentence case, 5-stage status colors,
D4 = Amber #BA7517).

For this session, please rebuild the KP3 GapModal first (one screen) so I
can see your version, THEN we'll add 3 outcome screens.

Build ONE SCREEN — KP3 GapModal Active over D4 background.

[paste the full F3-S3 prompt here from the modal section onwards]
```

---

## § F3-S4-ADD · 决策路径 A · 补采清单(第四屏)

```
Keep the modal screen (Screen 3 in the original flow). Add Screen 4 showing
what happens after user picks [选 A · 生成拍摄单].

NEW SCREEN: Decision A · Reshoot Plan

LAYOUT:

1. TopBar + Sidebar (D4 still active)

2. Top status banner (full width, 48px, amber bg):
   "项目已暂停 · 等待补采素材回流 · max_proj_a8c12f"
   Right: countdown "23:51 内可撤销决策" + [↩ 改变主意] ghost button

3. PDF preview panel (centered, max-width 800px)
   Title: "补拍单 · 项目 sc_45s_pov_v3" h2
   Subtitle: "段 ④ CTA · 亲子互动 · 缺口替补"

   Document body (looks like a PDF, 0.5px border):
   ┌────────────────────────────────────┐
   │ # 补拍单                           │
   │ 项目:sc_45s_pov_v3                │
   │ 段位:④ CTA(30-40s)              │
   │ 缺口:亲子互动 · 替代分 0.42       │
   │ ─────                              │
   │                                    │
   │ ## 镜头 1                          │
   │ - 时长:8 秒                        │
   │ - 场景:亲子互动 · 火车车厢内      │
   │ - 关键元素:孩子贴窗 · 父母指点    │
   │ - 时间:白天 · 自然光               │
   │ - 备注:广角 + 中景切换            │
   │                                    │
   │ ## 镜头 2                          │
   │ - 时长:5 秒                        │
   │ - 场景:孩子的反应特写              │
   │ - 关键元素:笑容 · 惊叹            │
   │ ─────                              │
   │                                    │
   │ ## 总时长 13s                      │
   │ ## 拍摄优先级:本周内               │
   └────────────────────────────────────┘

4. Action bar (sticky bottom, 60px, 0.5px top border):
   Left: [发到拍摄群(飞书)] primary
   Right: [下载 PDF] secondary · [暂停项目] ghost · [↩ 改变主意] ghost

CANVAS LAYOUT:
- Place to right of Screen 3 (KP3 modal)
- Arrow KP3 modal → Screen 4: label "click [选 A]"
- Reverse arrow Screen 4 → KP3 modal: "click [↩ 改变主意] · 30min window"

STYLE CHECK:
- PDF panel looks document-like (NOT card-like)
- Top banner is informational, not red
- Countdown is elegant, not anxiety-inducing
- Both light and dark mode

Output: 4 screens on canvas (or screens 3-4 if continuing from RECAP).
```

---

## § F3-S5-ADD · 决策路径 B · 回 D3 重写(第五屏)

```
Keep prior screens. Add Screen 5: outcome of picking [选 B · 删段 · 回 D3].

NEW SCREEN: Decision B · Return to D3 Editor

LAYOUT:

1. TopBar + Sidebar (now D3 ACTIVE, teal accent — domain switched!)

2. Top status banner (info bg, 48px):
   "回到 D3 修改 · 段 ④ CTA 已删除 · 总时长将变为 39s"
   Right: [↩ 改变主意 · 23:48 内可撤销] ghost button

3. D3 Editor (5-segment editor)
   - Segment 1 · 开头 (0-3s): unchanged
   - Segment 2 · 钩 (3-15s): unchanged
   - Segment 3 · 正文 (15-30s): unchanged
   - Segment 4 · CTA: SHOWS DELETED STATE — strikethrough text + "已删除 · 需重写过渡"
     (background: bg-tertiary, text crossed out, slight opacity)
     ABOVE this deleted segment: yellow callout banner:
     "需要新的过渡段衔接 · Agent 已建议 2 个版本 ↓"
   - Segment 5 · 结 (40-45s): unchanged

4. Below segment 4 (in place of CTA), 2 SUGGESTION CARDS:
   "Agent 建议 · 2 个过渡版本"

   Card 1:
     - Header: "建议 1 · 直接结尾型"
     - Body (script preview, 12px text-secondary, 3 lines):
       "30-39s 结尾过渡:
        '凌晨 3 点的阿尔卑斯, 是属于我们的小秘密.'
        [音乐渐弱 · CTA 隐去]"
     - Footer: [应用此版] [听 TTS]

   Card 2:
     - Header: "建议 2 · 节奏减速型"
     - Body: similar
     - Footer buttons

5. Bottom: [应用并继续 → D4] primary · [自己重写] secondary

CANVAS LAYOUT:
- Place to right of Screen 4
- Arrow KP3 modal → Screen 5: label "click [选 B]"

STYLE CHECK:
- Domain color in sidebar SWITCHED from amber (D4) to teal (D3)
  — this visual switch reinforces "you've moved domains"
- Deleted segment 4 is visibly different (struck through, faded)
- Suggestions are NOT auto-applied — user picks one
- Both light and dark mode

Output: 5 screens on canvas.
```

---

## § F3-S6-ADD · 决策路径 C · 替代继续(第六屏)

```
Keep prior screens. Add the FINAL screen 6: outcome of picking [选 C · 替代继续].

NEW SCREEN: Decision C · Continue with Alternate

LAYOUT:

1. TopBar + Sidebar (D4 still active, amber)

2. Top banner (warning bg, 48px):
   "已用近似替代继续 · 段 ④ 标记为 ⚠ alt · 发布前会再次提醒"
   Right: countdown "23:42 内可撤销" + [↩ 改变主意] ghost

3. D4 main view RESUMED (similar to Screen 1)
   - CoverageStrip: segment ④ now shows DIAGONAL STRIPE PATTERN
     (visual indicator: this segment is "alt", not green/red)
     With small ⚠ icon and "alt" label
   - Other segments green as before

4. ClipGrid for segment ④:
   - The replacement clips (0.42 match) are highlighted with stripe pattern overlay
   - Tooltip on hover: "近似替代 · 发布前再次确认"

5. Below ClipGrid, an info card:
   "Agent 笔记 · 此次替代决策已记录到 wiki/decisions/sc_45s_pov_v3.md
    数据回流后将评估实际影响 · 后续同类缺口会优先建议同方案"
   (12px, text-secondary, bg-secondary, 0.5px border, radius 6, padding 12px)

6. Bottom action: [→ 自动粗剪] primary (now ACTIVE — workflow proceeds)

CANVAS LAYOUT:
- Place to right of Screen 5 (or below if canvas too wide)
- Arrow KP3 modal → Screen 6: label "click [选 C]"

CANVAS LAYOUT FINAL:
After this screen, the full Flow 3 (6 screens) should look like:
  S1 · S2 · S3(modal)
                ├─→ S4 (decision A)
                ├─→ S5 (decision B)
                └─→ S6 (decision C)

Use a tree/branch structure if your canvas allows. Otherwise, linear with
arrows that fork from S3.

STYLE CHECK:
- The diagonal stripe on segment ④ is the unique visual for "alt" state
- ⌘Z window countdown is in all 3 outcome screens (S4, S5, S6)
- Both light and dark mode

Output: ALL 6 screens of Flow 3 on canvas.
Add caption: "Flow 3 · D4 + KP3 Decision Pattern · 6 screens · 1 decision → 3 paths"
```

---

# § FIX · 通用纠偏话术

每屏画完都过一遍下面这些。如果 Claude Design 跑偏了,贴对应纠偏话术即可。**不要重新贴 BASE**(浪费 token,而且它会重画整个原型)。

## FIX-1 · 视觉跑偏

```
刚才的屏幕有视觉问题,只改这些,其他保留:

[问题列表]
- 用了渐变 / 阴影 / 玻璃拟态 → 删除全部,只用 0.5px border 区分层级
- 字重出现了 600/700 → 全部降到 400 或 500
- 字号有 13/15/16/20 → 改成 11/12/14/18/22 中最近的一档
- Push banner 用了红色 → 改成 warning amber #FAEEDA + #633806

请重画刚才那一屏,其他屏不动。
```

## FIX-2 · 跳转不可点

```
刚才的屏幕之间没有真跳转,只是视觉占位。请把以下按钮绑定真实跳转:

- [按钮 X] 应该跳到 Screen Y
- [按钮 Z] 应该跳到 Screen W
- 关闭按钮 × 应该返回上一屏

请只补跳转,不要重画屏幕本身。
```

## FIX-3 · 范式跑偏(最严重)

```
方向偏了。整体感觉像 chatbot / 工具栏 / Notion,这不是 TripFlow。

TripFlow 的范式特征:
1. 主屏第一眼看到的是 Agent push 过来的东西(banner + 已有数据),
   不是空白 + 输入框
2. 决策点是显式 3 选 1 互斥,不是 OK/Cancel
3. 透明日志右抽屉是底座

请检查刚才的屏幕,如果违反这 3 条中任何一条,重画那一屏。
```

## FIX-4 · 域色错用

```
域色用错了。规则:

- 域色只用在:① 侧栏当前域激活态(2px 左边条 + 文字)
              ② 跨域跳转的小标签 "← 来自 D{N}"
              ③ 透明日志中 "act/D{N}" 的 prefix
              ④ 极少量装饰(如 q-score 的小 accent)
- 其他地方一律用中性色

D 颜色对照:
D1 Coral #D85A30 / D2 Purple #7F77DD / D3 Teal #1D9E75 /
D4 Amber #BA7517 / D5 Blue #378ADD / D6 Pink #D4537E

请检查刚才的屏幕,只改错用的地方。
```

## FIX-5 · 决策卡(KP3)跑偏

```
KP3 决策 modal 没做对。检查这 4 条铁律:

1. 必须 3 个按钮(不是 2 个,不是 4 个),等宽
2. 每个按钮:粗动作词(2-3 字)+ 一行风险预测(12px)
3. 底部必须有 ⌘Z 撤销提示
4. 任意一选都要给"5 步内回主路径"的可能(visual hint:
   每张卡片或屏幕底都有"改变主意"出口)
5. 模态本身不能用红色(保持冷静决策空间),
   红色只在背景的缺口指示上

如果违反任意一条,重画 modal。
```

## FIX-6 · 屏幕不全

```
你只画了 [N] 屏,我要 [M] 屏。缺的是:
- Screen X · [name]
- Screen Y · [name]

请补出缺失的屏,放在 [位置](右边/下方),
并加箭头连接到主流程。其他屏不要动。
```

## FIX-7 · 暗色没做

```
你只画了亮色版。请在每屏下方加暗色版,
垂直对齐放在亮色版下面,方便对照。

暗色 token:
bg: #0A0A0A / #161616 / #1F1F1F
text: #EFEFEC / #9C9A92 / #6B6A65
border: rgba(255,255,255,0.08) at 0.5px

状态色暗色:深 800 stop 当 bg + 浅 100/200 当 text(反过来)
```

## FIX-8 · 文案跑偏

```
文案不对,改成"高级同事工作汇报"语气,不是 AI 助手讨好语气。

❌ "🎉 太好了!您的视频火了!"
✅ "昨天那条 TK ↑3.1× · 我已起草 3 条延伸"

❌ "抓取失败,请重试"
✅ "实时源延迟 · 已用 14 天范围"

❌ "AI 检测到一些问题"
✅ "段 ② 夸大词 · '全意大利唯一' → 建议改"

请重写所有文案,保持其他设计不变。
```

---

# § 一周节奏(给你做项目 PM 用)

每个会话只做 1 个 Flow,每屏画完验证再画下一屏。

| Day | Session | 目标 |
|---|---|---|
| 1 上午 | Flow 1 屏 1-3 | D1 主页 + I1.2 + q-score popover |
| 1 下午 | Flow 1 屏 4-5 | 归因 + empty state |
| 2 | Flow 2 屏 1-4 | KP6 透明日志 4 态 |
| 3 | Flow 3 屏 1-3 | D4 主页 + KP3 modal |
| 4 上午 | Flow 3 屏 4-6(新会话 + RECAP) | 决策 A/B/C 3 条路径 |
| 4 下午 | 整体审视 | 把 3 个 Flow 用 share link 拼接给运营/开发看 |
| 5-7 | 按 Flow 1 模板复制 | D2 / D3 / D5 / D6 主页(每天 1 个域)|

**关键节奏控制**:
- 每个会话不要超过 4-5 屏(超过会忘前面)
- 每屏画完都验证一次(不要堆积修改)
- 用 RECAP 模板开新会话时,只贴上下文摘要,不重贴 BASE

---

# § 极端兜底:连单屏都失败时

如果某一屏 prompt 也失败了,**继续拆**:

```
Step 1 · 只画"骨架": "Build the layout skeleton only — TopBar + Sidebar +
empty MainArea + DomainHeader. Don't add content yet, just the frame."

Step 2 · 加内容到 MainArea: "Now fill the MainArea with [specific section]"

Step 3 · 加交互细节: "Now add hover states, badges, and the action buttons"

Step 4 · 加暗色: "Now add the dark mode version below"
```

把"一屏"再拆成"骨架 + 3 块内容",每次只让它做一小步。

---

> 这一份 prompt pack 跟前面的 cookbook 不冲突,**配合用**:
> - **新手 / 容易失败时**:用这一份(单屏拆分版)
> - **熟练后 / 想一次成型**:用前一份(整 Flow 一次性出)
> - **HTML 输出场景**:用最早那一份 cookbook
```
