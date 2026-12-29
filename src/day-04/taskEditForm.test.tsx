import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { TaskEditForm } from './taskEditForm.tsx'
import type { Task } from './data'


const task: Task = {
  id: 't1',
  title: 'Fix login bug',
  status: 'open',
  priority: 'high',
  tags: ['auth']
}

test('修改标题和优先级', async () => {
  const user = userEvent.setup()
  const onSave = vi.fn()

  render(<TaskEditForm task={task} onSave={onSave} />)

  const input = screen.getByDisplayValue('Fix login bug')

  await user.clear(input)
  await user.type(input, 'Fix login issue')

  await user.selectOptions(
    screen.getByRole('combobox'), 'low'
  )

  await user.click(screen.getByRole('button', { name: '保存' }))

  expect(onSave).toHaveBeenLastCalledWith('t1', 'Fix login issue', 'low')

})
