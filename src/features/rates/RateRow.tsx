import { Link } from 'react-router-dom'
import { RateValue } from './RateValue'

interface RateRowProps {
  symbol: string
  usdRate?: number
  watched: boolean
  onToggle: (symbol: string) => void
}

export function RateRow({ symbol, usdRate, watched, onToggle }: RateRowProps) {
  return (
    <li className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-ink-800 px-4 py-5 last:border-b-0 hover:bg-ink-850 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-5 sm:px-6">
      <Link aria-label={`View ${symbol} details`} className="min-w-0" to={`/token/${symbol}`}>
        <span className="block font-mono text-sm font-bold tracking-[0.08em] text-white">
          {symbol}
        </span>
        <span className="mt-1 block text-xs text-muted">USD reference rate</span>
      </Link>
      <div className="text-right"><RateValue value={usdRate} /></div>
      <button
        aria-label={`${watched ? 'Remove' : 'Add'} ${symbol} ${watched ? 'from' : 'to'} watchlist`}
        className={`col-span-2 min-h-10 rounded-lg border px-4 text-sm font-semibold sm:col-span-1 ${watched ? 'border-kii-400/40 bg-kii-950 text-kii-300' : 'border-ink-700 text-muted hover:border-kii-400/50 hover:text-white'}`}
        type="button"
        onClick={() => onToggle(symbol)}
      >
        {watched ? 'Remove' : 'Add'}
      </button>
    </li>
  )
}
