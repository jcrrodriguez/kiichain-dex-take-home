import { useAccount } from 'wagmi'
import { StatePanel } from '../components/ui/StatePanel'
import { RateList } from '../features/rates/RateList'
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
        <h1>Watchlist</h1>
        <StatePanel
          title="Connect to use your watchlist"
          actionLabel="Connect wallet"
          onAction={dialog.openConnect}
        >
          Each wallet address has its own private browser watchlist.
        </StatePanel>
      </>
    )
  }

  if (rates.isLoading) return <p>Loading watchlist rates…</p>
  if (rates.isError || !rates.data)
    return (
      <StatePanel title="Watchlist rates unavailable" actionLabel="Try again" onAction={() => rates.refetch()}>
        Your saved tokens are safe, but their current rates could not be loaded.
      </StatePanel>
    )

  return (
    <>
      <h1>Watchlist</h1>
      {watchlist.symbols.length === 0 ? (
        <StatePanel title="Your watchlist is empty">
          Add tokens from the Market to see them here.
        </StatePanel>
      ) : (
        <RateList
          rates={rates.data}
          symbols={watchlist.symbols}
          isWatched={watchlist.isWatched}
          onToggle={watchlist.toggle}
        />
      )}
    </>
  )
}
