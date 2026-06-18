import { QueryClientProvider } from '@tanstack/react-query'
import type { PropsWithChildren } from 'react'
import { WagmiProvider } from 'wagmi'
import { ToastProvider } from '../components/ui/Toast'
import { WatchlistProvider } from '../features/watchlist/WatchlistProvider'
import { WalletDialogProvider } from '../features/wallet/WalletDialogProvider'
import { queryClient } from './queryClient'
import { wagmiConfig } from './wagmi'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <WalletDialogProvider>
            <WatchlistProvider>{children}</WatchlistProvider>
          </WalletDialogProvider>
        </ToastProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
