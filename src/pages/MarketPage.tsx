import { Skeleton } from '../components/ui/Skeleton'
import { StatePanel } from '../components/ui/StatePanel'
import { RateList } from '../features/rates/RateList'
import { hasBackgroundError } from '../features/rates/queryState'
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
      {hasBackgroundError(rates.isError, rates.data) ? (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning" role="status">
          <span>Live refresh failed. Showing the last successful rates.</span>
          <button className="font-semibold underline underline-offset-4" onClick={() => rates.refetch()} type="button">Retry</button>
        </div>
      ) : null}
      <section className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end sm:gap-8">
        <div>
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-kii-400">Live market</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">USD reference rates</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
            A focused view of current token prices, refreshed automatically every 30 seconds.
          </p>
        </div>
        <p aria-atomic="true" aria-live="polite" className="shrink-0 text-left font-mono text-xs text-muted sm:text-right">
          <span className="block uppercase tracking-wider">Last updated</span>
          <time className="mt-1 block text-sm text-white" dateTime={new Date(rates.dataUpdatedAt).toISOString()}>
            {formatUpdatedAt(rates.dataUpdatedAt)}
          </time>
          {rates.isFetching ? <span className="text-kii-400">Refreshing…</span> : null}
        </p>
      </section>
      <RateList rates={rates.data} isWatched={watchlist.isWatched} onToggle={watchlist.toggle} />
    </>
  )
}
