import { motion, useReducedMotion } from 'framer-motion'
import { SNAP_SPRING } from '../../lib/motion'

interface WatchToggleButtonProps {
  symbol: string
  watched: boolean
  onToggle: (symbol: string) => void
  size?: 'sm' | 'lg'
  label?: string
  className?: string
}

const SIZES = {
  sm: { button: 'min-h-10 min-w-10', glyph: 'size-3.5', vertical: 'h-3.5 w-[2px]', horizontal: 'h-[2px] w-3.5' },
  lg: { button: 'min-h-12 min-w-12', glyph: 'size-4', vertical: 'h-4 w-[2.5px]', horizontal: 'h-[2.5px] w-4' },
}


export function WatchToggleButton({ symbol, watched, onToggle, size = 'sm', label, className = '' }: WatchToggleButtonProps) {
  const reduceMotion = useReducedMotion()
  const dims = SIZES[size]

  return (
    <button
      aria-label={`${watched ? 'Remove' : 'Add'} ${symbol} ${watched ? 'from' : 'to'} watchlist`}
      aria-pressed={watched}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border transition-[color,background-color,border-color,transform] duration-150 ease-out-strong active:scale-[0.97] ${dims.button} ${watched ? 'border-kii-400/40 bg-kii-950 text-kii-300' : 'border-ink-700 text-muted hover:border-kii-400/50 hover:text-white'} ${className}`}
      type="button"
      onClick={() => onToggle(symbol)}
    >
      {label ? <span className="text-sm font-semibold">{label}</span> : null}
      <motion.span
        animate={{ rotate: watched ? 180 : 0 }}
        className={`relative ${dims.glyph}`}
        transition={reduceMotion ? { duration: 0 } : SNAP_SPRING}
      >
        <span aria-hidden="true" className={`absolute inset-0 m-auto rounded-full bg-current ${dims.horizontal}`} />
        <motion.span
          animate={{ scaleY: watched ? 0 : 1 }}
          aria-hidden="true"
          className={`absolute inset-0 m-auto rounded-full bg-current ${dims.vertical}`}
          transition={reduceMotion ? { duration: 0 } : SNAP_SPRING}
        />
      </motion.span>
    </button>
  )
}
