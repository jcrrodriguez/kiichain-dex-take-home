import { SlotText } from 'slot-text/react'
import { Skeleton } from '../components/ui/Skeleton'
import { StatePanel } from '../components/ui/StatePanel'
import { RateBrowser } from '../features/rates/RateBrowser'
import { RefreshWarning } from '../features/rates/RefreshWarning'
import { useRates } from '../features/rates/useRates'
import { useWatchlist } from '../features/watchlist/WatchlistContext'
import { formatUpdatedAt } from '../lib/formatters'

export function MarketPage() {
  const rates = useRates()
  const watchlist = useWatchlist()

  if (rates.isLoading)
    return (
      <>
        <div className="mb-10">
          <div className="mb-4 h-3 w-28 animate-pulse rounded bg-kii-950" />
          <div className="h-10 w-72 animate-pulse rounded bg-ink-800" />
        </div>
        <Skeleton />
      </>
    )
  if (!rates.data)
    return (
      <StatePanel title="Rates unavailable" actionLabel="Try again" onAction={() => rates.refetch()}>
        We could not reach the live rates feed.
      </StatePanel>
    )
  if (Object.keys(rates.data).length === 0)
    return <StatePanel title="No rates found">The rates feed returned no tokens.</StatePanel>

  return (
    <>
      {rates.isError && rates.data ? (
        <RefreshWarning actionLabel="Retry" onAction={() => rates.refetch()}>
          Live refresh failed. Showing the last successful rates.
        </RefreshWarning>
      ) : null}
      <section className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end sm:gap-8">
        <div>
          <p className="mb-3 text-label text-kii-400">Live market</p>
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">USD reference rates</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
            A focused view of current token prices, refreshed automatically every 30 seconds.
          </p>
        </div>
        <p aria-atomic="true" aria-live="polite" className="shrink-0 text-left font-mono text-xs text-muted sm:text-right">
          <span className="block text-label">Last updated</span>
          <time className="mt-1 block text-sm text-white" dateTime={new Date(rates.dataUpdatedAt).toISOString()}>
            {formatUpdatedAt(rates.dataUpdatedAt)}
          </time>
          <SlotText
            className="mt-1 block text-kii-400"
            options={{ direction: rates.isFetching ? 'up' : 'down' }}
            text={rates.isFetching ? 'Refreshing…' : 'Live'}
          />
        </p>
      </section>
      <RateBrowser
        isWatched={watchlist.isWatched}
        onToggle={watchlist.toggle}
        rates={rates.data}
        staggerRows
        storageKey="market:view"
      />
    </>
  )
}
