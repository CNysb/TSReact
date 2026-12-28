import { useState } from "react"
import type { SubmitEvent } from "react"
import type { TaskPriority } from "./data"


type TaskFormProps = {
  onCreate: (title: string, priority: TaskPriority) => void
}


export function TaskForm({ onCreate }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('medium')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      setError('标题不能为空')
      return
    }

    setError(null)
    onCreate(trimmed, priority)
    setTitle('')
    setPriority('medium')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={event => setTitle(event.target.value)}
        placeholder="新任务标题"
      />
      <select
        value={priority}
        onChange={event => setPriority(event.target.value as TaskPriority)}
      >
        <option value='high'>高</option>
        <option value='medium'>中</option>
        <option value='low'>低</option>
      </select>

      {error && <p role="alert">{error}</p>}
      <button type='submit'>添加</button>
    </form>
  )
}


