import { Link, useParams } from "react-router";
import type { Task, TaskPriority } from "./data";
import { TaskEditForm } from "./taskEditForm";


type TaskDetailProps = {
  tasks: Task[],
  onUpdate: (
    id: string,
    title: string,
    priority: TaskPriority
  ) => void
}

export function TaskDetail({ tasks, onUpdate }: TaskDetailProps) {
  const { id } = useParams()
  const task = tasks.find(item => item.id === id)

  if (!task) {
    return (
      <section className="day4-panel">
        <Link to="/"> ←返回列表</Link>
        <p className="task-empty">任务不存在</p>
      </section>
    )
  }

  return (
    <section className="day4-panel">
      <Link to="/"> ←返回列表</Link>
      <h2>{task.title}</h2>
      <p>状态: {task.status}</p>
      <p>优先级: {task.priority}</p>
      {task.assignee && <p>负责人: {task.assignee}</p>}
      <p>标签: {task.tags.join('~') || '无'}</p>

      <TaskEditForm key={task.id} task={task} onSave={onUpdate}></TaskEditForm>
    </section>
  )
}
