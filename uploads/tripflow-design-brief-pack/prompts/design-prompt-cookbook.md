# Prompt Cookbook · 给你用的提示词模板

> 把这个 pack 喂给 Claude 时,别只贴文件,贴的同时要给"清晰的指令"。这一份是 9 个高频任务的 prompt 模板,**复制粘贴 + 替换占位符即可**。

---

## 通用框架(每次都用)

```
[ROLE]   你是 TripFlow 的高级产品设计师,擅长 Linear/Cursor/Raycast 风格的
         Agent-first 工作台设计。

[CONTEXT]  我会先贴几个 brief 文件作为上下文。请仔细阅读后再开始设计。
           设计语言、交互模式、信息架构必须严格遵循 brief。

[TASK]   {具体任务,见下方模板}

[OUTPUT]  单文件 HTML + Tailwind CDN + Lucide Icons,可直接在浏览器打开预览。
          - 不要使用 React 构建工具(避免编译)
          - 用 HTML + 原生 JS + Tailwind 即可
          - 必须支持暗色模式(class 切换)
          - 主区最大宽 1280px,桌面优先
          - 文件名:{task-slug}.html

[CONSTRAINTS]
- 不要发明新的色值 / 圆角 / 字号(严格用 02-design-language.md)
- 不要任何 ✨ / 🤖 / 🎉 装饰图标
- 不要 chat-only 界面 / 不要填表单式交互
- 失败状态必须有降级,不能"出错请重试"
- 每个组件实现 5 状态(empty / loading / normal / error / timeout)

[DELIVER]  先告诉我你打算怎么布局(2 句话),再产出 HTML。
```

---

## 模板 1 · 设计单个域的完整原型

**最常用。适合场景**:让 Claude 设计 D1 / D2 / ... / D6 任意一个域的完整原型。

### 贴什么材料

```
1. core/01-product-and-paradigm.md
2. core/02-design-language.md
3. core/03-interaction-patterns.md
4. core/04-information-architecture.md
5. domains/D{N}-xxx.md   ← 选对应那一个
```

### 说什么

```
[TASK] 基于以上 brief,产出 D{N} {域名} 的完整原型。

包含:
1. 域主页(默认页)
2. 至少 1 个核心意图页(优先 ⭐ 标记的)
3. 1 个关键页 / 关键交互(决策点 / 详情展开 / Modal)
4. 域间流入流出的视觉提示(顶部"来自 X"标签 / 底部"→ 进入 Y"按钮)
5. Agent 透明日志抽屉(右侧,可调出)

要求:
- 单文件 HTML
- 主页 + 子页用同一文件内的 view 切换(顶部导航 / hash 路由皆可)
- 5 状态完整体现(可用按钮切换不同状态做演示)
- 暗色模式切换按钮
```

---

## 模板 2 · 设计单个关键页(KP1-KP6)

**适合场景**:专注做某个高密度交互页面,如 KP3 缺口决策、KP4 时间轴。

### 贴什么材料

```
1. core/01-product-and-paradigm.md
2. core/02-design-language.md
3. core/03-interaction-patterns.md
4. domains/D{N}-xxx.md(对应所属域)
```

### 说什么

```
[TASK] 基于以上 brief,设计 KP{N} {关键页名} 的完整原型,包含 5 状态详图。

参考 brief 中提到的体验地图 v2 · F16 · KP{N} 节,但**严格遵循我的设计语言**
(Linear/Cursor 风格,而非体验地图原图的视觉)。

要求:
- 单文件 HTML
- 5 个 view 切换:state-empty / state-loading / state-normal / state-error / state-timeout
- 顶部用 segmented control 切换 view
- 关键交互可点击演示(如三键决策、撤回倒计时、字幕错位修正)
- 暗色模式切换
```

---

## 模板 3 · 设计跨域动线(主流程的某一段)

**适合场景**:做"璐璐一天"中的某一段端到端动线,如 D2→D3→D4。

### 贴什么材料

```
1. core/ 全部 4 个文件
2. domains/D2 + D3 + D4(动线涉及的 3 个域)
```

### 说什么

```
[TASK] 设计「从 D2 选题 → C2.1 写脚本 → C3.1 找素材」端到端动线的原型,
对应主流程节点 09:04 → 09:08 → 09:18。

要求:
- 单文件 HTML,3 屏切换(用顶部进度指示器表示当前在哪一步)
- 每屏切换时,Bridge 对象有视觉飞入动画(500ms 位移 + 透明度过渡)
- 透明日志抽屉同步流式追加,显示跨域调用记录
- 顶部展示当前 session 的整体进度(主流程 13 节点中的位置)

不要:
- 把 3 屏做成完全独立的页面(那就失去了"动线"感)
- 中间的过渡省略(必须能看出跨域流转的视觉提示)
```

---

## 模板 4 · 设计某个分支兜底流程

**适合场景**:做 8 个 Branch 中的某一个,如 B4 缺口 / B8 撤回。

### 贴什么材料

```
1. core/ 全部
2. 涉及的 domain brief
```

### 说什么

```
[TASK] 设计 B{N} {分支名}的完整流程原型。

参考 brief 中:
- core/03-interaction-patterns.md 中提到的 B{N} 设计要点
- 体验地图 v2 · F08-F15 中的 B{N} 时间序展开

要求:
- 单文件 HTML,展示 7-10 个步骤的状态流转
- 每个步骤一个 view,可顺序切换(也可允许"跳到任意步")
- 关键决策点有 ⌘Z 撤销提示
- 失败 / 降级时的 UI 必须给出"回到主路径"的出口
```

---

## 模板 5 · 设计单个组件原子(Button / Card / Modal 等)

**适合场景**:确定基础组件库时,先把核心 8 个原子做出来。

### 贴什么材料

```
1. core/02-design-language.md(只贴这一个就够,组件原子在这里)
```

### 说什么

```
[TASK] 产出 TripFlow 组件原子库的可视化展示页,
包含:Button / Card / Input / Badge / Toast / Modal / Drawer / Tabs 共 8 个原子组件。

每个组件展示:
- 所有变体(如 Button 的 primary / secondary / ghost / danger × sm/md/lg)
- 5 状态(default / hover / active / disabled / focus)
- 亮色 + 暗色两版

要求:
- 单文件 HTML,顶部按组件分 tab
- 每个变体下方标注名字 + Tailwind class(供后续开发复用)
- 一个全局亮/暗切换按钮
```

---

## 模板 6 · 设计透明日志抽屉(KP6,跨域共用)

**适合场景**:这是所有意图的公共底座,优先做。

### 贴什么材料

```
1. core/01 + 02 + 03(必读)
```

### 说什么

```
[TASK] 设计 KP6 透明日志抽屉的完整原型。

要求:
- 单文件 HTML,模拟一次完整的 C2.1(选题→写脚本)session
- 流式逐行追加(用 setTimeout 模拟,每行 200-500ms 间隔)
- 6 阶段着色严格遵循设计语言
- 长任务有跳动 ● 指示符 + ETA
- 每行可点击展开看完整 input/output(展开后用 mono 字体显示 JSON)
- 抽屉宽 480px · 右侧滑入 · 透明遮罩 0.45 黑

包含:
- 至少 12-15 行日志
- 至少 1 个错误降级的样例(audit warn)
- 至少 1 个 LLM 长任务(显示 ETA + ●)
- 底部命令输入框(占位,⌘K 提示)
```

---

## 模板 7 · 设计命令面板(⌘K)

**适合场景**:Pull 入口,跨域共用。

### 贴什么材料

```
1. core/01 + 02 + 04
```

### 说什么

```
[TASK] 设计 ⌘K 命令面板的完整原型。

要求:
- 单文件 HTML,默认 ⌘K 触发(也可按页面按钮)
- 输入框 + 4 段结果分组(Recent / Pinned / Suggested / Intents)
- 输入"写一条 45s 意铁亲子" → 实时识别为 I3.1,在结果中高亮(域色 prefix)
- 键盘导航 ↑↓⏎ Esc
- 底部快捷键提示

参考 Linear / Raycast 的紧凑感,不要 Spotlight 那种臃肿。
```

---

## 模板 8 · 让 Claude 改稿(原型出来后)

**适合场景**:Claude 第一版有问题,需要改。

### 说什么(不要重新贴 brief)

```
你刚才出的原型有以下问题,请只改这些,其他保留:

1. {具体问题 1,如"决策卡只有两个按钮,brief 要求三键互斥"}
2. {具体问题 2,如"P0 banner 用了红色,brief 规定 warning = 琥珀色"}
3. {具体问题 3}

改完输出完整新版 HTML(不要只输出 diff),保留之前的所有正确部分。
```

### 常见纠偏话术(Claude 容易跑偏的方向)

| Claude 跑偏 | 纠偏话术 |
|---|---|
| 出了 chat-only 界面 | "TripFlow 不是 chatbot · 应该是 Agent 工作台 · push 是默认态。重读 01-product-and-paradigm.md § Push" |
| 用了渐变 / 阴影 / 玻璃拟态 | "禁止任何 box-shadow / linear-gradient / backdrop-blur · 重读 02-design-language.md § 调性" |
| 出了 ✨ / 🤖 装饰 | "禁止任何暗示 AI 感的装饰图标 · 重读 02 § 文案语气" |
| "出错请重试"文案 | "永远不出现死胡同失败 · 必须三级降级 · 重读 03 § Pattern 4" |
| 决策卡两个按钮 | "决策点必须三键互斥 + 一句话风险预测 · 重读 03 § Pattern 2" |
| 没做暗色模式 | "暗色模式必须同时设计 · 重读 02 § 9" |
| 把 38 意图做成菜单栏 | "意图不是菜单 · 是从 push / 决策点 / ⌘K 三种入口触发的 · 重读 04 § 5" |

---

## 模板 9 · 让 Claude 评审/审稿(自检)

**适合场景**:原型出来后让 Claude 自己回头检查。

```
请用 03-interaction-patterns.md 末尾的「设计自检清单」+ 对应 domain brief
末尾的「设计自检」逐条评审你刚出的原型。

逐项给出:
- ☑ / ☐ / ⚠
- 不通过的项 → 具体改进建议

如果 ⚠ 或 ☐ 项 ≥3 个,直接出修改后的新版本。
```

---

## 工作节奏建议

### 一周节奏(供你参考)

```
Day 1  · 贴 core 全部 + D1 brief → 出 D1 主页 + I1.2 完整原型(M1 必做)
Day 2  · 同上,出 KP6 透明日志(独立做,跨域共用)
Day 3  · 出 D2 主页 + KP2 选题卡 + C2.1 跨域动线(D2→D3)
Day 4  · 出 D3 编辑器 + I3.4 钩子抽屉 + 预审 Modal
Day 5  · 出 D4 主页 + KP3 缺口决策(三键卡)
Day 6  · 出 D5 时间轴 + KP4 字幕修正
Day 7  · 出 D6 排程面板 + KP5 撤回窗 + I6.5 数据回流 push
```

7 天出齐主线原型,后续 38 意图按 brief 复制扩展。

### 评审建议

每出一个原型,问自己 3 件事:
1. **如果璐璐第一次打开,30 秒内能不能用?**(不能 → 退回)
2. **她最难受的 2 个时刻(B4 缺口 / B8 撤回)有没有"有路可走"的感觉?**
3. **关掉透明日志,Agent 在做什么她还知道吗?**(应该:核心还知道,细节看日志)

---

> **最后提醒**:这个 pack 是设计输入,**不是产品需求文档**。Claude 出原型时如果发现 brief 跟实际场景冲突,**让它先反馈,不要硬上**。
