/**
 * Day 1 练习：TypeScript 的运行时基础（值、数组与不可变更新）。
 *
 * 规则：
 * 1. 不要修改传入的 tasks 数组，也不要改数组里的 task 对象。
 * 2. 用 filter / map / find / reduce 等数组方法完成。
 * 3. 先跑 pnpm practice:test 看失败信息，再逐个实现。
 * 4. 类型注释先照着用，Day 3 会系统讲 TypeScript。
 *
 * 运行测试：pnpm practice:test
 * 检查类型：pnpm practice:check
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
  void tasks
  throw new Error('TODO: getOpenTaskTitles')
}

/** 返回一个新数组：id 对应的任务 status 变成 done；原数组不能变。 */
export function markTaskDone(tasks: Task[], id: string): Task[] {
  void tasks
  void id
  throw new Error('TODO: markTaskDone')
}

/** 按 id 找任务；找不到返回 undefined。 */
export function getTaskById(tasks: Task[], id: string): Task | undefined {
  void tasks
  void id
  throw new Error('TODO: getTaskById')
}

/**
 * 搜索任务：不区分大小写，匹配 title 或任意一个 tag。
 * 空字符串返回全部任务。
 */
export function searchTasks(tasks: Task[], keyword: string): Task[] {
  void tasks
  void keyword
  throw new Error('TODO: searchTasks')
}

/** 统计 open / done 数量，例如 { open: 3, done: 1 }。 */
export function countByStatus(tasks: Task[]): Record<Task['status'], number> {
  void tasks
  throw new Error('TODO: countByStatus')
}

/**
 * 返回一个新数组，按优先级从高到低排序：high → medium → low。
 * 原数组顺序不能变。
 */
export function sortByPriority(tasks: Task[]): Task[] {
  void tasks
  throw new Error('TODO: sortByPriority')
}
