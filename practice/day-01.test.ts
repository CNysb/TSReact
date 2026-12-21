import assert from 'node:assert/strict'
import test from 'node:test'
import {
  countByStatus,
  dayOneTasks,
  getOpenTaskTitles,
  getTaskById,
  markTaskDone,
  searchTasks,
  sortByPriority,
} from './day-01.ts'

test('getOpenTaskTitles: 只返回 open 任务的标题，保持顺序', () => {
  const tasks = structuredClone(dayOneTasks)

  assert.deepEqual(getOpenTaskTitles(tasks), [
    'Fix login bug',
    'Add dark mode',
    'Review API error handling',
  ])
})

test('markTaskDone: 返回新数组，且不修改原数组', () => {
  const tasks = structuredClone(dayOneTasks)
  const updated = markTaskDone(tasks, 't1')

  assert.notEqual(updated, tasks)
  assert.equal(updated.find((task) => task.id === 't1')?.status, 'done')
  assert.equal(tasks.find((task) => task.id === 't1')?.status, 'open')
  assert.equal(updated.length, tasks.length)
})

test('getTaskById: 找到返回任务，找不到返回 undefined', () => {
  const tasks = structuredClone(dayOneTasks)

  assert.equal(getTaskById(tasks, 't3')?.title, 'Add dark mode')
  assert.equal(getTaskById(tasks, 'nope'), undefined)
})

test('searchTasks: 不区分大小写，匹配 title 或 tags', () => {
  const tasks = structuredClone(dayOneTasks)

  assert.deepEqual(
    searchTasks(tasks, 'API').map((task) => task.id),
    ['t4'],
  )
  assert.deepEqual(
    searchTasks(tasks, 'AUTH').map((task) => task.id),
    ['t1'],
  )
  assert.equal(searchTasks(tasks, '').length, tasks.length)
})

test('countByStatus: 按状态统计数量', () => {
  const tasks = structuredClone(dayOneTasks)

  assert.deepEqual(countByStatus(tasks), { open: 3, done: 1 })
})

test('sortByPriority: 返回新数组，按 high → medium → low 排序', () => {
  const tasks = structuredClone(dayOneTasks)
  const sorted = sortByPriority(tasks)

  assert.notEqual(sorted, tasks)
  assert.deepEqual(
    sorted.map((task) => task.id),
    ['t1', 't2', 't4', 't3'],
  )
  assert.deepEqual(
    tasks.map((task) => task.id),
    ['t1', 't2', 't3', 't4'],
  )
})
