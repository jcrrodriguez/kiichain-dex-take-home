import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RateBrowser } from './RateBrowser'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  localStorage.clear()
})

function renderBrowser() {
  return render(
    <MemoryRouter>
      <RateBrowser
        isWatched={() => false}
        onToggle={() => undefined}
        rates={{ ETH: 1700, BTC: 63000 }}
        storageKey="market:view"
      />
    </MemoryRouter>,
  )
}

describe('RateBrowser view persistence', () => {
  function setMobile(matches: boolean) {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
  }

  it('restores a supported view and persists view changes', async () => {
    setMobile(false)
    localStorage.setItem('market:view', 'grid')
    const user = userEvent.setup()
    renderBrowser()

    expect(screen.getByRole('button', { name: 'Grid' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await user.click(screen.getByRole('button', { name: 'List' }))
    expect(localStorage.getItem('market:view')).toBe('list')
  })

  it('falls back safely when browser storage is unavailable', () => {
    setMobile(false)
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Storage disabled')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage disabled')
    })

    expect(() => renderBrowser()).not.toThrow()
    expect(screen.getByRole('button', { name: 'List' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('always renders the grid and hides view controls on mobile', () => {
    setMobile(true)
    localStorage.setItem('market:view', 'list')

    renderBrowser()

    expect(screen.queryByRole('group', { name: 'Rate view' })).not.toBeInTheDocument()
    expect(screen.getByRole('list').className).toContain('grid')
    expect(localStorage.getItem('market:view')).toBe('list')
  })
})
