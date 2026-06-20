import { motion, useReducedMotion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { PriceTicker } from '../features/rates/PriceTicker'
import { RateValue } from '../features/rates/RateValue'
import { normalizeSymbol } from '../features/rates/selectors'
import { TokenIcon } from '../features/rates/TokenIcon'
import { TokenSparkline } from '../features/rates/TokenSparkline'
import { useRates } from '../features/rates/useRates'
import { useWatchlist } from '../features/watchlist/WatchlistContext'
import { WatchToggleButton } from '../features/watchlist/WatchToggleButton'
import { formatUpdatedAt } from '../lib/formatters'

export function TokenDetailPage() {
  const { id } = useParams()
  const symbol = normalizeSymbol(id)
  const rates = useRates()
  const watchlist = useWatchlist()
  const reduceMotion = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: reduceMotion ? 0 : delay, duration: 0.32 },
  })

  if (rates.isLoading) return <p className="font-mono text-sm text-muted">Loading token rate…</p>
  if (!rates.data) return <p className="text-danger">Unable to load this token.</p>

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

  const watched = watchlist.isWatched(symbol)

  return (
    <>
      <motion.p className="text-label text-muted" {...fadeUp(0)}>
        <Link className="text-kii-400" to="/">Market</Link> / Token
      </motion.p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <motion.section className="flex flex-col rounded-3xl border border-ink-800 bg-ink-900 p-6 shadow-panel sm:p-8" {...fadeUp(0.05)}>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <TokenIcon size="lg" symbol={symbol} />
              <div>
                <h1 className="text-symbol text-3xl text-white sm:text-4xl">{symbol}</h1>
                <p aria-atomic="true" aria-live="polite" className="mt-1 text-xs text-muted">
                  Last updated{' '}
                  <time dateTime={new Date(rates.dataUpdatedAt).toISOString()}>
                    {formatUpdatedAt(rates.dataUpdatedAt)}
                  </time>
                </p>
              </div>
            </div>
            <WatchToggleButton
              className="w-fit gap-4 p-4"
              label="Watchlist"
              onToggle={watchlist.toggle}
              size="lg"
              symbol={symbol}
              watched={watched}
            />
          </div>

          <RateValue className="mt-8 text-5xl font-semibold text-white sm:text-6xl" value={usdRate} />

          <motion.div className="mt-8 flex flex-1 items-end" {...fadeUp(0.16)}>
            <TokenSparkline symbol={symbol} />
          </motion.div>
        </motion.section>

        <aside className="flex flex-col gap-4">
          <motion.div className="rounded-3xl border border-ink-800 bg-ink-900 p-5 shadow-panel" {...fadeUp(0.1)}>
            <h2 className="text-label text-muted">Details</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Symbol</dt>
                <dd className="font-mono font-semibold text-white">{symbol}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Watchlist</dt>
                <dd className={`font-semibold ${watched ? 'text-kii-300' : 'text-muted'}`}>
                  {watched ? 'Added' : 'Not added'}
                </dd>
              </div>
            </dl>
          </motion.div>
          <motion.div {...fadeUp(0.2)}>
            <PriceTicker excludeSymbol={symbol} rates={rates.data} />
          </motion.div>
        </aside>
      </div>
    </>
  )
}
