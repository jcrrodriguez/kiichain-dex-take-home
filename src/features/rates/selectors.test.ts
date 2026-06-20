import { describe, expect, it } from 'vitest'
import { normalizeSymbol, selectRateSymbols } from './selectors'

describe('normalizeSymbol', () => {
  it('normalizes route ids for rate lookup', () => {
    expect(normalizeSymbol(' btc ')).toBe('BTC')
  })
})

describe('selectRateSymbols', () => {
  const rates = { ETH: 1700, ADA: 0.16, BTC: 63000 }

  it('sorts the available rate symbols alphabetically', () => {
    expect(selectRateSymbols(rates)).toEqual(['ADA', 'BTC', 'ETH'])
  })

  it('filters a provided symbol pool case-insensitively', () => {
    expect(selectRateSymbols(rates, ['ETH', 'ADA'], '  et  ')).toEqual(['ETH'])
  })
})
