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

export type TaskStatus = "done" | "open"

export type TaskPriority = "low" | "medium" | "high"

export type Task = {
  id: string,
  title: string,
  status: TaskStatus,
  priority: TaskPriority,
  tags: string[],
  assignee?: string
}

export type TaskDraft = Omit<Task, "id">

export type TaskPatch = Partial<Pick<Task, "title" | "status" | "priority" | "assignee">>

// TODO: 区分成功和失败的结果
// success: { status: 'success'; task: Task }
// error:   { status: 'error'; message: string }
export type TaskSuccess = {
  status: "success",
  task: Task
}
export type TaskFail = {
  status: "error",
  message: string
}
export type TaskResult = TaskSuccess | TaskFail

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
