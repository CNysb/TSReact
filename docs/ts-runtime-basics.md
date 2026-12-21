# TS 运行时基础：从 JS 行为到 React

> 这里讲的是 **TypeScript 在运行时真正执行的 JS 行为**：对象/数组、函数、异步、模块。
> 所有示例都可以直接写成 `.ts`；Day 1 的练习文件就是 TypeScript，不会有纯 JS 练习。
> 你已有其他语言基础，所以不按“从零学语法”写，而是按 React 天天用的心智模型写。
> 建议按需查，不要一次读完。

## 1. 值 vs 引用

这是 React 状态更新最重要的一条。

```js
const a = { title: 'Buy milk', done: false }
const b = a          // b 和 a 指向同一个对象
b.done = true        // a.done 也变成 true

const c = { ...a, done: false } // 浅拷贝 + 覆盖一个字段，c 是另一个对象
```

- 原始值（number / string / boolean / null / undefined / symbol / bigint）比较的是值。
- 对象、数组、函数比较的是**引用**。
- `const` 只禁止“重新赋值变量”，不禁止修改对象内部。

```js
const list = [1, 2]
list.push(3)         // 可以，但这是 mutation
const next = [...list, 4] // 创建新数组，React 更喜欢这种方式
```

**React 规则：不要直接改 state 里的数组/对象。** 要返回新数组/新对象，否则 React 可能认为“没变”，不重新渲染。

```js
// 错误：原数组被改了
tasks.push(newTask)
setTasks(tasks)

// 正确：返回新数组
setTasks(prev => [...prev, newTask])

// 正确：只改某一项
setTasks(prev =>
  prev.map(task => (task.id === id ? { ...task, done: true } : task)),
)
```

`...` 是浅拷贝：嵌套对象仍然共享引用。要深拷贝可用 `structuredClone(value)`。

## 2. 比较、真假值、空值

```js
'1' == 1        // true，会做类型转换，避免
'1' === 1       // false，使用 ===
Object.is(NaN, NaN) // true
```

假值只有：`false`、`0`、`-0`、`0n`、`''`、`null`、`undefined`、`NaN`。  
空数组 `[]`、空对象 `{}` 都是**真值**。

```js
const title = input ?? 'Untitled'        // 只有 null / undefined 才用默认值
const title = input || 'Untitled'        // 任何假值都用默认值，包括空字符串
const first = response?.data?.items?.[0] // 访问前逐层判空
```

React 条件渲染常用：

```jsx
{items.length > 0 && <List items={items} />}
{isLoading ? <Spinner /> : <List items={items} />}
```

注意：`items.length && ...` 在 `length === 0` 时会渲染数字 `0`。用 `> 0` 更安全。

## 3. 函数、箭头函数、闭包

```js
function add(a, b) {
  return a + b
}

const add2 = (a, b) => a + b
const log = (label) => (value) => console.log(label, value)

const tasks = [{ title: 'a' }, { title: 'b' }]
const logTask = (task) => console.log(task.title)
tasks.forEach(logTask) // 函数也是值，可以传来传去
```

- 箭头函数没有自己的 `this`，在 React 组件和回调里更省心。
- 函数可以返回函数，也可以捕获外部变量，这就是**闭包**。
- React 事件处理就是传函数，不是立即调用：

```jsx
<button onClick={() => removeTask(id)}>删除</button>

// 如果 removeTask 不需要参数，这样也可以：
<button onClick={removeTask}>删除</button>

// 但不要写成 onClick={removeTask(id)}：那会在渲染时立刻执行。
```

`() => fn(id)` 创建的新函数每次渲染都会不同，但 React 并不因此就“必须”用 `useCallback`。先写对，再优化。

## 4. 对象/数组的解构与展开

```js
const task = { id: 't1', title: 'Fix bug', tags: ['bug'] }

const { id, title } = task
const { title: taskTitle = 'Untitled' } = task
const { tags: [firstTag = 'none'] } = task

const { id: _id, ...rest } = task // rest = { title, tags }
const first = ['a', 'b', 'c'][0]
const [first, ...others] = ['a', 'b', 'c']
```

常见于 props 解构：

```tsx
function TaskCard({ task, onToggle, children }: TaskCardProps) {
  // ...
}
```

## 5. 数组方法（必须熟练）

```js
const tasks = [
  { id: 't1', title: 'Fix login', status: 'open', priority: 'high' },
  { id: 't2', title: 'Write docs', status: 'done', priority: 'medium' },
  { id: 't3', title: 'Add dark mode', status: 'open', priority: 'low' },
]

tasks.filter(t => t.status === 'open')             // 新数组
tasks.map(t => t.title)                            // 新数组，长度不变
tasks.find(t => t.id === 't2')                     // 找到的第一个对象 / undefined
tasks.findIndex(t => t.id === 't2')                // 下标 / -1
tasks.some(t => t.priority === 'high')             // true
tasks.every(t => t.status === 'done')              // false
tasks.includes(t)                                  // 按引用比较
const titles = tasks.map(t => t.title)
titles.includes('Fix login')                       // true
```

### reduce：把数组压成一个值

```js
const countByStatus = tasks.reduce((acc, task) => {
  acc[task.status] = (acc[task.status] ?? 0) + 1
  return acc
}, {})

// { open: 2, done: 1 }
```

`reduce` 的第二个参数是初始值，一定要传，尤其当数组可能为空时。

### sort：会修改原数组

```js
const sorted = [...tasks].sort((a, b) =>
  a.title.localeCompare(b.title),
)

// ES2023 起也可以直接返回新数组：
const sorted2 = tasks.toSorted((a, b) => a.title.localeCompare(b.title))
```

- `sort()` 默认按字符串比较，数字排序要传 comparator。
- `sort()` 原地修改；React 里先复制 `[...tasks]`，或用 `toSorted`。
- 不要用 `forEach` 来生成新数组——它返回 `undefined`；用 `map`。

## 6. 模块：import / export

```ts
// types.ts
export type Task = { id: string; title: string }

// task-list.tsx
import type { Task } from './types'
export function TaskList({ tasks }: { tasks: Task[] }) {
  // ...
}
```

- `export` 可以有多个命名导出；`export default` 每个文件最多一个。
- 类型导入用 `import type`。本项目开启了 `verbatimModuleSyntax`，不写 `type` 可能会报错。
- 跟随项目风格：有的项目写 `./types`，有的写 `./types.ts`。本项目配置允许写 `.tsx` 扩展名。

## 7. Promise、async / await

```js
async function loadTasks() {
  try {
    const response = await fetch('/api/tasks')
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('loadTasks failed', error)
    throw error
  }
}

// 并行请求
const [tasks, users] = await Promise.all([loadTasks(), loadUsers()])
```

要点：

- `async` 函数总是返回 Promise；`await` 只能在 `async` 函数或模块顶层使用。
- `fetch` 在 HTTP 4xx/5xx 时**不会** reject，它只在网络失败时 reject；必须检查 `response.ok`。
- `await` 会暂停当前 async 函数，但不会阻塞整个页面。
- 不给 `fetch` 检查 `res.ok`、不 catch、忘记 `loading/error`，是 React 里最常见的请求 bug。

### 事件循环（够用版）

同步代码先执行完，然后执行微任务（Promise 回调），再执行宏任务（`setTimeout` 等）。

```js
console.log('1')
setTimeout(() => console.log('4'), 0)
Promise.resolve().then(() => console.log('3'))
console.log('2')
// 1 2 3 4
```

你不需要背队列理论，但要理解：`await` 后面的代码，是在当前同步代码跑完之后才继续的。

## 8. 浏览器里会用到的最小 DOM

React 会帮你操作 DOM，但调试和读旧代码时要知道：

```js
const el = document.querySelector('#app')
el.addEventListener('click', () => console.log('clicked'))
el.textContent = 'changed'
```

项目入口 `src/main.tsx` 里：

```tsx
createRoot(document.getElementById('root')!).render(...)
```

`!` 是 TypeScript 的非空断言：`getElementById` 可能返回 `null`，这里告诉编译器“我相信它存在”。生产代码更稳妥的写法是先判断。

## 9. 在 React 里最常见的 5 个 JS 场景

1. `tasks.map(task => <TaskRow key={task.id} task={task} />)` 渲染列表。
2. `tasks.filter(...).map(...)` 先筛选再渲染。
3. `onClick={() => handleDelete(task.id)}` 事件传参。
4. `setTasks(prev => prev.map(...))` 不可变更新。
5. `async function handleSubmit()` 里 `await fetch`，并用 `setState` 设置 loading/error。

## 10. 现在别花时间

- 原型链、`this` 的四种绑定、`class` 继承
- `eval`、位运算、奇怪的类型转换
- 手写 Promise、手写深拷贝（`structuredClone` 够用）
- 正则表达式大全

这些等你在真实项目里遇到再补。React 函数组件里很少需要深挖 `this`。

## 自测

能不看资料回答下面 5 个问题，Day 1 就合格：

1. 为什么 `const task = ...; task.done = true` 可以执行，但 React 不推荐？
2. `map`、`filter`、`forEach` 的返回值分别是什么？
3. `sort()` 为什么可能直接改掉原数组？怎么避免？
4. `a ?? b` 和 `a || b` 的区别是什么？
5. `await fetch('/api')` 返回 500 时，会进入 `catch` 吗？

## 练习

见 [practice/day-01.ts](../practice/day-01.ts)。先自己写，测试失败时优先读错误行号。

## 参考

- MDN JavaScript 指南：<https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide>
- javascript.info：<https://javascript.info/>
- Array 方法：<https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array>
- Promise：<https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise>
- 使用 Fetch：<https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch>
