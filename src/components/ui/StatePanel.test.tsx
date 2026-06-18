import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { StatePanel } from './StatePanel'

describe('StatePanel', () => {
  it('renders an accessible retry action', () => {
    render(
      <StatePanel title="Rates unavailable" actionLabel="Try again" onAction={vi.fn()}>
        Check your connection.
      </StatePanel>,
    )
    expect(screen.getByRole('heading', { name: 'Rates unavailable' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})
