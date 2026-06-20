import { useNavigate } from 'react-router-dom'
import { useAccount } from 'wagmi'
import { Skeleton } from '../components/ui/Skeleton'
import { StatePanel } from '../components/ui/StatePanel'
import { RateBrowser } from '../features/rates/RateBrowser'
import { RefreshWarning } from '../features/rates/RefreshWarning'
import { useRates } from '../features/rates/useRates'
import { useWalletDialog } from '../features/wallet/WalletDialogContext'
import { useWatchlist } from '../features/watchlist/WatchlistContext'

export function WatchlistPage() {
  const account = useAccount()
  const navigate = useNavigate()
  const dialog = useWalletDialog()
  const watchlist = useWatchlist()
  const rates = useRates()

  if (!account.isConnected) {
    return (
      <>
        <h1 className="mb-8 text-4xl font-semibold">Watchlist</h1>
        <StatePanel
          actionLabel="Connect wallet"
          icon="◇"
          onAction={dialog.openConnect}
          secondaryActionLabel="Explore Markets"
          secondaryActionTo="/"
          title="Connect to use your watchlist"
        >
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
      {rates.isError && rates.data ? (
        <RefreshWarning>
          Rates may be stale. Your saved symbols are unchanged.
        </RefreshWarning>
      ) : null}
      <div className="mb-10">
        <p className="mb-3 text-label text-kii-400">Wallet scoped</p>
        <h1 className="text-4xl font-semibold text-white">Watchlist</h1>
        <p className="mt-3 text-sm text-muted">Saved locally for your connected wallet address.</p>
      </div>
      {watchlist.symbols.length === 0 ? (
        <StatePanel
          actionLabel="Add your first token"
          icon="★"
          onAction={() => navigate('/')}
          secondaryActionLabel="Explore Markets"
          secondaryActionTo="/"
          title="Your watchlist is empty"
        >
          Add tokens from the Market to see them here.
        </StatePanel>
      ) : (
        <RateBrowser
          isWatched={watchlist.isWatched}
          onToggle={watchlist.toggle}
          rates={rates.data}
          storageKey="watchlist:view"
          symbols={watchlist.symbols}
        />
      )}
    </>
  )
}
