import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { TaskForm } from './taskForm'

test('标题为空时显示错误，不调用 onCreate', async () => {
  const user = userEvent.setup()
  const onCreate = vi.fn()

  render(<TaskForm onCreate={onCreate} />)

  await user.click(screen.getByRole('button', { name: '添加' }))

  expect(screen.getByRole('alert')).toHaveTextContent('标题不能为空')
  expect(onCreate).not.toHaveBeenCalled()
})
