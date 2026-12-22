# TypeScript for React

> 目标不是写“类型体操”，而是：让编辑器提前告诉你哪里会出错，让同事一眼看懂数据结构。
> 本项目的 `tsconfig.app.json` 已开启 `strict: true`。

## 1. 类型在运行时会被擦除

TypeScript 只在编译/编辑器阶段检查。运行时没有 `Task` 这个类型。

```ts
type Task = { id: string; title: string }
const task: Task = { id: 't1', title: 'Fix bug' }
```

因此：

- 类型不能阻止接口返回脏数据；外部数据（API、`localStorage`、URL 参数）仍要在运行时检查。
- 类型错误可能导致 `npm run build` 失败，但 Vite 开发服务器有时仍能运行。**commit 前必须跑类型检查。**
- 不要用 `as` 假装数据正确：`JSON.parse(...) as Task` 只是骗过编译器，不会校验。

## 2. 先让 TS 推断，再补函数边界

```ts
const count = 0             // number，不需要写 : number
const title = 'Fix bug'     // string

function add(a: number, b: number) {
  return a + b              // 返回类型推断为 number
}
```

建议手写类型的地方：

- 函数参数
- 对外导出的函数返回值
- React 组件的 props
- `useState` 的初始值为空或联合类型时
- 公共数据结构（`Task`、`User`）

不要给每个局部变量都写类型，噪音大。

## 3. 联合类型与字面量类型

```ts
type Status = 'open' | 'in_progress' | 'done'

type Task = {
  id: string
  title: string
  status: Status
  priority: 'low' | 'medium' | 'high'
  assignee?: string
  tags: string[]
}
```

- `'open' | 'in_progress' | 'done'` 比 `string` 更准确：写错状态会在编辑器里直接报错。
- 可选属性 `assignee?: string` 表示可能是 `string | undefined`。
- 用 `enum` 也能表示状态，但本项目开启了 `erasableSyntaxOnly`，**不要用 `enum`**；用字符串联合类型或 `as const` 对象。

```ts
const STATUSES = ['open', 'in_progress', 'done'] as const
type Status = (typeof STATUSES)[number]
```

## 4. 收窄（narrowing）

联合类型在使用前要“收窄”成具体类型：

```ts
function print(value: string | number) {
  if (typeof value === 'string') {
    console.log(value.toUpperCase()) // 这里 TS 知道是 string
  } else {
    console.log(value.toFixed(2))    // 这里知道是 number
  }
}
```

```ts
type ApiResult =
  | { status: 'success'; data: Task[] }
  | { status: 'error'; message: string }

function render(result: ApiResult) {
  if (result.status === 'success') {
    return result.data
  }
  return result.message // 这里只能是 error 分支
}
```

这种“用字段区分不同分支”的写法叫**可辨识联合（discriminated union）**，非常适合写 loading / success / error 状态：

```ts
type LoadState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string }
```

```tsx
if (state.status === 'loading') return <p>加载中…</p>
if (state.status === 'error') return <p>{state.message}</p>
return <List items={state.data} />
```

其他常用收窄方式：

```ts
if ('assignee' in task) { /* 这里 task 有 assignee */ }
if (task) { /* 排除 null / undefined */ }
if (Array.isArray(value)) { /* value 是数组 */ }
```

## 5. type 还是 interface？

都可以。常见约定：

```ts
// Props、对象契约：常用 interface 或 type
interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
}

// 联合类型、别名、映射类型：只能用 type
type Status = 'open' | 'done'
type TaskPatch = Partial<Pick<Task, 'title' | 'status'>>
```

选择一种团队里一致的写法即可，不要在同一项目里反复纠结。

## 6. 泛型（先会读、会写简单的）

泛型 = 让类型也变成参数。

```ts
function getById<T extends { id: string }>(
  items: T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id)
}

const task = getById(tasks, 't1') // task: Task | undefined
```

React 里常见：

```tsx
type ListProps<T extends { id: string }> = {
  items: T[]
  renderItem: (item: T) => ReactNode
}

function List<T extends { id: string }>({ items, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{renderItem(item)}</li>
      ))}
    </ul>
  )
}
```

你不需要一上来写复杂泛型。先能做到：

- 看懂 `useState<Task[]>([])` 里的 `Task[]`
- 看懂 `Promise<Task>`
- 会写 `T extends { id: string }` 这种简单约束
- 知道 `Record<K, V>`、`Partial<T>` 等工具类型

## 7. 常用工具类型

```ts
type TaskPreview = Pick<Task, 'id' | 'title'>        // 只取这两个字段
type TaskDraft = Omit<Task, 'id'>                    // 去掉 id，用于新建
type TaskPatch = Partial<Pick<Task, 'title' | 'status'>> // 所有字段可选
type TaskMap = Record<string, Task>                  // { [id]: Task }
```

- `Pick`：从类型中挑字段
- `Omit`：去掉字段
- `Partial`：所有字段变可选
- `Required`：所有字段变必填
- `Record<K, V>`：键值映射
- `ReturnType<typeof fn>`：函数返回值类型
- `ComponentProps<'button'>`：原生按钮的 props 类型

## 8. React 组件 props 怎么标

```tsx
import type { ReactNode } from 'react'

type TaskCardProps = {
  task: Task
  onToggle: (id: string) => void
  children?: ReactNode
}

export function TaskCard({ task, onToggle, children }: TaskCardProps) {
  return (
    <article>
      <h3>{task.title}</h3>
      <button type="button" onClick={() => onToggle(task.id)}>
        切换
      </button>
      {children}
    </article>
  )
}
```

- 不要用 `React.FC`，直接声明函数参数类型更清晰。
- `children` 类型用 `ReactNode`（可包含字符串、元素、数组等）。
- `key` 是 React 的特殊属性，不要放进 props 类型。
- 事件处理函数的类型取决于用途：`() => void`、`(id: string) => void`、`(value: string) => void`。

## 9. useState / useReducer / ref 的类型

```ts
const [tasks, setTasks] = useState<Task[]>([])
const [selected, setSelected] = useState<Task | null>(null)
const [filter, setFilter] = useState<'all' | 'open' | 'done'>('all')
const [title, setTitle] = useState('') // 推断为 string
const inputRef = useRef<HTMLInputElement>(null)
```

初始值为 `[]` 时，TS 会推断成 `never[]`，所以必须写 `useState<Task[]>([])`。

状态是一个联合类型时：

```ts
const [state, setState] = useState<LoadState<Task[]>>({ status: 'loading' })
```

## 10. 事件类型

```tsx
import type { ChangeEvent, FormEvent, MouseEvent } from 'react'

function handleChange(event: ChangeEvent<HTMLInputElement>) {
  setTitle(event.target.value)
}

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  // ...
}

function handleClick(event: MouseEvent<HTMLButtonElement>) {
  console.log(event.currentTarget.disabled)
}
```

- `onChange` 的 `event.target` 默认类型很宽，通常需要 `ChangeEvent<HTMLInputElement>`。
- 表单提交是 `FormEvent<HTMLFormElement>`。
- 如果只是 `() => setOpen(true)` 这种不需要事件的回调，不用标 `MouseEvent`。

## 11. unknown、any、never、void

```ts
let a: any = 'hello'       // 放弃类型检查，尽量别用
let b: unknown = 'hello'   // 未知但安全：使用前必须收窄

if (typeof b === 'string') {
  b.toUpperCase()
}

function fail(message: string): never {
  throw new Error(message)
}

function log(message: string): void {
  console.log(message)
}
```

**外部输入一律当 unknown 处理**，尤其是：

- `await response.json()`
- `JSON.parse(localStorage.getItem(...))`
- URL 参数、表单值

```ts
const raw: unknown = JSON.parse(text)
const tasks: Task[] = Array.isArray(raw) ? (raw as Task[]) : []
```

真实项目里最好用 Zod 等库做运行时校验；13 天内先做到“不直接相信 `JSON.parse`”。

## 12. as const 与 satisfies

```ts
const routes = {
  home: '/',
  tasks: '/tasks',
} as const
// routes.tasks 的类型是 '/tasks'，不是 string

const routes2 = {
  home: '/',
  tasks: '/tasks',
} satisfies Record<string, string>
// 会检查字段类型，但保留字面量类型
```

这不是必须掌握的高级技巧，但读现有代码时会看到。

## 13. 常见类型错误怎么读

| 错误 | 常见原因 | 处理 |
| --- | --- | --- |
| `Object is possibly 'undefined'` | 值可能是 `undefined` | 加 `if (value)` 或 `?.` |
| `Type 'string' is not assignable to type 'Status'` | 状态字段用了任意 string | 用联合类型 / 函数参数类型 |
| `Property 'x' does not exist on type 'Y'` | 字段名拼错或类型定义缺字段 | 检查接口和拼写 |
| `Argument of type ... is not assignable` | 函数参数类型不匹配 | 看目标函数签名 |
| `Unused variable` | 开启了 `noUnusedLocals` | 删除或使用 |
| `Cannot find module` | 路径或扩展名不对 | 跟随项目 import 风格 |
| `No overload matches this call` | 事件/props 类型不对 | 检查事件类型、组件 props |

读错误顺序：**看错误类型 → 看文件和行号 → 看“期望类型”和“实际类型” → 再去查**。

## 14. 本项目配置里影响你的开关

- `strict: true`：不允许隐式 any、`null` 必须处理等。
- `noUnusedLocals` / `noUnusedParameters`：未使用变量/参数会报错。
- `verbatimModuleSyntax`：类型导入需要 `import type`。
- `erasableSyntaxOnly`：不要用 `enum`、带运行时代码的 `namespace`、构造参数属性。
- `noEmit`：只做类型检查，不产出 JS（Vite 负责打包）。

## 自测

1. 为什么 `useState<Task[]>([])` 要写类型，不能只写 `useState([])`？
2. `type` 和 `interface` 在这个项目里怎么选？
3. 写一个 `LoadState<T>` 联合类型，并用 `status` 收窄。
4. `as Task` 和“运行时校验”差在哪里？
5. 为什么 `import type { Task }` 在某些配置下是必须的？

## 参考

- TypeScript Handbook：<https://www.typescriptlang.org/docs/handbook/intro.html>
- Everyday Types：<https://www.typescriptlang.org/docs/handbook/2/everyday-types.html>
- Narrowing：<https://www.typescriptlang.org/docs/handbook/2/narrowing.html>
- React TypeScript 指南：<https://react.dev/learn/typescript>
- TypeScript Cheatsheets：<https://www.typescriptlang.org/cheatsheets>
