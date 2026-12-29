/**
 * Day 4：React 核心。
 *
 * 目标：
 * 1. 用 useState 管理 tasks
 * 2. 用 .map 渲染任务列表，key 使用 task.id
 * 3. 把单条任务拆成 TaskCard 组件，传入 props
 * 4. 点 checkbox 时，用不可变更新切换 status
 * 5. tasks 为空时显示空状态
 *
 * 可以参考 src/App.tsx 里的 useState、map、filter。
 * 数据在 ./data.ts，样式在 ./day-04.css。
 */

import { Route } from 'react-router'
import { useState, useEffect } from 'react'
import { initialTasks } from './data'
import type { Task, TaskPriority } from './data'
import { TaskList } from './taskList';
import { TaskClear } from './taskClear';
import { TaskForm } from './taskForm';
import { Routes } from 'react-router';
import { TaskDetail } from './taskDetail';


type Filter = 'all' | 'open' | 'done'

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'open', label: '未完成' },
  { value: 'done', label: '已完成' },
]

const STORAGE_KEY = 'task-board-tasks-v1'

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return initialTasks
    }

    const parsed: unknown = JSON.parse(raw)

    if (!Array.isArray(parsed)) {
      return initialTasks
    }

    return parsed as Task[]

  } catch {
    return initialTasks
  }

}



export function Day4App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [filter, setFilter] = useState<Filter>('all')
  const visibleTasks = filter === 'all' ? tasks : tasks.filter(task => task.status === filter)


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map(task => task.id === id ? { ...task, status: task.status === 'open' ? 'done' : 'open' } : task,)
    )
  }

  function deleteTask(id: string) {
    setTasks(current => current.filter(task => task.id !== id))
  }

  function clearTasks() {
    setTasks([])
  }

  function addTask(title: string, priority: TaskPriority) {
    setTasks(current => [
      {
        id: crypto.randomUUID(),
        title,
        status: 'open',
        priority,
        tags: []
      },
      ...current,
    ])
  }

  function updateTask(id: string, title: string, priority: TaskPriority) {
    setTasks(current => current.map(task => task.id === id ? { ...task, title, priority } : task))
  }


  return (
    <main className="day4">
      <header className="day4-header">
        <p className="day4-eyebrow">Day 4 · React 核心</p>
        <h1>任务列表</h1>
        <p className="day4-lead">
          用组件、props、state 和列表渲染，把一个可交互的任务列表做出来。
        </p>
      </header>
      <Routes>

        <Route path="/" element={
          <section className="day4-panel">
            <TaskForm onCreate={addTask} />
            <div className="task-filters">
              {
                FILTERS.map(item => (
                  <button key={item.value} type="button" className={filter === item.value ? 'task-filter active' : 'task-filter'} aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>{item.label}</button>
                ))
              }
            </div>
            <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
            <TaskClear onClear={clearTasks} />
          </section>
        } />
        <Route path="/tasks/:id" element={<TaskDetail tasks={tasks} onUpdate={updateTask} />} />

        <Route path="*" element={<p className="task-empty">页面不存在</p>} />
      </Routes>

    </main>
  )
}
