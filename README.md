# TS + React 13 天入职冲刺

> 目标：**2027-01-03（元旦假期结束）之前**，达到在现有 TypeScript + React 项目里  
> **能读、能改、能排错、能提交** 的水平。
>
> 起点：有其他语言经验，没写过 JS/TS · 每天 3–4 小时 · 目标：工作/入职能用  
> 环境：Node 26 / npm 11 / React 19 / TypeScript 7 / Vite 8
>
> 包管理器：**npm**（公司使用 npm；pnpm 只在概念对比时提）。
>
> 所有练习、组件和示例都使用 **TypeScript（.ts/.tsx）**，不写纯 JS 文件。  
> 第 1–2 天讲的是 TypeScript 的运行时行为（对象、数组、Promise），因为类型在运行时会被擦除，底层仍是 JS 的行为。

13 天不能“精通”，但足够把你送到能干活的位置：看得懂项目结构，能补一个带类型的列表/表单/请求，能定位常见错误，能提交可 review 的代码。

> 你最担心的是“AI 生成的 TS 代码看不懂”。这已经被纳入计划：每天 10 分钟的反刍练习 + Day 8 专门读代码。方法和检查清单见 [docs/reading-ai-code.md](./docs/reading-ai-code.md)。

## 先跑起来

依赖已经装好。现在只需要：

```bash
npm run dev
```

打开终端显示的地址，会看到这个冲刺的打卡面板。面板会根据系统日期显示“今天”，进度存在浏览器 `localStorage` 里。

```bash
npm run build          # 类型检查 + 生产构建
npm run lint           # 代码检查
npm run practice:check # 检查 practice/ 下的 TypeScript 类型
npm run practice:test  # 跑 practice/ 下的练习测试
```

> 初始 `npm run practice:test` 会失败 6 个，这是**故意的**：它们就是 Day 1 要你实现的函数。

## 现在：Day 0（今晚，60–90 分钟）

- [ ] 打开打卡面板，确认能看到 Day 0 和完整 13 天清单
- [ ] 跑一次 `npm run build` 和 `npm run lint`，确认都通过
- [ ] 打开 [NOTES.md](./NOTES.md)，完成“基线”
- [ ] 在“元旦后真实任务/技术栈”里写下你知道的信息（不知道就写“未知”）
- [ ] 随便改一行文案，然后 `git add . && git commit -m "docs: day 0 baseline"`，熟悉一次提交
- [ ] 今晚只做这些，不要急着看视频

## 每天固定节奏（约 3.5–4 小时）

| 时间 | 做什么 |
| --- | --- |
| 20 分钟 | 回看昨天的笔记和错误，不看新内容 |
| 60 分钟 | 读官方文档当天章节，边读边在编辑器里试 |
| 90–120 分钟 | 动手完成当天的“必须产出” |
| 20 分钟 | 写 NOTES：今天学了什么、卡在哪、明天第一件事；合上解释，用 5 行讲清今天一段代码的数据流 |
| 10 分钟 | `npm run typecheck`、`npm run practice:check`、`npm run lint`，然后 commit |

**规则：当天没有可运行代码，不算学完。不要连续看 2 小时视频。**

## 13 天计划

| Day | 日期 | 主题 | 当天必须产出 |
| --- | --- | --- | --- |
| 0 | 12/21 | 准备：跑起来 + 摸底 | 项目可运行、NOTES 基线、第一次 commit |
| 1 | 12/22 | TS 运行时基础 1：值与函数 | 完成 `practice/day-01.ts` 的 6 个函数，测试全过 |
| 2 | 12/23 | TS 运行时基础 2：异步与模块 | 完成 `practice/day-02.ts` 的 `loadUser` / `loadUsers`，测试全过 |
| 3 | 12/24 | TypeScript 核心 | 完成 `practice/day-03.ts` 的类型，`npm run practice:check` 通过 |
| 4 | 12/25 | React 核心 | 完成 `src/day-04/Day4App.tsx` 的任务列表 + 切换状态，页面可交互 |
| 5 | 12/26 | 表单与状态 | 新增/编辑/筛选任务，校验错误可见 |
| 6 | 12/27 | 副作用与数据请求 | 请求列表，包含 loading/error/空状态 |
| 7 | 12/28 | 路由与应用结构 | 多页任务应用，详情页可通过 URL 访问 |
| 8 | 12/29 | 读懂 AI 生成/现有代码 | 读一段现有代码，写 1 页数据流笔记 |
| 9 | 12/30 | 测试与调试 | 3 个行为测试 + 修复 2 个 bug |
| 10 | 12/31 | 终项目 1：需求与数据层 | 项目骨架 + 数据层 + 列表页 |
| 11 | 01/01 | 终项目 2：交互闭环 | CRUD 闭环 + 持久化 |
| 12 | 01/02 | 终项目 3：打磨与交付 | 线上可访问的演示 + build/test 通过 |
| 13 | 01/03 | 验收与查漏 | 验收清单通过，写下 3 个薄弱点和后续计划 |

### 三个阶段的侧重点

- **Day 0–3：TS 运行时与类型底座。** 不是把所有语法学一遍，而是学会 React 天天要用的那部分：对象/数组的不可变更新、函数与闭包、模块、Promise/async、类型收窄。
- **Day 4–7：React 核心。** 组件、props、state、表单、副作用、请求、路由。每个概念都要落到一个小功能里。
- **Day 8–13：像工作一样写。** 读现有代码、写测试、做需求、构建部署、验收。重点从“会写”转向“能交付”。

> 本计划只覆盖前端，暂不安排 Node/后端内容。如果元旦后实际项目是 **Next.js**，第 7 天把 React Router 换成 App Router 入门；否则按当前 Vite SPA 计划走。把实际技术栈写进 NOTES，我来帮你对焦。

## Day 1 具体做法（12/22）

1. 读 [docs/ts-runtime-basics.md](./docs/ts-runtime-basics.md) 的“值 vs 引用”“函数与闭包”“数组方法”三节。不要通读整篇。
2. 打开 [practice/day-01.ts](./practice/day-01.ts)，按注释逐个实现。
3. 每实现一个就跑一次：

   ```bash
   npm run practice:test
   ```

4. 6 个测试全过以后，再跑 `npm run practice:check`，确认没有类型错误。
5. 打开 [src/App.tsx](./src/App.tsx)，找出 3 个你在练习里用过的模式（`filter`、`includes`、展开运算符 `...`），在 NOTES 里各写一句话解释。
6. 写 NOTES，commit。

卡住超过 20 分钟时，不要继续盯着：把**报错、你的思路、最小复现代码**发给我。卡住是正常的，但不要让一个 bug 吃掉一晚上。

## Day 2 具体做法（12/23）

1. 读 [docs/ts-runtime-basics.md](./docs/ts-runtime-basics.md) 的“6. 模块：import / export”和“7. Promise、async / await”两节。
2. 打开 [practice/day-02.ts](./practice/day-02.ts)，**先只实现 `loadUser`**。
3. 运行：

   ```bash
   npm run practice:test
   ```

   预期：Day 1 的 6 个通过，`loadUser` 的 3 个通过，`loadUsers` 的 2 个失败。

4. `loadUser` 通过后，再实现 `loadUsers`。提示：它需要 `Promise.all`。
5. 全部测试通过后，跑 `npm run practice:check`，写 NOTES，commit。

Day 2 测试使用注入的 `fetcher`，不会真的访问网络。真正的浏览器请求会在 Day 6 的 React 练习里再做一次。

## Day 3 具体做法（12/23，提前一天）

1. 读 [docs/ts-for-react.md](./docs/ts-for-react.md) 的第 3–7 节：联合类型、收窄、`type`/`interface`、泛型、工具类型。
2. 打开 [practice/day-03.ts](./practice/day-03.ts)，把 6 个 `any` 换成真实类型：
   - `TaskStatus`
   - `TaskPriority`
   - `Task`
   - `TaskDraft`
   - `TaskPatch`
   - `TaskResult`
3. 运行：

   ```bash
   npm run practice:check
   ```

   它会同时检查 [practice/day-03.typecheck.ts](./practice/day-03.typecheck.ts)。

   这个文件里的 `@ts-expect-error` 表示“下一行必须报错”。如果你的类型写得太宽（例如还是 `any`），这些指令会变成“未使用”，tsc 也会报错。

4. 类型检查通过后，跑 `npm run practice:test`，确认 Day 1/2 的 11 个测试仍然通过。
5. 写 NOTES，commit。

> 你比计划提前，所以 1 月 3 日会多出缓冲。

## Day 4 具体做法（12/23，提前）

Day 4 用的是独立页面，不会影响打卡面板。先打开：

<http://127.0.0.1:5173/day4.html>

1. 阅读 [src/day-04/Day4App.tsx](./src/day-04/Day4App.tsx) 的 TODO 注释。
2. 数据在 [src/day-04/data.ts](./src/day-04/data.ts)，样式在 [src/day-04/day-04.css](./src/day-04/day-04.css)。
3. 用 `useState<Task[]>(initialTasks)` 管理任务列表。
4. 实现 `toggleTask(id)`：用 `map` 返回新数组，匹配的任务用 `{ ...task, status: ... }` 创建新对象。
5. 拆出 `TaskList` 和 `TaskCard` 两个组件，通过 props 传数据。
6. 列表用 `.map` 渲染，`key={task.id}`；空列表显示空状态。
7. 在浏览器里验证：点击 checkbox 能切换完成状态，且没有直接在原 task 上改 `status`。

参考：[src/App.tsx](./src/App.tsx) 里的 `useState`、`map` 和列表渲染。

## 学习原则

1. **官方文档是主教材**，视频只用来辅助理解。
2. **每天必须写代码**，看完再抄不算学会。
3. **先写类型，再写组件；先写数据流，再写 UI。**
4. **遇到报错先读三遍**：错误类型、文件/行号、期望类型 vs 实际类型。
5. **每 3 天回看一次**：Day 3、Day 7、Day 10 各留 20 分钟复盘。
6. **不追全家桶**：先把 React 核心写熟，再按工作需要加路由、状态库、请求库、UI 库。
7. **所有代码进入 Git**，每天至少一个 commit；提交信息写“做了什么”。
8. **AI 可以起草，但你不能裸粘贴**：解释不了的代码不进项目；AI 给的代码先跑类型检查、lint、测试。

## 这 13 天先不学

- TypeScript 类型体操、条件类型高级用法
- React 源码、Fiber、并发渲染原理
- Webpack/Rollup 配置、微前端
- Redux/Zustand/Recoil、GraphQL、Next.js（除非工作明确用）
- CSS 框架（Tailwind 等，除非工作明确用）

这些不是不重要，而是**现在学性价比低**。先把能提交日常需求的 80% 打牢。

## 针对你最大的担心：AI 生成的代码

从明天开始，每天固定做一次 10 分钟的反刍：

1. 从当天写的代码里挑一段（自己写的或 AI 生成的都行）。
2. 合上 AI 的解释，用 5 行写出数据流：输入 → 状态 → 渲染 → 事件 → 副作用。
3. 标出 1 个不认识的语法，查文档后记到 [NOTES.md](./NOTES.md)。
4. 改一个地方，观察界面或测试的变化。

看 AI 代码时固定问 6 个问题：输入类型是什么、哪些是 state、什么操作改状态、副作用怎么清理、失败/空/加载怎么显示、哪里用了 `as`/`any`/`useMemo`。完整清单和 Python 对照表在 [docs/reading-ai-code.md](./docs/reading-ai-code.md)。

## 最终交付（Day 10–12）

做一个“迷你工单看板”，需求尽量贴近真实工作：

- [ ] TypeScript 定义 `Ticket` 模型、状态联合类型、表单类型
- [ ] 列表页：获取/展示、筛选、搜索、空状态、loading、错误状态
- [ ] 新增/编辑表单：受控组件、校验、提交后更新列表
- [ ] 删除/状态切换：确认、不可变更新
- [ ] 详情页：通过 URL 访问（React Router）
- [ ] 数据持久化：`localStorage` 或模拟 API
- [ ] 至少 3 个行为测试
- [ ] 能不看 AI 解释，讲清终项目中 3 段关键代码的数据流
- [ ] `npm run build`、`npm run practice:check`、测试全部通过
- [ ] 部署到 Vercel / Netlify / GitHub Pages 之一
- [ ] README 写清：功能、启动方式、技术栈、已知限制、演示地址

Day 13 用 [docs/work-ready.md](./docs/work-ready.md) 的验收清单自测。能不看教程、用 3 分钟讲清“数据从哪来、经过哪些组件、状态怎么变”，才算真的会了。

## 资料

- React 官方教程：<https://react.dev/learn>
- TypeScript Handbook：<https://www.typescriptlang.org/docs/handbook/intro.html>
- JavaScript 教程：<https://javascript.info/> ｜ MDN：<https://developer.mozilla.org/zh-CN/docs/Web/JavaScript>
- Vite 指南：<https://vite.dev/guide/>
- React Router：<https://reactrouter.com/>
- Vitest：<https://vitest.dev/guide/> ｜ React Testing Library：<https://testing-library.com/docs/react-testing-library/intro/>

## 文件导航

| 路径 | 用途 |
| --- | --- |
| `src/App.tsx` | 打卡面板（你现在看到的页面），也是 TS + React 的例子 |
| `src/data/sprint.ts` | 13 天计划数据 |
| `src/lib/date.ts` | 日期处理的小工具 |
| `practice/day-01.ts` | Day 1 练习，6 个 TODO |
| `practice/day-01.test.ts` | Day 1 自动测试 |
| `practice/day-02.ts` | Day 2 异步练习：`loadUser` / `loadUsers` |
| `practice/day-02.test.ts` | Day 2 自动测试，使用 mock fetcher |
| `practice/day-03.ts` | Day 3 类型练习：6 个 `any` 待替换 |
| `practice/day-03.typecheck.ts` | Day 3 类型检查测试，不执行，只参与 `tsc` |
| `day4.html` | Day 4 独立 React 练习页面 |
| `src/day-04-main.tsx` | Day 4 页面入口 |
| `src/day-04/Day4App.tsx` | Day 4 组件练习，TODO 在这里 |
| `src/day-04/data.ts` | Day 4 的任务类型和初始数据 |
| `docs/ts-runtime-basics.md` | TS 运行时基础：值、函数、数组、异步、模块 |
| `docs/ts-for-react.md` | TS 速查：联合类型、收窄、泛型、React 类型 |
| `docs/react-essentials.md` | React 心智模型、Hooks、常见坑 |
| `docs/reading-ai-code.md` | 读懂 AI 生成的 TS/React 代码：Python 对照、阅读顺序、危险信号 |
| `docs/work-ready.md` | 上岗验收清单、真实项目常见问题 |
| `NOTES.md` | 你的每日学习日志（每天都要写） |
| `tsconfig.app.json` | 应用类型配置，已开启 `strict` |
| `tsconfig.practice.json` | 练习类型配置的基础文件 |
| `practice/tsconfig.json` | 练习目录的类型配置，被 tsc 和 Neovim LSP 使用 |

---

**不要等“学完”再开始写。** 从今天起，每一行能运行的代码都算数。
