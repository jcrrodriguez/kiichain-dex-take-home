import type { RatesResponse } from './types'
import { RateRow } from './RateRow'

interface RateListProps {
  rates: RatesResponse
  symbols?: string[]
  isWatched: (symbol: string) => boolean
  onToggle: (symbol: string) => void
}

export function RateList({ rates, symbols, isWatched, onToggle }: RateListProps) {
  const sortedSymbols = [...(symbols ?? Object.keys(rates))].sort((a, b) =>
    a.localeCompare(b),
  )

  return (
    <ul className="overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 shadow-panel">
      {sortedSymbols.map((symbol) => (
        <RateRow
          key={symbol}
          symbol={symbol}
          usdRate={rates[symbol]}
          watched={isWatched(symbol)}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}
