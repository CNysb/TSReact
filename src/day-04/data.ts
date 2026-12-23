export type TaskStatus = 'open' | 'done'

export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: string
  title: string
  status: TaskStatus
  priority: TaskPriority
  tags: string[]
  assignee?: string
}

export const initialTasks: Task[] = [
  {
    id: 't1',
    title: 'Fix login bug',
    status: 'open',
    priority: 'high',
    tags: ['auth', 'bug'],
  },
  {
    id: 't2',
    title: 'Write onboarding docs',
    status: 'done',
    priority: 'medium',
    tags: ['docs'],
  },
  {
    id: 't3',
    title: 'Add dark mode',
    status: 'open',
    priority: 'low',
    tags: ['ui'],
  },
  {
    id: 't4',
    title: 'Review API error handling',
    status: 'open',
    priority: 'medium',
    tags: ['api'],
  },
]
