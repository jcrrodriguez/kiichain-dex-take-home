import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TokenSparkline } from './TokenSparkline'

vi.mock('./sessionHistoryStore', () => ({
  useSessionHistory: () => [
    { price: 1, timestamp: 1 },
    { price: 2, timestamp: 2 },
  ],
}))

describe('TokenSparkline', () => {
  it('keeps generous spacing between the graph and its caption', () => {
    render(<TokenSparkline symbol="BTC" />)

    expect(screen.getByText(/Session chart · 2 points/i)).toHaveClass('mt-6')
  })
})
