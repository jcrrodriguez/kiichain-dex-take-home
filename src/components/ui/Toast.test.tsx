import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AppToaster } from './Toast'

const mocks = vi.hoisted(() => ({
  toaster: vi.fn(({ children }: { children?: React.ReactNode }) => (
    <div data-testid="sileo-toaster">{children}</div>
  )),
}))

vi.mock('sileo', () => ({
  Toaster: mocks.toaster,
}))

describe('AppToaster', () => {
  it('applies the Kii theme and existing toast behavior', () => {
    render(<AppToaster />)

    expect(screen.getByTestId('sileo-toaster')).toBeInTheDocument()
    expect(mocks.toaster).toHaveBeenCalledWith(
      expect.objectContaining({
        offset: 20,
        position: 'top-center',
        theme: 'dark',
        options: expect.objectContaining({
          duration: 3000,
          fill: '#262626',
          roundness: 16,
          styles: expect.objectContaining({
            badge: expect.stringContaining('bg-kii-400'),
            title: expect.stringContaining('text-white'),
          }),
        }),
      }),
      undefined,
    )
  })
})
