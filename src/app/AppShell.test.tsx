import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppShell } from './AppShell'

const mocks = vi.hoisted(() => ({
  isConnected: true,
}))

vi.mock('wagmi', () => ({
  useAccount: () => ({ isConnected: mocks.isConnected }),
}))

vi.mock('../features/wallet/ConnectButton', () => ({
  ConnectButton: () => <button type="button">Wallet</button>,
}))

describe('AppShell mobile navigation', () => {
  afterEach(cleanup)

  beforeEach(() => {
    mocks.isConnected = true
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
  })

  function renderShell() {
    const router = createMemoryRouter([
      {
        element: <AppShell />,
        children: [{ index: true, element: <div>Market content</div> }],
      },
    ])
    render(<RouterProvider router={router} />)
  }

  it('hides when scrolling down and returns when scrolling up', () => {
    renderShell()

    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })
    expect(nav).toHaveAttribute('data-scroll-state', 'visible')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 120 })
    fireEvent.scroll(window)
    expect(nav.parentElement).toHaveClass('top-[4.5rem]', 'translate-y-4')
    expect(nav).toHaveAttribute('data-scroll-state', 'hidden')
    expect(nav).toHaveClass('-translate-y-[calc(100%+2rem)]')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 60 })
    fireEvent.scroll(window)
    expect(nav).toHaveAttribute('data-scroll-state', 'visible')
  })

  it('fixes the wallet header while keeping the disconnected nav separate', () => {
    mocks.isConnected = false
    renderShell()

    const header = screen.getByRole('banner')
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })
    const main = screen.getByRole('main')

    expect(header).toHaveClass('fixed', 'inset-x-0', 'top-0')
    expect(nav.parentElement).toHaveClass('top-[5.5rem]')
    expect(main).toHaveClass('pt-[10.5rem]')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 120 })
    fireEvent.scroll(window)
    expect(nav).toHaveAttribute('data-scroll-state', 'hidden')
    expect(nav.parentElement).toHaveClass('top-[5.5rem]')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 60 })
    fireEvent.scroll(window)
    expect(nav).toHaveAttribute('data-scroll-state', 'visible')
  })
})
