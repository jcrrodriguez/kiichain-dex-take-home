import { describe, expect, it } from 'vitest'
import { parseRatesResponse, ratesQueryOptions } from './useRates'

describe('parseRatesResponse', () => {
  it('accepts a ticker-to-number map', () => {
    expect(parseRatesResponse({ BTC: 62365.47, USDT: 0.998 })).toEqual({
      BTC: 62365.47,
      USDT: 0.998,
    })
  })

  it.each([
    [['BTC']],
    [{ BTC: '62365.47' }],
    [{ BTC: Number.NaN }],
    [null],
  ])('rejects invalid API data %#', (value) => {
    expect(() => parseRatesResponse(value)).toThrow('Invalid rates response')
  })
})

describe('ratesQueryOptions', () => {
  it('polls every 30 seconds', () => {
    expect(ratesQueryOptions.refetchInterval).toBe(30_000)
  })
})
