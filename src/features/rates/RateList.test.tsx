import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { RateList } from './RateList'

describe('RateList', () => {
  it('renders the supplied symbols and formats USD values', () => {
    render(
      <MemoryRouter>
        <RateList
          rates={{ ETH: 1674.582, ADA: 0.16128009 }}
          symbols={['ADA', 'ETH']}
          isWatched={() => false}
          onToggle={() => undefined}
        />
      </MemoryRouter>,
    )

    const links = screen.getAllByRole('link')
    expect(links.map((link) => link.getAttribute('aria-label'))).toEqual([
      'View ADA details',
      'View ETH details',
    ])
    expect(screen.getByLabelText('$0.16128')).toBeInTheDocument()
    expect(screen.getByLabelText('$1,674.58')).toBeInTheDocument()
  })
})
