import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { TokenDetailPage } from './TokenDetailPage'

vi.mock('../features/rates/useRates', () => ({
  useRates: () => ({
    data: { BTC: 37110 },
    dataUpdatedAt: Date.now(),
    isLoading: false,
  }),
}))

vi.mock('../features/watchlist/WatchlistContext', () => ({
  useWatchlist: () => ({
    isWatched: () => false,
    toggle: vi.fn(),
  }),
}))

describe('TokenDetailPage', () => {
  it('keeps the Watchlist label inside its action and omits Source details', () => {
    render(
      <MemoryRouter initialEntries={['/token/BTC']}>
        <Routes>
          <Route path="/token/:id" element={<TokenDetailPage />} />
        </Routes>
      </MemoryRouter>,
    )

    const button = screen.getByRole('button', { name: 'Add BTC to watchlist' })
    expect(within(button).getByText('Watchlist')).toBeInTheDocument()
    expect(screen.queryByText('Source')).not.toBeInTheDocument()
    expect(screen.queryByText('/rates')).not.toBeInTheDocument()
  })
})
