import { act, renderHook, waitFor } from '@testing-library/react'
import type { PropsWithChildren } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { WatchlistProvider } from './WatchlistProvider'
import { useWatchlist } from './WatchlistContext'

const mocks = vi.hoisted(() => ({
  account: {
    address: '0xaaa' as `0x${string}` | undefined,
    isConnected: true,
  },
  dialog: {
    pendingSymbol: null as string | null,
    openForSymbol: vi.fn(),
    clearPending: vi.fn(),
  },
  success: vi.fn(),
}))

vi.mock('wagmi', () => ({
  useAccount: () => mocks.account,
}))

vi.mock('../wallet/WalletDialogContext', () => ({
  useWalletDialog: () => mocks.dialog,
}))

vi.mock('sileo', () => ({
  sileo: { success: mocks.success },
}))

describe('WatchlistProvider', () => {
  const wrapper = ({ children }: PropsWithChildren) => (
    <WatchlistProvider>{children}</WatchlistProvider>
  )

  beforeEach(() => {
    localStorage.clear()
    mocks.account.address = '0xaaa'
    mocks.account.isConnected = true
    mocks.dialog.pendingSymbol = null
    mocks.dialog.openForSymbol.mockReset()
    mocks.dialog.clearPending.mockReset()
    mocks.success.mockReset()
  })

  it('rehydrates a different watchlist when the wallet address changes', () => {
    localStorage.setItem('watchlist:0xaaa', JSON.stringify(['BTC']))
    localStorage.setItem('watchlist:0xbbb', JSON.stringify(['ETH']))
    const { result, rerender } = renderHook(() => useWatchlist(), { wrapper })

    expect(result.current.symbols).toEqual(['BTC'])

    mocks.account.address = '0xbbb'
    rerender()

    expect(result.current.symbols).toEqual(['ETH'])
  })

  it('completes a pending add after the wallet connects', async () => {
    mocks.account.address = undefined
    mocks.account.isConnected = false
    mocks.dialog.openForSymbol.mockImplementation((symbol: string) => {
      mocks.dialog.pendingSymbol = symbol
    })
    mocks.dialog.clearPending.mockImplementation(() => {
      mocks.dialog.pendingSymbol = null
    })
    const { result, rerender } = renderHook(() => useWatchlist(), { wrapper })

    act(() => result.current.toggle('BTC'))
    expect(mocks.dialog.openForSymbol).toHaveBeenCalledWith('BTC')

    mocks.account.address = '0xaaa'
    mocks.account.isConnected = true
    rerender()

    await waitFor(() => expect(result.current.symbols).toEqual(['BTC']))
    expect(mocks.dialog.clearPending).toHaveBeenCalled()
  })

  it('shows Kii feedback when a token is added', () => {
    const { result } = renderHook(() => useWatchlist(), { wrapper })

    act(() => result.current.requestAdd('BTC'))

    expect(mocks.success).toHaveBeenCalledWith({
      title: 'BTC added to watchlist',
    })
  })

  it('shows Kii feedback when a token is removed', () => {
    localStorage.setItem('watchlist:0xaaa', JSON.stringify(['BTC']))
    const { result } = renderHook(() => useWatchlist(), { wrapper })

    act(() => result.current.remove('BTC'))

    expect(mocks.success).toHaveBeenCalledWith({
      title: 'BTC removed from watchlist',
    })
  })
})
