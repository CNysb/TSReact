# Work-Ready 验收清单

> 这页不是知识清单，是“能不能干活”的验收标准。  
> 最后一天（2027-01-03）用它对一遍，没过的项写进 NOTES。

## A. 必须能独立完成

- [ ] 从 `package.json` 找到启动、构建、测试、lint 命令，并知道它们分别检查什么
- [ ] 从 `src/main.tsx` 找到应用入口，顺着组件树读到具体页面
- [ ] 看懂一个组件的 props 类型、state 类型、事件处理类型
- [ ] 新增一个带类型的列表项 / 表单字段，并完成校验
- [ ] 用 `fetch` 写一个请求，处理 loading、error、空数据、取消/清理
- [ ] 用 React Router 增加一个路由和详情页
- [ ] 用 `useState` / `useEffect` / `useRef` / `useContext` 解决一个真实小问题
- [ ] 不改原数据地更新数组/对象 state
- [ ] 读懂常见的 TypeScript 报错并修复
- [ ] 能读懂并修改 AI 生成的 TS/React 代码，指出 `as` / `any` / effect 清理等风险
- [ ] 写至少 3 个行为测试，并能在失败时定位原因
- [ ] 用 DevTools（React / Network / Console）定位一个渲染或请求问题
- [ ] 创建分支、提交小步 commit、写清楚的 PR 描述
- [ ] 部署一个 SPA，并知道刷新子路由 404 时要配置 rewrite

## B. 读一个陌生项目的固定动作

接到任务后，不要先改代码。先花 20 分钟回答：

1. **入口在哪？** `main.tsx` / 路由配置文件 / 框架约定。
2. **需求在哪个页面？** 路由表 → 页面组件 → 子组件。
3. **数据从哪来？** props / API / Context / 全局状态 / URL 参数。
4. **数据形状是什么？** 找 `types.ts`、接口定义、API 响应。
5. **状态放在哪？** 局部 state、提升到父组件、Context、状态库。
6. **现有测试和命令是什么？** 先跑一次基准，再开始改。
7. **有没有边界情况？** loading、error、empty、无权限、慢请求。

写一页“数据流笔记”：

```text
路由 /tasks
  → TasksPage（请求 + loading/error）
  → TaskList（筛选后的列表）
  → TaskCard（展示 + toggle 事件）
  → 回调到 TasksPage 更新 state
  → localStorage / API 持久化
```

## C. 接到需求后的工作流

1. **复述需求**：输入、输出、边界、验收标准。没听懂就先问。
2. **复现现状**：跑起来，找到页面，确认你理解的是同一个问题。
3. **找最小改动点**：先读相关代码，不做无关重构。
4. **先写类型/数据流**：数据结构、props、状态放哪。
5. **实现小步**：先能跑，再补边界，再补测试。
6. **本地验证**：happy path + 失败路径 + 空数据。
7. **自 review**：看 diff，删除调试代码，检查命名。
8. **提交 PR**：说明做了什么、为什么、怎么验证、有什么风险。

## D. Git 与 PR 自检

```bash
git switch -c feat/task-status-filter
# 修改、验证
git add .
git commit -m "feat: add task status filter"
git push -u origin feat/task-status-filter
```

提交信息示例：

```text
feat: add task status filter
fix: handle empty API response
refactor: extract task request hook
test: cover task creation validation
docs: update sprint notes
```

PR 描述模板：

```md
## 做了什么
- 增加状态筛选，支持 all/open/done

## 为什么
- 用户需要在大量任务中快速找到未完成项

## 怎么验证
- npm run typecheck
- npm run lint
- npm test
- 手动验证：空列表、接口失败、切换筛选

## 风险 / 未做
- 暂不支持按负责人筛选
```

## E. 调试套路

1. **读错误**：类型、文件名、行号、期望 vs 实际。
2. **缩小范围**：把问题从“整个页面”缩到“一个组件/一个函数/一行数据”。
3. **打印/断点**：先确认数据形状，不要猜。
4. **对比正常路径**：为什么另一个列表能渲染，这个不行？
5. **Network 面板**：请求 URL、状态码、响应体、请求时机。
6. **React DevTools**：组件 props、state、重渲染原因。
7. **最小复现**：把无关代码删到只剩问题。
8. **git diff**：是不是刚才改的那一行导致的。

求助时给这三样，比“写不出来”有效得多：

```text
我想实现：……
我已经试过：……
期望：…… 实际：……
报错/最小复现代码：……
我的猜测：……
```

## F. 真实项目里容易踩的坑

- **类型不等于运行时校验**：API 返回的 JSON 可能缺字段、类型错，`as` 不会检查。
- **环境变量**：Vite 里 `VITE_` 前缀的变量会进客户端包，不能放密钥。
- **权限**：前端隐藏按钮不是权限控制，后端必须校验。
- **危险 HTML**：不要对不可信内容用 `dangerouslySetInnerHTML`。
- **loading / error / empty**：三者都要设计，不只做 happy path。
- **竞态**：快速切换筛选时，旧请求可能后返回；使用取消或请求序号。
- **脏数据进 localStorage**：读取时要校验/容错，格式变了要能回退。
- **路由刷新 404**：SPA 部署需要把未知路径重写到 `index.html`。
- **可访问性**：`label` 绑定输入框、按钮写 `type`、图片写 `alt`、错误用 `role="alert"`。
- **依赖数组**：不要为了省事漏依赖；先写对，再优化。

## G. 测试

13 天内只需要掌握：

- 用 Vitest 跑单元/组件测试。
- 用 React Testing Library 从用户视角查询元素：`getByRole`、`getByLabelText`、`findByText`。
- 测行为，不测实现细节：用户点击后，界面上出现了什么。
- 至少覆盖：渲染空状态、提交表单成功、校验失败、请求失败。

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { TaskForm } from './TaskForm'

test('空标题提交时显示错误', async () => {
  const user = userEvent.setup()
  render(<TaskForm onCreate={() => {}} />)

  await user.click(screen.getByRole('button', { name: '添加' }))

  expect(screen.getByRole('alert')).toHaveTextContent('标题不能为空')
})
```

## H. 部署

- Vercel / Netlify：选择项目、构建命令 `npm run build`、输出目录 `dist`。
- 使用客户端路由时，确保配置 SPA rewrite：所有未匹配路径 → `/index.html`。
- GitHub Pages 是静态托管：项目站点需要设置 `base`，并处理子路径路由；不如前两者省事。
- 部署后手动检查：首页、直接刷新 `/tasks`、接口失败、移动端宽度。

## I. 入职后 30 天

- 第 1 周：读项目结构、跑通本地环境、看最近 10 个 PR、问清楚发布流程。
- 第 2 周：独立做一个小需求，从分支到合并完整走一遍。
- 第 3 周：修一个 bug，补一个测试；看日志和监控。
- 第 4 周：复盘；补工作真正用到的库（Next.js / React Query / Redux / UI 库）。

## J. 下一步学什么（按工作优先级）

| 方向 | 什么时候学 |
| --- | --- |
| Next.js App Router | 工作用 Next.js 时 |
| TanStack Query | 项目里请求较多、手动 loading/error 重复时 |
| Redux Toolkit / Zustand | 项目已有全局状态，或你确实需要跨页面共享 |
| Tailwind CSS / 组件库 | 团队技术栈明确使用时 |
| Vitest + RTL / Playwright | 需要写单元/端到端测试时 |
| Accessibility / 性能 | 基础功能稳定后 |

## K. Day 13 最终验收

- [ ] `npm install` 后能启动
- [ ] `npm run build` 通过
- [ ] `npm run typecheck` 通过
- [ ] `npm run lint` 通过
- [ ] 测试通过
- [ ] 终项目部署成功，刷新子路由不 404
- [ ] 能做 3 分钟演示：功能 → 数据流 → 状态变化 → 测试
- [ ] 能不看 AI 解释，讲清 3 段关键代码的数据流（方法见 [AI 代码阅读](./reading-ai-code.md)）
- [ ] 能说出 3 个自己还不熟的点，并写出下一步

> 13 天不能让你变成资深前端。但做到 A + K，你已经可以在真实项目里接小需求、改 bug、提交可 review 的代码了。
