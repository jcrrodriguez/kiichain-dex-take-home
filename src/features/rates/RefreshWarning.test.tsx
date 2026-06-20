import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { RefreshWarning } from './RefreshWarning'

describe('RefreshWarning', () => {
  it('renders page-specific copy and an optional retry action', async () => {
    const retry = vi.fn()
    const user = userEvent.setup()
    render(
      <RefreshWarning actionLabel="Retry" onAction={retry}>
        Live refresh failed.
      </RefreshWarning>,
    )

    expect(screen.getByRole('status')).toHaveTextContent('Live refresh failed.')
    await user.click(screen.getByRole('button', { name: 'Retry' }))
    expect(retry).toHaveBeenCalledOnce()
  })
})
