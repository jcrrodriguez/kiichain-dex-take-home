import { QueryClientProvider } from '@tanstack/react-query'
import type { PropsWithChildren } from 'react'
import { WagmiProvider } from 'wagmi'
import { AppToaster } from '../components/ui/Toast'
import { WatchlistProvider } from '../features/watchlist/WatchlistProvider'
import { WalletDialogProvider } from '../features/wallet/WalletDialogProvider'
import { queryClient } from './queryClient'
import { wagmiConfig } from './wagmi'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <WalletDialogProvider>
          <WatchlistProvider>{children}</WatchlistProvider>
        </WalletDialogProvider>
        <AppToaster />
      </QueryClientProvider>
    </WagmiProvider>
  )
}
