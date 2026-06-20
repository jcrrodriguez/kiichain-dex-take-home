import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { NATIVE_SYMBOL } from '../../lib/constants'
import { RateValue } from './RateValue'
import { TokenIcon } from './TokenIcon'
import type { RatesResponse } from './types'

interface PriceTickerProps {
  rates: RatesResponse
  excludeSymbol: string
  limit?: number
}

export function PriceTicker({ rates, excludeSymbol, limit = 6 }: PriceTickerProps) {
  const reduceMotion = useReducedMotion()
  const symbols = Object.keys(rates)
    .filter((symbol) => symbol !== excludeSymbol)
    .sort((a, b) => (a === NATIVE_SYMBOL ? -1 : b === NATIVE_SYMBOL ? 1 : a.localeCompare(b)))
    .slice(0, limit)

  if (symbols.length === 0) return null

  return (
    <div className="rounded-3xl border border-ink-800 bg-ink-900 p-5 shadow-panel">
      <h2 className="text-label text-muted">Live ticker</h2>
      <ul className="mt-4 space-y-1">
        {symbols.map((symbol, index) => (
          <motion.li
            key={symbol}
            animate={{ opacity: 1, y: 0 }}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            transition={{ delay: reduceMotion ? 0 : index * 0.05, duration: 0.22 }}
          >
            <Link
              aria-label={`View ${symbol} details`}
              className="-mx-2 flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 hover:bg-ink-850"
              to={`/token/${symbol}`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <TokenIcon symbol={symbol} />
                <span className="truncate font-mono text-sm font-semibold text-white">{symbol}</span>
              </span>
              <RateValue className="text-sm text-muted" value={rates[symbol]} />
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
