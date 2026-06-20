import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { WatchToggleButton } from './WatchToggleButton'

describe('WatchToggleButton', () => {
  it('renders an optional visible label inside the button', () => {
    render(
      <WatchToggleButton
        label="Watchlist"
        onToggle={() => undefined}
        symbol="BTC"
        watched={false}
      />,
    )

    const button = screen.getByRole('button', { name: 'Add BTC to watchlist' })
    expect(within(button).getByText('Watchlist')).toBeInTheDocument()
  })
})
