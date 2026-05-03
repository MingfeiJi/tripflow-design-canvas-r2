# 02 · Design Language

> 视觉 tokens、组件原子、调性参考。设计 Claude 必须严格遵循,不要自己发明新的色值/圆角/阴影。

---

## 1. 调性 · Linear / Cursor / Raycast 语境

| 维度 | 我们这样 | 不要这样 |
|---|---|---|
| 信息密度 | 高密度,少留白 | 大留白、海报感 |
| 视觉重量 | 0.5px 边框 + 平面色块 | 阴影 / 渐变 / 玻璃拟态 |
| 字重 | 只用 400 / 500 两档 | 700 黑体 / 多字重交错 |
| 字号 | 11/12/14/18/22 五档,主字体 14 | 字号系统混乱 |
| 圆角 | 6/8/12 三档 | 大圆角(>16px)/ 全直角 |
| 颜色 | 中性 90% + 状态 5% + 域色 5% | 满屏品牌色 / 多彩混用 |
| 装饰元素 | 几乎为零 | 插画 / emoji / 渐变光晕 |
| 暗色模式 | **必须支持,设计时同时考虑** | 只做亮色后转暗色 |

**判断标准**:把界面截图灰度化,信息层级依然清晰 = 合格。

---

## 2. 色板

### 2.1 中性色(主导色,占 90%)

| Token | 亮色 | 暗色 | 用途 |
|---|---|---|---|
| `--bg-primary` | `#FFFFFF` | `#0A0A0A` | 主背景、卡片 |
| `--bg-secondary` | `#F7F7F5` | `#161616` | 次背景、metric card |
| `--bg-tertiary` | `#F0EFEB` | `#1F1F1F` | 三级背景、分组 |
| `--text-primary` | `#1A1A1A` | `#EFEFEC` | 主文字 |
| `--text-secondary` | `#5F5E5A` | `#9C9A92` | 次文字 |
| `--text-tertiary` | `#888780` | `#6B6A65` | 提示、占位 |
| `--border-tertiary` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.08)` | 默认边框(0.5px) |
| `--border-secondary` | `rgba(0,0,0,0.15)` | `rgba(255,255,255,0.15)` | hover 边框 |

### 2.2 状态色(语义,占 5%)

| Token | 亮色填充 | 亮色文字 | 用途 |
|---|---|---|---|
| `--info` | `#E6F1FB` | `#0C447C` | 进行中、提示 |
| `--success` | `#EAF3DE` | `#27500A` | 完成、通过 |
| `--warning` | `#FAEEDA` | `#633806` | **Push P0 推荐**、降级提示 |
| `--danger` | `#FCEBEB` | `#791F1F` | 错误、硬缺口、撤回 |

**严格约束**:
- 警告/危险色**不要随便用**,只在真的需要用户决策时出现
- **Push P0 = warning 色调**(琥珀/温暖),不要用红色(那会让用户紧张)

### 2.3 域色(分类,占 5%)

每个域有独特色调,用于侧栏 / Bridge 流转 / 透明日志中的 `act/D{N}`:

| 域 | 色相 | 16 进制(亮) | 语义 |
|---|---|---|---|
| D1 爆款抓取 | Coral | `#D85A30` | 已经火的(热) |
| D2 选题洞察 | Purple | `#7F77DD` | 还没火的(预测) |
| D3 脚本创作 | Teal | `#1D9E75` | 创造(生长) |
| D4 素材管理 | Amber | `#BA7517` | 仓储(沉淀) |
| D5 剪辑生产 | Blue | `#378ADD` | 工业(制造) |
| D6 审核发布 | Pink | `#D4537E` | 出口(临界) |

**约束**:域色**只在域内有少量出现**(侧栏激活态、Bridge 标识、日志 prefix),不要泛滥到主区。

---

## 3. 字体 · 字号 · 行高

```css
--font-sans: "Inter", "Anthropic Sans", -apple-system, sans-serif;
--font-mono: "JetBrains Mono", "SF Mono", monospace; /* 透明日志专用 */
```

| 用途 | 字号 | 字重 | 行高 |
|---|---|---|---|
| 大数字(metric) | 22px | 500 | 1.2 |
| 标题 H2 | 18px | 500 | 1.3 |
| 正文 / 主字 | 14px | 400 | 1.5 |
| 小字 / 次要 | 12px | 400 | 1.5 |
| 标签 / hint | 11px | 400 | 1.4 |

**约束**:不要出现 13px、15px、16px 这类中间值。不要出现 600/700 字重(对比 Notion 那种厚重感不要)。

---

## 4. 间距 · 圆角 · 边框

### 间距(4 倍数原则)

```
4px / 8px / 12px / 16px / 24px / 32px
```

- 组件内 gap:8px / 12px
- 区块内 padding:16px / 24px
- 区块间 margin:16px / 24px
- 不要用 5/10/15/20

### 圆角

```
--radius-sm: 6px   /* 按钮、badge、tag */
--radius-md: 8px   /* card、input、modal */
--radius-lg: 12px  /* 大卡片、容器 */
```

不要用:2px、4px、16px+。**不要全圆角(rounded-full)**,除非头像。

### 边框

- **默认 0.5px** (`var(--border-tertiary)`)
- hover/focus 时升级到 0.5px (`var(--border-secondary)`)
- **强调态(featured)用 2px 实色**(唯一例外,如 Push P0 banner 边框)
- **不允许阴影 / box-shadow**(focus ring 除外:`0 0 0 2px var(--info)`)

---

## 5. 组件原子库(M1 必备)

每个原子组件,设计 Claude 出原型时**必须实现 5 个状态**:default / hover / active / disabled / focus。

### 5.1 Button

```
变体 · primary / secondary(默认)/ ghost / danger
尺寸 · sm 28px / md 32px / lg 40px
```

- primary:深色填充(text-primary 背景 + 反色文字)
- secondary:0.5px 边框 + 透明背景 + hover 变 bg-secondary
- ghost:无边框 + hover 变 bg-secondary
- danger:0.5px danger 边框 + danger 文字
- **如果点击触发 sendPrompt 类操作**:文字尾部加 `↗`

### 5.2 Card

```
变体 · raised(白底+边框)/ flat(secondary 底)/ featured(2px info 边框)
padding · 12px / 16px / 20px
```

- raised:`bg-primary` + 0.5px 边框 + radius-md
- flat:`bg-secondary` + 无边框 + radius-md(用于 metric card)
- featured:同 raised + 2px `--info` 边框(强调)

### 5.3 Input

```
高度 36px · 14px 字号 · 0.5px 边框 · radius-md · 12px 内 padding
```

- 默认:边框 tertiary
- focus:`0 0 0 2px var(--info)` ring
- error:边框 danger

### 5.4 Badge / Tag / Chip

```
高度 20px · 11px 字号 · radius-sm · 4px×8px padding
```

变体按色:`badge-info` / `badge-success` / `badge-warning` / `badge-danger` / `badge-neutral`

文字色用对应色板的**深 800 stop**,不是黑色。

### 5.5 Toast / Notification

- 右下角 / 顶部居中
- 自动消失 4-5 秒
- 不堆叠超过 3 个
- success / info / warning / danger 四色

### 5.6 Modal · 全屏遮罩

- 遮罩:`rgba(0,0,0,0.45)`
- 弹层:radius-lg + bg-primary + 24px padding + max-width 480px
- **决策点 Modal 例外**:见 `03-interaction-patterns.md` § 决策点

### 5.7 Drawer · 抽屉(右侧)

- 宽度 400-480px
- 透明日志 KP6 用这个
- 顶部 sticky header + 滚动正文
- 关闭按钮 + ⌘\\ 快捷键

### 5.8 Tabs

横向 tabs · 12px 字号 · 28px 高度 · 激活态:下划线 2px (text-primary 色) · **不要用胶囊感按钮组**

### 5.9 Sidebar

- 宽度 88-220px(可折叠)
- 项:6px padding · 11px 字号 · radius-sm · hover bg-secondary
- 激活态:bg-info + text-info(对应域色)

### 5.10 Skeleton(loading 占位)

- 用 `bg-tertiary` 实色块,**不要 shimmer 动画**(那种波光效果太花)
- 高度匹配真实内容,留出大致形状

---

## 6. 动画 · 过渡

```
hover/focus:200ms ease-out
modal/drawer 进出:300ms ease-out
透明日志逐行追加:即时(无动画,只用流式打字效果)
Bridge 流转(域间):500ms cubic-bezier(0.4, 0, 0.2, 1)
```

**禁止**:bounce、spring、>500ms 的动画、carousel 自动轮播。

`prefers-reduced-motion: reduce` 时所有动画降级到 0ms。

---

## 7. 图标

- 用 **Lucide Icons**(`lucide-react`)
- 16px(组件内联)/ 20px(独立按钮)
- 描边 1.5px(默认)
- **禁止 emoji** 作为功能性图标(emoji 只在用户内容里出现,如选题 title)
- **禁止 ✨ 闪光、🤖 机器人、🎉 庆祝** 这类暗示"AI 感"的装饰图标

---

## 8. 文案语气

| 场景 | 我们这样写 | 不要这样写 |
|---|---|---|
| Push 推荐 | "昨天那条 TK ↑3.1× · 我已起草 3 条延伸" | "🎉 太棒了!您的视频火了!点击查看 AI 智能推荐!" |
| 错误降级 | "实时源延迟 · 已用 14 天范围" | "抓取失败,请重试" |
| 决策卡 | "硬缺口 · 替代 0.42 低于阈值 · 选一个" | "AI 检测到一些问题,需要您处理" |
| 透明日志 | `act/D3 · knowledge_search ↳ 5 hits` | `🤖 正在用 AI 神奇地为您搜索...` |

**总原则**:像高级同事的工作汇报,**专业、简洁、克制、有数据**。不要"AI 助手"那种讨好语气。

---

## 9. 暗色模式约束

- 设计每屏时**亮 / 暗两版同时存在**
- 用 CSS 变量,**不要硬编码 hex**
- 暗色背景层级:`#0A0A0A` → `#161616` → `#1F1F1F`(从主到次)
- 状态色在暗色下用**深 800 stop 当背景 + 浅 100/200 当文字**(反过来)
- 决策点 / Push 在暗色下依然要"跳出来" — 边框加重一档

---

## 10. 全局布局栅格

- 桌面优先,移动端 M3 再考虑
- 主区域最大宽 1280px,内容居中
- 侧栏:88px(收起)/ 220px(展开)
- 主区:flex-1
- 右抽屉:400-480px(覆盖主区,不挤压)
- **断点**:`md: 768px / lg: 1024px / xl: 1280px`(只用 Tailwind 默认这三档)
