import type { Task } from "./data";

type TaskCardProps = {
  task: Task
  onToggle: (id: string) => void
}



export function TaskCard({ task, onToggle }: TaskCardProps) {
  return (
    <li className={`task-card${task.status === 'done' ? ' done' : ''}`}>
      <input
        type="checkbox"
        checked={task.status === 'done'}
        onChange={() => onToggle(task.id)}
      />

      <div className="task-body">
        <p className="task-title">{task.title}</p>
        <p className="task-meta">
          <span>{task.priority}</span>
          <span>{task.status}</span>
        </p>
      </div>
    </li>
  )
}
