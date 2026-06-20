import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { RateValue } from './RateValue'

vi.mock('slot-text/react', () => ({
  SlotText: ({
    text,
    options,
  }: {
    text: string
    options: { direction: string }
  }) => <output data-direction={options.direction}>{text}</output>,
}))

describe('RateValue', () => {
  it('keeps the latest movement direction without render-time state updates', () => {
    const { rerender } = render(<RateValue value={10} />)
    expect(screen.getByRole('status')).toHaveAttribute('data-direction', 'up')

    rerender(<RateValue value={9} />)
    expect(screen.getByRole('status')).toHaveAttribute('data-direction', 'down')

    rerender(<RateValue value={9} className="changed" />)
    expect(screen.getByRole('status')).toHaveAttribute('data-direction', 'down')
  })
})
