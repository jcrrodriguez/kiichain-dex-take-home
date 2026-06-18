import { Link, useParams } from 'react-router-dom'
import { RateRow } from '../features/rates/RateRow'
import { normalizeSymbol } from '../features/rates/selectors'
import { useRates } from '../features/rates/useRates'
import { useWatchlist } from '../features/watchlist/WatchlistContext'
import { formatUpdatedAt } from '../lib/formatters'

export function TokenDetailPage() {
  const { id } = useParams()
  const symbol = normalizeSymbol(id)
  const rates = useRates()
  const watchlist = useWatchlist()

  if (rates.isLoading) return <p className="font-mono text-sm text-muted">Loading token rate…</p>
  if (rates.isError || !rates.data) return <p className="text-danger">Unable to load this token.</p>

  const usdRate = rates.data[symbol]
  if (usdRate === undefined) {
    return (
      <>
        <h1 className="text-4xl font-semibold">{symbol || 'Unknown token'}</h1>
        <p className="mt-3 text-muted">This token is not available in the current rates feed.</p>
        <Link className="mt-6 inline-block text-kii-400" to="/">← Back to market</Link>
      </>
    )
  }

  return (
    <>
      <p className="font-mono text-xs uppercase tracking-wider text-muted">
        <Link className="text-kii-400" to="/">Market</Link> / Token
      </p>
      <h1 className="mt-5 text-5xl font-semibold tracking-tight">{symbol}</h1>
      <p aria-atomic="true" aria-live="polite" className="mb-8 mt-3 text-sm text-muted">
        Last updated <time dateTime={new Date(rates.dataUpdatedAt).toISOString()}>{formatUpdatedAt(rates.dataUpdatedAt)}</time>
      </p>
      <ul className="overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 shadow-panel">
        <RateRow symbol={symbol} usdRate={usdRate} watched={watchlist.isWatched(symbol)} onToggle={watchlist.toggle} />
      </ul>
    </>
  )
}
