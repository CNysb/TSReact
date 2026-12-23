export type SprintPhase = '准备' | '基础' | 'React' | '实战'

export type SprintDay = {
  day: number
  date: string
  phase: SprintPhase
  title: string
  focus: string
  deliverable: string
}

export const SPRINT_START_DATE = '2026-12-21'
export const SPRINT_END_DATE = '2027-01-03'

export const sprintDays: SprintDay[] = [
  {
    day: 0,
    date: '2026-12-21',
    phase: '准备',
    title: '跑起来 + 摸底',
    focus: '环境、Git、基线笔记、确认目标',
    deliverable: '项目可运行，完成 NOTES 基线，提交第一次 commit',
  },
  {
    day: 1,
    date: '2026-12-22',
    phase: '基础',
    title: 'TS 运行时基础 1：值与函数',
    focus: '对象/数组、解构、展开、闭包、map/filter/find/reduce',
    deliverable: '实现 practice/day-01.ts 的 6 个函数，测试通过',
  },
  {
    day: 2,
    date: '2026-12-23',
    phase: '基础',
    title: 'TS 运行时基础 2：异步与模块',
    focus: 'import/export、Promise、async/await、fetch、错误处理',
    deliverable: '完成 practice/day-02.ts 的 loadUser / loadUsers，测试通过',
  },
  {
    day: 3,
    date: '2026-12-24',
    phase: '基础',
    title: 'TypeScript 核心',
    focus: '基础类型、interface/type、联合类型、收窄、泛型、工具类型',
    deliverable: '完成 practice/day-03.ts 的类型，npm run practice:check 通过',
  },
  {
    day: 4,
    date: '2026-12-25',
    phase: 'React',
    title: 'React 核心',
    focus: 'JSX、组件、props、children、事件、useState、列表与条件渲染',
    deliverable: '完成 src/day-04/Day4App.tsx 的任务列表 + 切换状态',
  },
  {
    day: 5,
    date: '2026-12-26',
    phase: 'React',
    title: '表单与状态',
    focus: '受控组件、表单校验、派生状态、提升状态、useReducer',
    deliverable: '新增/编辑/筛选任务，校验错误可见',
  },
  {
    day: 6,
    date: '2026-12-27',
    phase: 'React',
    title: '副作用与数据请求',
    focus: 'useEffect、依赖数组、清理、loading/error、自定义 Hook',
    deliverable: '用户搜索或任务请求，包含 loading/error/空状态',
  },
  {
    day: 7,
    date: '2026-12-28',
    phase: 'React',
    title: '路由与应用结构',
    focus: 'React Router、布局、详情页、Context、错误边界、文件组织',
    deliverable: '多页任务应用，详情页可通过 URL 访问',
  },
  {
    day: 8,
    date: '2026-12-29',
    phase: '实战',
    title: '读懂 AI 生成/现有代码',
    focus: '入口、数据流、类型边界、API 层、AI 代码危险信号、Git、常见库地图',
    deliverable: '阅读并修改一段 AI 生成或现有代码，写 1 页数据流笔记',
  },
  {
    day: 9,
    date: '2026-12-30',
    phase: '实战',
    title: '测试与调试',
    focus: 'Vitest、React Testing Library、React DevTools、TS 报错',
    deliverable: '3 个行为测试 + 修复 2 个 bug',
  },
  {
    day: 10,
    date: '2026-12-31',
    phase: '实战',
    title: '终项目 1：需求与数据层',
    focus: '需求拆解、类型设计、本地/模拟 API、状态设计',
    deliverable: '项目骨架 + 数据层 + 列表页',
  },
  {
    day: 11,
    date: '2027-01-01',
    phase: '实战',
    title: '终项目 2：交互闭环',
    focus: '表单、校验、持久化、筛选、加载/错误/空状态',
    deliverable: 'CRUD 闭环 + 持久化',
  },
  {
    day: 12,
    date: '2027-01-02',
    phase: '实战',
    title: '终项目 3：打磨与交付',
    focus: '测试、样式、响应式、可访问性、构建、部署、README',
    deliverable: '线上可访问的演示 + build/test 通过',
  },
  {
    day: 13,
    date: '2027-01-03',
    phase: '实战',
    title: '验收与查漏',
    focus: '自测、代码走查、3 分钟演示、下一步计划',
    deliverable: '最终验收清单通过，写下 3 个薄弱点与后续计划',
  },
]
