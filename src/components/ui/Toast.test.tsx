import { act, renderHook, screen } from '@testing-library/react'
import type { PropsWithChildren } from 'react'
import { describe, expect, it } from 'vitest'
import { ToastProvider, useToast } from './Toast'

describe('ToastProvider', () => {
  it('announces watchlist feedback', () => {
    const wrapper = ({ children }: PropsWithChildren) => <ToastProvider>{children}</ToastProvider>
    const { result } = renderHook(() => useToast(), { wrapper })

    act(() => result.current.notify('BTC added to watchlist'))

    expect(screen.getByText('BTC added to watchlist')).toBeInTheDocument()
  })
})
