import type { Task } from "./data";
import { TaskCard } from "./taskCard";

type TaskListProps = {
  tasks: Task[]
  onToggle: (id: string) => void
}


export function TaskList({ tasks, onToggle }: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="task-empty">没有任务</p>
  }

  return (
    <ul className="task-list">
      {
        tasks.map(task => (<TaskCard key={task.id} task={task} onToggle={onToggle} />))
      }
    </ul>
  )
}
