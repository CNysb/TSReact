# 读懂 AI 生成的 TS + React 代码

> 你最大的担心是“AI 生成的 TS 代码看不懂”。这很具体，也很关键。  
> 这 13 天的目标不是“让 AI 写出来能跑”，而是：**AI 写完，你能读懂、能改、能判断它对不对。**

## 0. 先记住一件事

Python 的类型提示和 TypeScript 的类型，都主要在开发/构建阶段起作用，运行时会被擦除。  
但两者有一个重要区别：

- Python 类型提示默认不阻止运行；有类型错误仍可能跑起来。
- TypeScript 会在构建前检查；`npm run build` 会挡住类型错误。
- 两者都不能代替运行时数据校验。API 返回的 JSON 依然要检查。

所以看 AI 代码时，**类型写得对不代表运行时一定安全**。

## 1. 从 Python 到 TS：对照表

| Python | TypeScript | 注意 |
| --- | --- | --- |
| `x: int = 1` | `const x: number = 1` | JS 只有 `number`，没有 int/float 之分 |
| `def f(x: int) -> str` | `function f(x: number): string` | 返回值类型写在参数括号后面 |
| `Optional[int]` | `number \| undefined` | JS 有 `null` 和 `undefined` 两个“空” |
| `list[str]` | `string[]` | 泛型也是 `Array<string>` |
| `dict[str, Task]` | `Record<string, Task>` | 也可以写 `{ [id: string]: Task }` |
| `TypedDict` / `@dataclass` | `type` / `interface` | 对象字面量直接满足类型 |
| `lambda x: x.title` | `x => x.title` | 箭头函数 |
| `[t.title for t in tasks if t.done]` | `tasks.filter(t => t.done).map(t => t.title)` | React 里大量使用 |
| `for x in xs:` | `for (const x of xs)` | 渲染列表通常用 `.map` |
| `f"{name}!"` | `` `${name}!` `` 或 JSX `{name}!` | JSX 不是字符串拼接 |
| `async def load():` | `async function load()` | 异步函数返回 Promise |
| `try: ... except Exception as e:` | `try { ... } catch (error) { ... }` | `error` 默认是 `unknown`，要判断 |
| `raise ValueError("x")` | `throw new Error("x")` | 没有受检异常 |
| `@dataclass` | 类型 + 对象字面量 | React 组件通常不用 class |
| `self` | 函数组件里没有 `self` | React 主要用函数组件，不用 `this` |
| `print(...)` | `console.log(...)` | 浏览器 DevTools 里看 |
| `len(xs)` | `xs.length` | 数组/字符串都有 length |
| `None` | `null` / `undefined` | 含义不同，见下 |
| `a == b` | `a === b` | 对象/数组的 JS 相等是“同一个引用” |

### 最容易误判的 6 个点

1. **空数组和空对象在 JS 里是真值。**  
   Python 里 `bool([]) == False`，JS 里 `Boolean([]) === true`。所以不要写 `if (tasks)` 判断有没有数据，用 `tasks.length > 0`。

2. **对象/数组的相等是引用相等。**  
   `[1, 2] === [1, 2]` 是 `false`。比较内容要比较字段，或使用 id。

3. **`null` 和 `undefined` 都存在。**  
   `undefined` 常表示“没有这个值/属性不存在”，`null` 常表示“明确为空”。写类型时用 `T | undefined` 或 `T | null`，不要混着用。

4. **`const` 不等于不可变。**  
   `const task = { done: false }` 不能重新赋值 `task`，但可以 `task.done = true`。React 里不要这样改 state。

5. **类型断言 `as` 不会做运行时转换。**  
   `JSON.parse(text) as Task[]` 只是告诉编译器“相信我”，不会校验字段。AI 代码里看到 `as`，要警惕。

6. **JS 只有一种数字类型。**  
   没有 int/float；需要整数时用 `Math.floor` 等。大整数用 `BigInt`（业务里很少见）。

## 2. 读一个 TS + React 文件的顺序

不要从第一行开始逐字读。按这个顺序：

1. **组件/函数名**：它是页面、列表项，还是工具函数？
2. **props 类型**：输入是什么？
3. **state 和 hooks**：哪些数据会变？
4. **数据来源**：props、`fetch`、Context、localStorage？
5. **事件处理**：用户点了什么？改了哪个 state？
6. **渲染分支**：loading / error / empty / 正常？
7. **副作用**：`useEffect` 依赖了什么？返回的清理函数做了什么？
8. **导出**：这个文件对外暴露什么？

读完后用 5 行写出数据流：

```text
输入：TasksPage 接收当前用户 id
数据：从 /api/tasks 请求 Task[]
状态：tasks、loading、error
渲染：loading → 列表 / error → 错误提示 / 空 → EmptyState
事件：TaskCard 的 toggle → 回到 TasksPage 更新 tasks
副作用：挂载时请求；卸载时 abort
```

如果这 5 行写不出来，说明你还没读懂，先别改代码。

## 3. 对 AI 代码的 6 个问题

拿到一段 AI 代码，先问自己：

- [ ] 这个组件的**输入**是什么？类型是谁定的？
- [ ] 哪些是 **state**？哪些只是派生值？为什么？
- [ ] 用户操作后，哪个函数被调用？哪个 state 会变？
- [ ] 有没有**副作用**？依赖数组对吗？清理了吗？
- [ ] API 失败、数据为空、请求中，界面分别是什么？
- [ ] 哪些地方用了 `as`、`any`、`@ts-ignore`、`useMemo`、`useCallback`？为什么？

能回答这 6 个问题，你才算能 review 这段代码。

## 4. AI 代码常见“危险信号”

- `any`、`@ts-ignore`、`as unknown as ...`：跳过类型检查
- `JSON.parse(...) as Type`：假装 API 数据可信
- 直接 `push`、`splice`、`sort` 原数组当 state
- 用数组下标当 `key`
- `useEffect` 无限循环，或请求没有 loading/error
- 用 `useEffect` 做能用渲染直接算出来的派生值
- 请求没有 cleanup，或在组件卸载后继续 setState
- `useMemo` / `useCallback` 依赖数组漏项
- 把密钥写在 `VITE_` 环境变量里（会进客户端包）
- 一个组件几百行，变量名 `data`、`temp`、`res` 满天飞
- “能跑就行”，没有任何测试或边界处理

看到这些不一定要立刻删掉，但你要知道它为什么可能有问题。

## 5. 每天 10 分钟的“反刍”

不要只看不练。每天挑一段今天的 TS/React 代码，合上 AI 的解释，做：

1. 用 5 行写出数据流。
2. 标出 1 个你不认识的语法或 API。
3. 改一个地方，看界面/测试怎么变。
4. 把不懂的写进 [NOTES.md](../NOTES.md)。

> 能改对、能说清为什么，才叫会。只会粘贴，不叫会。

## 6. 怎么让 AI 帮你，而不是替你看懂

- 先让它给**最小 diff**，不要一次生成整页。
- 明确要求：**类型定义、数据来源、边界情况、测试**。
- 让它解释“为什么这样写”，但你要用官方文档或实验结果验证。
- 看到不认识的库，先查它的官方文档，不要只信 AI 的复述。
- 它给的代码，先跑 `npm run typecheck`、`npm run lint`、测试，再改。
- 不懂的代码，不要直接进你的项目。

## 7. 自测

看完这段代码，你能回答吗？

```tsx
function TaskList({ tasks }: { tasks: Task[] }) {
  const [keyword, setKeyword] = useState('')

  const visible = keyword
    ? tasks.filter(task =>
        task.title.toLowerCase().includes(keyword.toLowerCase()),
      )
    : tasks

  return (
    <>
      <input value={keyword} onChange={e => setKeyword(e.target.value)} />
      {visible.length === 0 ? (
        <p>没有任务</p>
      ) : (
        <ul>
          {visible.map(task => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      )}
    </>
  )
}
```

- `tasks` 是 state 还是 props？
- `keyword` 变了以后，哪个值会重新计算？
- `key` 为什么用 `task.id`？
- 如果 `tasks` 是空数组，会显示什么？
- `visible` 需要放进 `useState` 吗？为什么？

答案：`tasks` 是 props；`keyword` 变化会让组件重新渲染，`visible` 随之重新计算；`key` 用稳定 id；空数组显示“没有任务”；`visible` 是派生值，不应放进 state。

---

相关：[React 基础](./react-essentials.md) · [TS 基础](./ts-for-react.md) · [上岗验收](./work-ready.md)
