/**
 * Day 3 练习：TypeScript 类型系统。
 *
 * 任务：把下面的 any 替换成真实类型。
 * 可以参考 docs/ts-for-react.md。
 *
 * 运行类型检查：npm run practice:check
 * 运行行为测试：npm run practice:test（day-03 没有运行时测试）
 */

import { randomUUID } from 'node:crypto'

// TODO: 只允许 open 和 done
export type TaskStatus = any

// TODO: 只允许 low、medium、high
export type TaskPriority = any

// TODO: 任务模型
// 字段：
// id: string
// title: string
// status: TaskStatus
// priority: TaskPriority
// tags: string[]
// assignee?: string
export type Task = any

// TODO: 新建任务时的数据，不应该包含 id
// 提示：Omit
export type TaskDraft = any

// TODO: 更新任务时允许只传部分字段
// 允许修改 title、status、priority、assignee 中的任意一个
// 提示：Partial + Pick
export type TaskPatch = any

// TODO: 区分成功和失败的结果
// success: { status: 'success'; task: Task }
// error:   { status: 'error'; message: string }
export type TaskResult = any

export function createTask(draft: TaskDraft): Task {
  return {
    id: randomUUID(),
    ...draft,
  }
}

export function updateTask(
  tasks: Task[],
  id: string,
  patch: TaskPatch,
): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, ...patch } : task,
  )
}

export function getOpenTasks(tasks: Task[]): Task[] {
  return tasks.filter((task) => task.status === 'open')
}

export function getTaskSummary(task: Task): string {
  const assignee = task.assignee ?? '未分配'
  return `${task.title} [${task.status}] (${task.priority}) - ${assignee}`
}

/**
 * 泛型示例：按 id 找元素，返回类型与传入数组的元素类型一致。
 */
export function getById<T extends { id: string }>(
  items: T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id)
}

export function toTaskResult(task: Task | undefined): TaskResult {
  if (!task) {
    return { status: 'error', message: 'Task not found' }
  }
  return { status: 'success', task }
}
