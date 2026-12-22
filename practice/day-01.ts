/**
 * Day 1 练习：TypeScript 的运行时基础（值、数组与不可变更新）。
 *
 * 规则：
 * 1. 不要修改传入的 tasks 数组，也不要改数组里的 task 对象。
 * 2. 用 filter / map / find / reduce 等数组方法完成。
 * 3. 先跑 npm run practice:test 看失败信息，再逐个实现。
 * 4. 类型注释先照着用，Day 3 会系统讲 TypeScript。
 *
 * 运行测试：npm run practice:test
 * 检查类型：npm run practice:check
 */

export type Task = {
  id: string
  title: string
  status: 'open' | 'done'
  priority: 'low' | 'medium' | 'high'
  tags: string[]
}

export const dayOneTasks: Task[] = [
  {
    id: 't1',
    title: 'Fix login bug',
    status: 'open',
    priority: 'high',
    tags: ['auth', 'bug'],
  },
  {
    id: 't2',
    title: 'Write onboarding docs',
    status: 'done',
    priority: 'medium',
    tags: ['docs'],
  },
  {
    id: 't3',
    title: 'Add dark mode',
    status: 'open',
    priority: 'low',
    tags: ['ui'],
  },
  {
    id: 't4',
    title: 'Review API error handling',
    status: 'open',
    priority: 'medium',
    tags: ['api'],
  },
]

/** 返回所有 open 任务的 title，保持原顺序。 */
export function getOpenTaskTitles(tasks: Task[]): string[] {
  return tasks.filter(t => t.status === "open").map(t => t.title)
}

/** 返回一个新数组：id 对应的任务 status 变成 done；原数组不能变。 */
export function markTaskDone(tasks: Task[], id: string): Task[] {
  return tasks.map(t => t.id === id ? { ...t, status: "done" } : t)
}

/** 按 id 找任务；找不到返回 undefined。 */
export function getTaskById(tasks: Task[], id: string): Task | undefined {
  return tasks.find(t => t.id === id)
}

/**
 * 搜索任务：不区分大小写，匹配 title 或任意一个 tag。
 * 空字符串返回全部任务。
 */
export function searchTasks(tasks: Task[], keyword: string): Task[] {
  const needle = keyword.toLowerCase()

  return tasks.filter(
    t => t.title.toLowerCase().includes(needle) || t.tags.some(tag => tag.toLowerCase().includes(needle))
  )

}

/** 统计 open / done 数量，例如 { open: 3, done: 1 }。 */
export function countByStatus(tasks: Task[]): Record<Task['status'], number> {
  return tasks.reduce(
    (counts, task) => {
      counts[task.status] += 1
      return counts
    },
    { open: 0, done: 0 }
  )
}

/**
 * 返回一个新数组，按优先级从高到低排序：high → medium → low。
 * 原数组顺序不能变。
 */
export function sortByPriority(tasks: Task[]): Task[] {
  const rank: Record<Task['priority'], number> = {
    high: 3,
    medium: 2,
    low: 1,
  }

  return tasks.toSorted(
    (a, b) => rank[b.priority] - rank[a.priority]
  )
}
