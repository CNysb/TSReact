import type { Task } from "./data";
import { Link } from "react-router";
import { TaskDelete } from "./taskDelete";

type TaskCardProps = {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}



export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <li className={`task-card${task.status === 'done' ? ' done' : ''}`}>
      <input
        type="checkbox"
        checked={task.status === 'done'}
        onChange={() => onToggle(task.id)}
      />

      <div className="task-body">
        <p className="task-title">
          <Link to={`/tasks/${task.id}`}>{task.title}</Link>
        </p>
        <p className="task-meta">
          <span>{task.priority}</span>
          <span>{task.status}</span>
        </p>
        <TaskDelete onDelete={() => onDelete(task.id)} />
      </div>
    </li>
  )
}
