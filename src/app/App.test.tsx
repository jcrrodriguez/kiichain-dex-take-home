import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('renders the three route links', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'Market' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Watchlist' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Market' })).toBeInTheDocument()
  })
})
