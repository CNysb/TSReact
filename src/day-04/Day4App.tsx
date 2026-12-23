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

import { useState } from 'react'
import { initialTasks } from './data'
import type { Task } from './data'
import { TaskList } from './taskList';
import { TaskClear } from './taskClear';


export function Day4App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map(task => task.id === id ? { ...task, status: task.status === 'open' ? 'done' : 'open' } : task,)
    )
  }

  function clearTasks() {
    setTasks([])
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

      <section className="day4-panel">
        <TaskList tasks={tasks} onToggle={toggleTask} />
        <TaskClear onClear={clearTasks} />
      </section>
    </main>
  )
}
