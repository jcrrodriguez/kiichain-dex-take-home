import { useAccount } from 'wagmi'
import { Skeleton } from '../components/ui/Skeleton'
import { StatePanel } from '../components/ui/StatePanel'
import { RateList } from '../features/rates/RateList'
import { hasBackgroundError } from '../features/rates/queryState'
import { useRates } from '../features/rates/useRates'
import { useWalletDialog } from '../features/wallet/WalletDialogContext'
import { useWatchlist } from '../features/watchlist/WatchlistContext'

export function WatchlistPage() {
  const account = useAccount()
  const dialog = useWalletDialog()
  const watchlist = useWatchlist()
  const rates = useRates()

  if (!account.isConnected) {
    return (
      <>
        <h1 className="mb-8 text-4xl font-semibold tracking-tight">Watchlist</h1>
        <StatePanel title="Connect to use your watchlist" actionLabel="Connect wallet" onAction={dialog.openConnect}>
          Each wallet address has its own private browser watchlist.
        </StatePanel>
      </>
    )
  }

  if (rates.isLoading) return <Skeleton rows={3} />
  if (!rates.data)
    return (
      <StatePanel title="Watchlist rates unavailable" actionLabel="Try again" onAction={() => rates.refetch()}>
        Your saved tokens are safe, but their current rates could not be loaded.
      </StatePanel>
    )

  return (
    <>
      {hasBackgroundError(rates.isError, rates.data) ? (
        <div className="mb-6 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning" role="status">
          Rates may be stale. Your saved symbols are unchanged.
        </div>
      ) : null}
      <div className="mb-10">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-kii-400">Wallet scoped</p>
        <h1 className="text-4xl font-semibold tracking-tight text-white">Watchlist</h1>
        <p className="mt-3 text-sm text-muted">Saved locally for your connected wallet address.</p>
      </div>
      {watchlist.symbols.length === 0 ? (
        <StatePanel title="Your watchlist is empty">Add tokens from the Market to see them here.</StatePanel>
      ) : (
        <RateList rates={rates.data} symbols={watchlist.symbols} isWatched={watchlist.isWatched} onToggle={watchlist.toggle} />
      )}
    </>
  )
}
