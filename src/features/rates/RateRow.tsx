import { Link } from 'react-router-dom'
import { formatUsd } from '../../lib/formatters'

interface RateRowProps {
  symbol: string
  usdRate?: number
  watched: boolean
  onToggle: (symbol: string) => void
}

export function RateRow({ symbol, usdRate, watched, onToggle }: RateRowProps) {
  return (
    <li className="group grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-5 border-b border-ink-800 px-6 py-5 last:border-b-0 hover:bg-ink-850">
      <Link aria-label={`View ${symbol} details`} className="min-w-0" to={`/token/${symbol}`}>
        <span className="block font-mono text-sm font-bold tracking-[0.08em] text-white">
          {symbol}
        </span>
        <span className="mt-1 block text-xs text-muted">USD reference rate</span>
      </Link>
      <strong className="font-mono text-xl font-medium tabular-nums text-white">
        {usdRate === undefined ? 'Unavailable' : formatUsd(usdRate)}
      </strong>
      <button
        className={`min-h-10 rounded-lg border px-4 text-sm font-semibold ${watched ? 'border-kii-400/40 bg-kii-950 text-kii-300' : 'border-ink-700 text-muted hover:border-kii-400/50 hover:text-white'}`}
        type="button"
        onClick={() => onToggle(symbol)}
      >
        {watched ? 'Remove' : 'Add'}
      </button>
    </li>
  )
}
