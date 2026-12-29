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
