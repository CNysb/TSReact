import { render, screen } from "@testing-library/react";
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from "react-router";
import { expect, test, vi } from "vitest";
import { TaskCard } from "./taskCard";
import type { Task } from "./data";



const task: Task = {
  id: 't1',
  title: 'Fix login bug',
  status: 'open',
  priority: 'high',
  tags: ['auth'],
}


function renderCard(task: Task, onToggle: (id: string) => void) {
  render(
    <MemoryRouter>
      <ul>
        <TaskCard task={task} onToggle={onToggle} />
      </ul>
    </MemoryRouter>
  )
}


test('点击checkbox调用onToggle', async () => {
  const user = userEvent.setup()
  const onToggle = vi.fn()

  renderCard(task, onToggle)

  await user.click(screen.getByRole('checkbox'))
  expect(onToggle).toHaveBeenCalledWith('t1')

})

test('完成状态应用done class', () => {
  renderCard({ ...task, status: 'done' }, vi.fn())

  expect(screen.getByRole('listitem')).toHaveClass('task-card', 'done')
})
