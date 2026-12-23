/**
 * Day 3 的类型检查测试。
 *
 * 这个文件不会被执行，只参与 tsc 类型检查。
 * @ts-expect-error 的意思是：下一行必须报类型错误。
 * 如果类型写得太宽（例如还是 any），这条指令会变成“未使用”，tsc 也会报错。
 */

import {
  createTask,
  getById,
  getOpenTasks,
  getTaskSummary,
  toTaskResult,
  updateTask,
} from './day-03.ts'
import type {
  Task,
  TaskDraft,
  TaskPatch,
  TaskPriority,
  TaskResult,
  TaskStatus,
} from './day-03.ts'

const draft: TaskDraft = {
  title: 'Write tests',
  status: 'open',
  priority: 'high',
  tags: ['test'],
}

const task: Task = createTask(draft)
const updated: Task[] = updateTask([task], task.id, { status: 'done' })
const openTasks: Task[] = getOpenTasks(updated)
const summary: string = getTaskSummary(task)
const found: Task | undefined = getById(updated, task.id)
const success: TaskResult = { status: 'success', task }
const failure: TaskResult = { status: 'error', message: 'not found' }
const result: TaskResult = toTaskResult(found)

// 这些赋值都应该失败
// @ts-expect-error TaskStatus 只有 open 和 done
const invalidStatus: TaskStatus = 'blocked'

// @ts-expect-error TaskPriority 只有 low、medium、high
const invalidPriority: TaskPriority = 'urgent'

// @ts-expect-error Task 需要 title
const missingTitle: Task = {
  id: 't2',
  status: 'open',
  priority: 'low',
  tags: [],
}

const draftWithId: TaskDraft = {
  // @ts-expect-error TaskDraft 不能包含 id
  id: 't2',
  title: 'Bad draft',
  status: 'open',
  priority: 'low',
  tags: [],
}

// @ts-expect-error TaskPatch 的 status 只能是 TaskStatus
const invalidPatch: TaskPatch = { status: 'blocked' }

// @ts-expect-error success 分支必须有 task
const invalidSuccess: TaskResult = { status: 'success' }

// @ts-expect-error getById 返回类型由输入元素类型决定，不是 string
const wrongType: string = getById([{ id: 'w1', name: 'Ada' }], 'w1')

void openTasks
void summary
void success
void failure
void result
void invalidStatus
void invalidPriority
void missingTitle
void draftWithId
void invalidPatch
void invalidSuccess
void wrongType
