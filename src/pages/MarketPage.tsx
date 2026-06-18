import { RateList } from '../features/rates/RateList'
import { useRates } from '../features/rates/useRates'
import { useWatchlist } from '../features/watchlist/WatchlistContext'
import { formatUpdatedAt } from '../lib/formatters'

export function MarketPage() {
  const rates = useRates()
  const watchlist = useWatchlist()

  if (rates.isLoading) return <p>Loading rates…</p>
  if (rates.isError || !rates.data)
    return (
      <StatePanel title="Rates unavailable" actionLabel="Try again" onAction={() => rates.refetch()}>
        We could not reach the live rates feed.
      </StatePanel>
    )
  if (Object.keys(rates.data).length === 0)
    return <StatePanel title="No rates found">The rates feed returned no tokens.</StatePanel>

  return (
    <>
      <h1>Market</h1>
      <p>
        Last updated:{' '}
        <time dateTime={new Date(rates.dataUpdatedAt).toISOString()}>
          {formatUpdatedAt(rates.dataUpdatedAt)}
        </time>
        {rates.isFetching ? ' · Refreshing…' : null}
      </p>
      <RateList
        rates={rates.data}
        isWatched={watchlist.isWatched}
        onToggle={watchlist.toggle}
      />
    </>
  )
}
import { StatePanel } from '../components/ui/StatePanel'
