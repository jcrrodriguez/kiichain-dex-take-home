import { useAccount } from 'wagmi'
import { Button } from '../components/ui/Button'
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
        <p>Connect a wallet to view its saved tokens.</p>
        <Button onClick={dialog.openConnect}>Connect wallet</Button>
      </>
    )
  }

  if (rates.isLoading) return <p>Loading watchlist rates…</p>
  if (rates.isError || !rates.data) return <p>Unable to load watchlist rates.</p>

  return (
    <>
      <h1>Watchlist</h1>
      {watchlist.symbols.length === 0 ? (
        <p>Your watchlist is empty.</p>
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
