import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { StyleguidePage } from './StyleguidePage'

const mocks = vi.hoisted(() => ({
  success: vi.fn(),
}))

vi.mock('../features/wallet/WalletDialogContext', () => ({
  useWalletDialog: () => ({ openConnect: vi.fn() }),
}))

vi.mock('sileo', () => ({
  sileo: { success: mocks.success },
}))

afterEach(() => {
  cleanup()
  mocks.success.mockReset()
})

describe('StyleguidePage', () => {
  it('keeps the essential design catalogue without product-screen duplicates', () => {
    render(
      <MemoryRouter>
        <StyleguidePage />
      </MemoryRouter>,
    )

    for (const heading of [
      'Accent',
      'Surface',
      'Status',
      'Display',
      'Body',
      'Data',
      'Buttons',
      'Motion',
      'Segmented',
      'Elevation',
      'States & feedback',
    ]) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    }

    expect(screen.queryByRole('heading', { name: 'Market row' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Rate grid card' })).not.toBeInTheDocument()
  })

  it('expands into the detailed catalogue', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <StyleguidePage />
      </MemoryRouter>,
    )

    expect(screen.queryByRole('heading', { name: 'Motion tokens' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Expand' }))

    for (const heading of ['Filter toolbar', 'Empty & error states', 'Color tokens', 'Shape', 'Motion tokens']) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'Collapse' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('triggers the Sileo toast example', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <StyleguidePage />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: 'Trigger toast' }))

    await user.click(screen.getByRole('button', { name: 'Trigger toast' }))

    expect(mocks.success).toHaveBeenCalledTimes(2)
    const [first, second] = mocks.success.mock.calls.map(([options]) => options)
    expect(first).toMatchObject({ title: 'BTC added to watchlist' })
    expect(first.id).not.toBe(second.id)
  })
})
