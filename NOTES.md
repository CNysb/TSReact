# 学习日志

> 每天 5 行就够。写下来的问题，才是真的被你看见的问题。

## 基线（Day 0 · 2026-12-21）

- 已熟悉的语言：Python
- JavaScript 经验：没系统写过 JS（有其他语言基础）
- 每天投入：3–4 小时
- 本次目标：工作/入职能用
- 方向：只写前端（暂不涉及 Node 后端）
- 技术栈：TypeScript（语言）+ React（框架），不写纯 JS
- 包管理器：npm（pnpm 仅作对照）
- 元旦后要做的真实任务 / 技术栈（不知道就写“未知”）：未知（目前只知道：前端，TypeScript + React）
- 我最担心的事：
  1. AI 生成的 TS 代码看不懂
- 13 天后，我希望自己能够：
  - 看懂并修改 AI 生成的 TS + React 代码，能讲清数据流并验证对错
- 我已经知道的 React / TS 关键词（不要求正确）：

## 每日记录模板

### Day X · 日期

- 今天学了：
- 今天写了（文件 / 功能）：
- 卡住的问题：
- 怎么解决的（或还没解决）：
- 明天第一件事：
- commit：

### Day 5–7 · 2026-12-28

- 今天学了：React 受控表单与校验、派生状态 `filter` / `visibleTasks`、`useEffect` + `localStorage`、`HashRouter`、`Link`、`useParams`、详情页。
- 今天写了（文件 / 功能）：
  - `src/day-04/taskForm.tsx`：新增任务表单、必填校验、错误提示
  - `src/day-04/Day4App.tsx`：`addTask`、筛选、高亮当前筛选、localStorage 持久化、路由
  - `src/day-04/taskDetail.tsx`：任务详情页
  - `src/day-04/taskCard.tsx`：标题链接到详情页
- 卡住的问题：
  - `useState` 一开始写在了组件外
  - `preventDefault()` 不会停止函数执行，校验失败后还需要 `return`
  - React 19.3 的 `onSubmit` 使用 `SubmitEvent<HTMLFormElement>`
  - 筛选按钮的 `value` 写错成 `'all'`，导致重复 key
  - Neovim 里出现了旧文件名大小写的 buffer 冲突
- 怎么解决的：
  - Hook 移回组件内部
  - 校验失败先 `setError` 再 `return`
  - 用 `SubmitEvent` 匹配当前 React 类型
  - 把“已完成”的筛选值改为 `'done'`
  - 重启 Neovim / 统一文件名和 import 大小写
- 明天第一件事：安装 Vitest + React Testing Library，给新增、切换、筛选写测试。
- commit：`c9571b4`、`5814211`、`17d8526`

## 复盘节点

### Day 3 复盘 · 2026-12-24
- TS 运行时基础里我还没真正理解的概念：
- 我能复述的三个点：
- 接下来要补的：

### Day 7 复盘 · 2026-12-28
- 我能不看教程写出的 React 功能：任务列表（`map` + `key`）、状态切换、受控表单与校验、筛选、`localStorage` 持久化、`HashRouter` 详情页。
- 我最怕 React 的什么：Hooks 调用规则、state 更新时机、事件类型、路由刷新与部署配置。
- 接下来要补的：Vitest / React Testing Library 测试、单条任务的编辑和删除、部署。

### Day 10 复盘 · 2026-12-31
- 最终项目还差什么：
- 哪些地方我在“抄”而不是“会”：
- 剩下 3 天怎么补：

### Day 13 验收 · 2027-01-03
- 最终项目地址：
- 3 个薄弱点：
- 入职后 30 天要继续学的：
