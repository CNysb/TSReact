# React Essentials

> 你只需要先把“客户端单页应用”的 React 写熟：组件、props、state、表单、副作用、请求、路由。
> 本计划不先讲 Server Components / Next.js，除非你元旦后的工作明确要用。

## 1. 心智模型

```text
UI = f(state, props)
```

- 组件是一个函数：接收 props，返回 JSX。
- 渲染函数必须是**纯的**：同样的输入，返回同样的 UI；不要在渲染时发请求、改全局变量、写 localStorage。
- state 变 → 函数重新执行 → 生成新的 UI → React 对比后更新 DOM。
- 一次渲染里，state 是**快照**，不会在函数执行到一半时自己变。

```tsx
function Counter() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count + 1)
    setCount(count + 1) // 两次都用同一个旧 count，只加 1
  }

  return <button onClick={handleClick}>Count: {count}</button>
}
```

要基于上一次 state 更新，用函数式写法：

```tsx
setCount(c => c + 1)
setCount(c => c + 1) // 加 2
```

## 2. 组件、props、children

```tsx
type TaskCardProps = {
  task: Task
  onToggle: (id: string) => void
  children?: ReactNode
}

function TaskCard({ task, onToggle, children }: TaskCardProps) {
  return (
    <article className="task-card">
      <h3>{task.title}</h3>
      <button type="button" onClick={() => onToggle(task.id)}>
        切换状态
      </button>
      {children}
    </article>
  )
}
```

- 组件名大写开头；一个文件一个主要组件是常见做法。
- props 是只读的，不要 `props.task.title = ...`。
- `children` 用于组合，比如 `<Card><p>...</p></Card>`。
- **不要在组件内部再定义组件**：每次渲染都会创建新组件，导致它被卸载重挂载、state 丢失。

```tsx
// 不好
function Page() {
  function Inner() { return <p>hi</p> }
  return <Inner />
}
```

## 3. 列表、条件渲染、key

```tsx
<ul>
  {tasks.map(task => (
    <li key={task.id}>
      <TaskCard task={task} onToggle={toggleTask} />
    </li>
  ))}
</ul>

{tasks.length === 0 ? (
  <p>没有任务</p>
) : (
  <TaskList tasks={tasks} onToggle={toggleTask} />
)}
```

- `key` 要稳定、唯一；优先使用数据里的 `id`。不要用数组下标，除非列表永远不增删、不排序。
- `{tasks.length && <List />}` 在空数组时会渲染 `0`；写 `tasks.length > 0 && ...`。
- 条件分支复杂时，用提前 return：

```tsx
if (isLoading) return <Spinner />
if (error) return <ErrorMessage message={error} />
return <TaskList tasks={tasks} />
```

## 4. state：放在哪里，怎么更新

```tsx
const [tasks, setTasks] = useState<Task[]>([])

function addTask(title: string) {
  const next: Task = {
    id: crypto.randomUUID(),
    title,
    status: 'open',
  }
  setTasks(prev => [...prev, next])
}

function toggleTask(id: string) {
  setTasks(prev =>
    prev.map(task =>
      task.id === id
        ? { ...task, status: task.status === 'open' ? 'done' : 'open' }
        : task,
    ),
  )
}
```

- 只要某个数据能由已有 state/props 算出来，就不要放进 state。优先级：**props → 现有 state → 新 state**。
- 不要用 `useEffect` 把 props 同步到 state，除非确实需要保存一份可编辑的副本。
- 状态放得太低会导致多个组件之间要来回传 props；这时把状态**提升**到共同父组件。
- 多个互相关联的 state 可以合并成一个对象，但要考虑是否真的需要一起变化。
- `useReducer` 适合状态转移复杂、多个 action 的场景（Day 5 再练）。

## 5. 表单：受控组件

```tsx
function TaskForm({ onCreate }: { onCreate: (title: string) => void }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = title.trim()
    if (!next) {
      setError('标题不能为空')
      return
    }
    onCreate(next)
    setTitle('')
    setError(null)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title">标题</label>
      <input
        id="title"
        value={title}
        onChange={event => setTitle(event.target.value)}
      />
      {error && <p role="alert">{error}</p>}
      <button type="submit">添加</button>
    </form>
  )
}
```

- `value` + `onChange` = 受控组件，state 是唯一数据源。
- 表单提交要 `event.preventDefault()`，否则浏览器会刷新整页。
- 校验失败不要提交；错误信息放在表单附近。
- 处理导出：表单提交成功后清空输入，而不是用 `useEffect` 监听 props 变化来清空。

## 6. useEffect：同步外部系统

`useEffect` 不是“组件生命周期”，而是**在渲染之后同步外部系统**。适合：

- 请求数据
- 订阅事件 / WebSocket
- 操作计时器
- 读写 localStorage（有时也可以直接放在事件处理里）

不适合：

- 用已有 state/props 算派生值
- 监听 `setState` 后立刻再做一轮 `setState`
- 把 props 复制进 state

```tsx
useEffect(() => {
  const controller = new AbortController()

  async function load() {
    try {
      const response = await fetch('/api/tasks', { signal: controller.signal })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = (await response.json()) as Task[]
      setState({ status: 'success', data })
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setState({
        status: 'error',
        message: error instanceof Error ? error.message : 'Unknown error',
      })
    }
  }

  void load()
  return () => controller.abort()
}, [])
```

- 依赖数组为空 → 只在挂载时（严格模式下开发环境会执行两次）执行。
- 返回的清理函数用于取消请求、清定时器、取消订阅。
- 依赖项要写全；不要为了让 effect “只跑一次”而骗它。
- React 19 的 `StrictMode` 在开发环境会故意二次执行 effect，帮你发现没清理干净的副作用。生产环境不会。
- 请求可能返回得比用户操作慢，记得处理竞态；`AbortController` 是常见做法。

## 7. useRef

```tsx
const inputRef = useRef<HTMLInputElement>(null)

function focusInput() {
  inputRef.current?.focus()
}

return <input ref={inputRef} />
```

- 用于访问 DOM、保存定时器/上一次值等“不需要触发渲染”的数据。
- 不要用 `ref` 代替 state：改了 `.current` 不会触发重新渲染。

## 8. Context

- 适合跨很多层级共享的主题、当前用户、语言等。
- 不是状态管理库的替代品；不要把所有 state 都塞进 Context。
- 一个 Context 只放一种关注点；拆分 provider。

```tsx
const ThemeContext = createContext<'light' | 'dark'>('light')

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  )
}
```

换主题时需要 `setTheme`，一般把值和 setter 一起放进 Context，或使用 reducer。

## 9. 自定义 Hook

把重复的 state + effect 逻辑提出来：

```tsx
function useTasks() {
  const [state, setState] = useState<LoadState<Task[]>>({ status: 'loading' })

  useEffect(() => {
    // fetch ...
  }, [])

  return state
}
```

规则：

- 名字必须以 `use` 开头。
- 只能在组件或自定义 Hook 的顶层调用，不能放在条件、循环、事件处理里。
- 自定义 Hook 是逻辑复用，不是 UI 复用；UI 复用靠组件。

## 10. 路由

Day 7 再装 React Router。你需要掌握：

- 路由定义：`/`、`/tasks`、`/tasks/:id`
- 布局与子路由：侧边栏/导航 + `<Outlet />`
- 导航：`<Link>`、`<NavLink>`、`useNavigate`
- URL 参数：`useParams`
- 查询参数：`useSearchParams`
- 加载/错误/404 的页面

React Router 在 2026 年已经是 v8（文档：<https://reactrouter.com/>）。以官方安装指南为准，不要在教程里直接复制 v6 的 `react-router-dom` 导入；新版本通常从 `react-router` 导入。

## 11. 性能：先不要过度优化

- 先用 React DevTools 的 Components / Profiler 找真正慢的地方。
- `useMemo` / `useCallback` / `memo` 不是默认配置；普通业务组件先不写。
- 列表 `key`、状态提升、避免在渲染时创建大计算，通常比 memo 更重要。
- React Compiler 在开启后可以自动做一部分记忆化；本项目默认未开启，不要假设它自动帮你优化。

## 12. React 19 备注

本计划面向客户端 SPA，优先掌握稳定的基础。你在工作中可能遇到：

- `use` Hook：在组件里读取 Promise / Context
- Actions / `useActionState` / `useOptimistic`：表单提交和乐观更新
- Server Components、Next.js：需要单独学习，不适合塞进这 13 天

先把 `useState`、`useEffect`、表单、请求、路由写熟，再学这些会轻松很多。

## 13. 工作里最常见的 5 个功能

1. **列表页**：请求 + loading/error/empty + 筛选/搜索 + 分页或排序。
2. **新增/编辑表单**：受控输入 + 校验 + 提交中禁用 + 成功/失败反馈。
3. **详情页**：URL 参数 → 请求/查找 → 404/加载中。
4. **状态切换/删除**：确认、失败回滚、不可变更新。
5. **权限/布局**：登录态、路由守卫、导航、错误页。

每个功能都能用 Day 1–9 的知识写出来，差别只是组合方式。

## 14. 常见坑

- 直接 `push` / `splice` / `sort` 原数组当 state。
- 用数组下标做 `key`，列表排序/删除后状态错位。
- `useEffect` 依赖写不全，或者为了“只跑一次”而写空数组。
- 在 effect 里 `setState`，又因为依赖了这个 state 导致无限循环。
- 使用过期闭包：定时器/异步回调里使用了旧的 state 快照。
- 把 `async` 函数直接传给 `onClick`（返回 Promise 不会被处理），但通常可以用 `void handleClick()` 表示有意忽略。
- 请求没有 loading/error 状态，或者失败后页面空白。
- 渲染时直接 `window.location.href = ...`，应使用路由导航。
- 用 `dangerouslySetInnerHTML` 渲染不可信内容。

## 自测

1. 为什么 `setCount(count + 1)` 连续调用两次只加 1？
2. 什么情况下应该把 state 提升到父组件？
3. 为什么 `useEffect` 里发请求要写 cleanup？StrictMode 下会发生什么？
4. 受控输入和非受控输入的区别是什么？
5. 列表的 `key` 为什么不能用随机数或下标？

## 参考

- React 官方教程：<https://react.dev/learn>
- 状态共享：<https://react.dev/learn/sharing-state-between-components>
- 使用 Effect：<https://react.dev/learn/synchronizing-with-effects>
- 你可能不需要 Effect：<https://react.dev/learn/you-might-not-need-an-effect>
- 列表渲染与 key：<https://react.dev/learn/rendering-lists>
- React Router：<https://reactrouter.com/>
