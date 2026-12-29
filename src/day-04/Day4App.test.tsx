import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router";
import { beforeEach, expect, test } from "vitest";
import { Day4App } from "./Day4App";

beforeEach(() => {
  localStorage.clear()
})


test('点击已完成只显示已完成任务', async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter>
      <Day4App />
    </MemoryRouter>
  )

  await user.click(screen.getByRole('button', { name: '已完成' }))

  expect(screen.getByText('Write onboarding docs')).toBeInTheDocument()
  expect(screen.queryByText('Fix login bug')).not.toBeInTheDocument()

})

test('点击删除后列表少一条', async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter><Day4App /></MemoryRouter>
  )

  expect(screen.getByText('Fix login bug')).toBeInTheDocument()

  const deleteButtons = screen.getAllByRole('button', { name: '删除' })

  await user.click(deleteButtons[0])

  expect(screen.queryByText('Fix login bug')).not.toBeInTheDocument()


})
