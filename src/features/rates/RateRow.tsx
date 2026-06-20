import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { NATIVE_SYMBOL } from '../../lib/constants'
import { WatchToggleButton } from '../watchlist/WatchToggleButton'
import { RateValue } from './RateValue'
import { TokenIcon } from './TokenIcon'

interface RateRowProps {
  symbol: string
  usdRate?: number
  watched: boolean
  onToggle: (symbol: string) => void
  index?: number
  stagger?: boolean
}

export function RateRow({ symbol, usdRate, watched, onToggle, index = 0, stagger = false }: RateRowProps) {
  const reduceMotion = useReducedMotion()
  const isNative = symbol === NATIVE_SYMBOL
  const animateIn = stagger && !reduceMotion

  return (
    <motion.li
      animate={stagger ? { opacity: 1, y: 0 } : false}
      className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-l-2 border-ink-800 px-4 py-3.5 last:border-b-0 hover:bg-ink-850 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-5 sm:px-6 ${isNative ? 'border-l-kii-400 bg-kii-950/40' : 'border-l-transparent'}`}
      initial={stagger ? (animateIn ? { opacity: 0, y: 6 } : false) : false}
      transition={{ delay: animateIn ? index * 0.05 : 0, duration: 0.22 }}
    >
      <Link aria-label={`View ${symbol} details`} className="flex min-w-0 items-center gap-3" to={`/token/${symbol}`}>
        <TokenIcon symbol={symbol} />
        <span className="text-symbol truncate text-sm text-white">{symbol}</span>
      </Link>
      <div className="text-right"><RateValue value={usdRate} /></div>
      <div className="col-span-2 flex justify-end sm:col-span-1">
        <WatchToggleButton symbol={symbol} watched={watched} onToggle={onToggle} />
      </div>
    </motion.li>
  )
}
