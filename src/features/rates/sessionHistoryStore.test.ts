import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

describe('session history store', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('records snapshots and notifies hook consumers', async () => {
    const { recordRatesSnapshot, useSessionHistory } = await import(
      './sessionHistoryStore'
    )
    const { result } = renderHook(() => useSessionHistory('BTC'))

    act(() => recordRatesSnapshot({ BTC: 10 }, 1))
    act(() => recordRatesSnapshot({ BTC: 11 }, 2))

    expect(result.current).toEqual([
      { t: 1, price: 10 },
      { t: 2, price: 11 },
    ])
  })

  it('ignores duplicate timestamps and keeps the latest sixty points', async () => {
    const { recordRatesSnapshot, useSessionHistory } = await import(
      './sessionHistoryStore'
    )
    const { result } = renderHook(() => useSessionHistory('BTC'))

    for (let index = 0; index <= 60; index += 1) {
      act(() => recordRatesSnapshot({ BTC: index }, index))
    }
    act(() => recordRatesSnapshot({ BTC: 999 }, 60))

    expect(result.current).toHaveLength(60)
    expect(result.current[0]).toEqual({ t: 1, price: 1 })
    expect(result.current[59]).toEqual({ t: 60, price: 60 })
  })
})
