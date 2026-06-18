import { renderHook, act } from '@testing-library/react'
import type { PropsWithChildren } from 'react'
import { describe, expect, it, vi } from 'vitest'
vi.mock('./WalletDialog', () => ({ WalletDialog: () => null }))
import { WalletDialogProvider } from './WalletDialogProvider'
import { useWalletDialog } from './WalletDialogContext'

describe('WalletDialogProvider', () => {
  it('queues a symbol when opening for a watchlist action', () => {
    const wrapper = ({ children }: PropsWithChildren) => (
      <WalletDialogProvider>{children}</WalletDialogProvider>
    )
    const { result } = renderHook(() => useWalletDialog(), { wrapper })

    act(() => result.current.openForSymbol('BTC'))

    expect(result.current.open).toBe(true)
    expect(result.current.pendingSymbol).toBe('BTC')
  })
})
