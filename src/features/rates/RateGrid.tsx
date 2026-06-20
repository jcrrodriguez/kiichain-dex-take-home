import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { WatchToggleButton } from '../watchlist/WatchToggleButton'
import { RateValue } from './RateValue'
import { TokenIcon } from './TokenIcon'
import type { RatesResponse } from './types'

interface RateGridProps {
  rates: RatesResponse
  symbols: string[]
  isWatched: (symbol: string) => boolean
  onToggle: (symbol: string) => void
  staggerRows?: boolean
}

export function RateGrid({ rates, symbols, isWatched, onToggle, staggerRows = false }: RateGridProps) {
  const reduceMotion = useReducedMotion()

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {symbols.map((symbol, index) => {
        const animateIn = staggerRows && !reduceMotion
        return (
          <motion.li
            key={symbol}
            animate={staggerRows ? { opacity: 1, y: 0 } : false}
            className="relative rounded-3xl border border-ink-800 bg-ink-900 px-4 py-3 shadow-panel sm:p-5"
            initial={staggerRows ? (animateIn ? { opacity: 0, y: 6 } : false) : false}
            transition={{ delay: animateIn ? index * 0.05 : 0, duration: 0.22 }}
          >
            <div className="flex items-center justify-between gap-3">
              <Link aria-label={`View ${symbol} details`} className="flex min-w-0 items-center gap-3" to={`/token/${symbol}`}>
                <TokenIcon symbol={symbol} />
                <span className="text-symbol truncate text-sm text-white">{symbol}</span>
              </Link>
              <WatchToggleButton
                className="absolute right-4 top-1/2 -translate-y-1/2 sm:static sm:translate-y-0"
                symbol={symbol}
                watched={isWatched(symbol)}
                onToggle={onToggle}
              />
            </div>
            <div className="mt-2 pr-14 sm:mt-4 sm:pr-0">
              <RateValue value={rates[symbol]} />
            </div>
          </motion.li>
        )
      })}
    </ul>
  )
}
