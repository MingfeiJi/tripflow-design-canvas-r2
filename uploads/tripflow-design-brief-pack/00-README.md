# TripFlow Design Brief Pack

> **这个 pack 是什么**:把 TripFlow 的产品判断、范式、视觉语言、交互模式拆成可单独喂给 Claude(或其他设计 AI)的输入材料,产出 6 个域 × 38 意图的完整原型体系。
>
> **不是**:产品需求文档 / 开发规范 / 验收标准。那些已经在 `tripflow-experience-map`、`tripflow-38-intents`、`tripflow-ops-playbook` 里了,这个 pack **不重复**那些内容,只补设计端缺的部分。

---

## 文件清单

```
tripflow-design-brief-pack/
├── 00-README.md                       ← 你现在在这
├── core/                              ← 必读三件套(每次设计都贴)
│   ├── 01-product-and-paradigm.md     产品+用户+范式(从 Pull 到 Push)
│   ├── 02-design-language.md          视觉 tokens + 组件原子 + 调性
│   ├── 03-interaction-patterns.md     6 个交互模式 + 5 状态 + 8 分支
│   └── 04-information-architecture.md 全局布局 + 13 节点主流程
├── domains/                           ← 按需贴(设计某个域时)
│   ├── D1-viral-capture.md
│   ├── D2-topic-insight.md
│   ├── D3-script-creation.md
│   ├── D4-material-management.md
│   ├── D5-edit-production.md
│   └── D6-publish.md
└── prompts/
    └── design-prompt-cookbook.md      ← 给你用的 prompt 模板
```

---

## 怎么用 · 3 种工作流

### 工作流 A · 设计某个域的完整原型(最常用)

**贴给 Claude 的材料**:
1. `core/01-product-and-paradigm.md`
2. `core/02-design-language.md`
3. `core/03-interaction-patterns.md`
4. `core/04-information-architecture.md`
5. `domains/D{N}-xxx.md`(对应那个域)

**说的话**(prompt 模板见 `prompts/design-prompt-cookbook.md` § 1):
> 基于以上 brief,产出 D{N} 域的完整原型,包含 **主页 + 关键意图 + 关键页 + 域间流转**。用 HTML + Tailwind 输出,单文件,可直接预览。设计语言严格遵循 `02-design-language.md`。

### 工作流 B · 设计某个跨域的关键页/组件

**贴给 Claude 的材料**:`core/` 全部 4 个文件 + 涉及的域 brief

**说的话**:见 cookbook § 2

### 工作流 C · 设计跨域动线(从 D1 流转到 D6 的端到端)

**贴给 Claude 的材料**:`core/` 全部 + 6 个 domain brief 全部(或者按动线只贴涉及的)

**说的话**:见 cookbook § 3

---

## 设计师/Claude Design 看到这个 pack 应该有的第一反应

> "这是一个 Agent-first 的工作台,不是 Tool-first 的工具栏。我设计的每一屏,Push 是默认态,用户的注意力被引导到决策点,Agent 在做什么是透明的。视觉密度像 Linear/Cursor,不像 Notion/Slack。"

如果 Claude 出来的原型不像这一句,**退回去贴 `core/01-product-and-paradigm.md` 重看**。

---

## 不在这个 pack 里的东西(去原文档查)

| 你需要的 | 去哪查 |
|---|---|
| 38 个意图的工具调用、数据流、痛点 | `tripflow-38-intents` |
| 13 节点主流程的 P50/P95、机会点、成功指标 | `tripflow-experience-map` F01 |
| 6 关键页 KP1-KP6 的 5 状态详图 | `tripflow-experience-map` F16 |
| I1.2 仿写候选的运营手册 / Prompt 双稿 | `tripflow-ops-playbook` § 1 |

这些是**业务真相**,这个 pack 是**设计转译**。两份配合看。
