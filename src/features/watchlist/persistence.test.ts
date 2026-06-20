import { afterEach, describe, expect, it, vi } from 'vitest'
import { getWatchlistKey, readWatchlist, writeWatchlist } from './persistence'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('watchlist persistence', () => {
  it('namespaces storage by normalized wallet address', () => {
    expect(getWatchlistKey('0xAbC')).toBe('watchlist:0xabc')
  })

  it('returns an empty list for corrupted storage', () => {
    localStorage.setItem('watchlist:0xabc', '{broken')
    expect(readWatchlist('watchlist:0xabc')).toEqual([])
  })

  it('does not throw when browser storage rejects a write', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage disabled')
    })

    expect(() => writeWatchlist('watchlist:0xabc', ['BTC'])).not.toThrow()
  })
})
