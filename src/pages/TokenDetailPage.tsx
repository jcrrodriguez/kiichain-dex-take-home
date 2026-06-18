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

  if (rates.isLoading) return <p>Loading token rate…</p>
  if (rates.isError || !rates.data) return <p>Unable to load this token.</p>

  const usdRate = rates.data[symbol]
  if (usdRate === undefined) {
    return (
      <>
        <h1>{symbol || 'Unknown token'}</h1>
        <p>This token is not available in the current rates feed.</p>
        <Link to="/">Back to market</Link>
      </>
    )
  }

  return (
    <>
      <p>
        <Link to="/">Market</Link> / Token
      </p>
      <h1>{symbol}</h1>
      <p>
        Last updated <time>{formatUpdatedAt(rates.dataUpdatedAt)}</time>
      </p>
      <ul>
        <RateRow
          symbol={symbol}
          usdRate={usdRate}
          watched={watchlist.isWatched(symbol)}
          onToggle={watchlist.toggle}
        />
      </ul>
    </>
  )
}
