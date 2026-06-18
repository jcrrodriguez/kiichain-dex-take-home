import { describe, expect, it } from 'vitest'
import { normalizeSymbol } from './selectors'

describe('normalizeSymbol', () => {
  it('normalizes route ids for rate lookup', () => {
    expect(normalizeSymbol(' btc ')).toBe('BTC')
  })
})
