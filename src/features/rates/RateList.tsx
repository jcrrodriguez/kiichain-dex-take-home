import type { RatesResponse } from './types'
import { RateRow } from './RateRow'
import { motion, useReducedMotion } from 'framer-motion'

interface RateListProps {
  rates: RatesResponse
  symbols?: string[]
  isWatched: (symbol: string) => boolean
  onToggle: (symbol: string) => void
}

export function RateList({ rates, symbols, isWatched, onToggle }: RateListProps) {
  const reduceMotion = useReducedMotion()
  const sortedSymbols = [...(symbols ?? Object.keys(rates))].sort((a, b) =>
    a.localeCompare(b),
  )

  return (
    <motion.ul
      className="overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 shadow-panel"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      {sortedSymbols.map((symbol) => (
        <RateRow
          key={symbol}
          symbol={symbol}
          usdRate={rates[symbol]}
          watched={isWatched(symbol)}
          onToggle={onToggle}
        />
      ))}
    </motion.ul>
  )
}
