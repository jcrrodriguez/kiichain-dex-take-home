import { describe, expect, it } from 'vitest'
import { hasBackgroundError } from './queryState'

describe('hasBackgroundError', () => {
  it('marks a failed refresh stale only when previous data exists', () => {
    expect(hasBackgroundError(true, { BTC: 1 })).toBe(true)
    expect(hasBackgroundError(true, undefined)).toBe(false)
  })
})
