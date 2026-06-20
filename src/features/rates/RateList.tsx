import type { RatesResponse } from './types'
import { RateRow } from './RateRow'
import { motion, useReducedMotion } from 'framer-motion'

interface RateListProps {
  rates: RatesResponse
  symbols: string[]
  isWatched: (symbol: string) => boolean
  onToggle: (symbol: string) => void
  staggerRows?: boolean
}

export function RateList({ rates, symbols, isWatched, onToggle, staggerRows = false }: RateListProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="overflow-hidden rounded-3xl border border-ink-800 bg-ink-900 shadow-panel"
      initial={staggerRows || reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div
        aria-hidden="true"
        className="text-label hidden grid-cols-[minmax(0,1fr)_auto_auto] gap-5 border-b border-ink-800 px-6 py-3 text-muted sm:grid"
      >
        <span>Asset</span>
        <span className="text-right">Price (USD)</span>
        <span className="text-right">Watch</span>
      </div>
      <ul>
        {symbols.map((symbol, index) => (
          <RateRow
            key={symbol}
            index={index}
            stagger={staggerRows}
            symbol={symbol}
            usdRate={rates[symbol]}
            watched={isWatched(symbol)}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </motion.div>
  )
}
