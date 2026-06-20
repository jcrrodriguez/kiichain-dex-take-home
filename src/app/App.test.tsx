import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { AppProviders } from './AppProviders'

describe('App', () => {
  it('renders primary navigation and the wallet action', () => {
    render(
      <AppProviders>
        <App />
      </AppProviders>,
    )

    expect(screen.getByRole('link', { name: 'Market' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Watchlist' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Connect wallet' })).toBeInTheDocument()
  })
})
