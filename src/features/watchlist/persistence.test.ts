import { describe, expect, it } from 'vitest'
import { getWatchlistKey, readWatchlist } from './persistence'

describe('watchlist persistence', () => {
  it('namespaces storage by normalized wallet address', () => {
    expect(getWatchlistKey('0xAbC')).toBe('watchlist:0xabc')
  })

  it('returns an empty list for corrupted storage', () => {
    localStorage.setItem('watchlist:0xabc', '{broken')
    expect(readWatchlist('watchlist:0xabc')).toEqual([])
  })
})
