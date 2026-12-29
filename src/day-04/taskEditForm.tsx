import { useState } from "react";
import type { SubmitEvent } from "react";
import type { Task, TaskPriority } from "./data";


type TaskEditFormProps = {
  task: Task,
  onSave: (
    id: string,
    title: string,
    priority: TaskPriority
  ) => void
}

export function TaskEditForm({ task, onSave }: TaskEditFormProps) {
  const [title, setTitle] = useState(task.title)
  const [priority, setPriority] = useState<TaskPriority>(task.priority)

  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmed = title.trim()

    if (!trimmed) {
      setError('标题不能为空')
      return
    }
    setError(null)
    onSave(task.id, trimmed, priority)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={event => setTitle(event.target.value)} placeholder="任务标题" />
      <select value={priority} onChange={event => setPriority(event.target.value as TaskPriority)}>
        <option value='high'>高</option>
        <option value='medium'>中</option>
        <option value='low'>低</option>
      </select>
      {error && <p role='alert'>{error}</p>}
      <button type='submit'>保存</button>
    </form>
  )

}
