import { motion, useReducedMotion } from 'framer-motion'
import { formatUsd } from '../../lib/formatters'
import { useSessionHistory } from './sessionHistoryStore'

interface TokenSparklineProps {
  symbol: string
}

const WIDTH = 480
const HEIGHT = 96

export function TokenSparkline({ symbol }: TokenSparklineProps) {
  const reduceMotion = useReducedMotion()
  const history = useSessionHistory(symbol)

  if (history.length < 2) {
    return (
      <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-ink-700 text-center text-xs text-muted">
        Building session chart from live polling…
      </div>
    )
  }

  const prices = history.map((point) => point.price)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const range = max - min || 1
  const trendUp = prices[prices.length - 1] >= prices[0]

  const points = history
    .map((point, index) => {
      const x = (index / (history.length - 1)) * WIDTH
      const y = HEIGHT - ((point.price - min) / range) * HEIGHT
      return `${x.toFixed(2)},${y.toFixed(2)}`
    })
    .join(' ')

  return (
    <div className="w-full">
      <p className="sr-only">
        Session price trend for {symbol} is {trendUp ? 'up' : 'down'}, currently {formatUsd(prices[prices.length - 1])}.
      </p>
      <svg aria-hidden="true" className="h-24 w-full sm:h-52" preserveAspectRatio="none" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <motion.polyline
          animate={{ opacity: 1 }}
          fill="none"
          initial={reduceMotion ? false : { opacity: 0 }}
          points={points}
          stroke={trendUp ? '#75e6a4' : '#ff8b8b'}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          transition={{ duration: 0.3 }}
        />
      </svg>
      <p aria-hidden="true" className="text-label mt-6 text-muted">
        Session chart · {history.length} {history.length === 1 ? 'point' : 'points'} · refreshes every 30s
      </p>
    </div>
  )
}
