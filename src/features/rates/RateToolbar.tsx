import { motion, useReducedMotion } from 'framer-motion'
import { SNAP_SPRING } from '../../lib/motion'

export type RateView = 'list' | 'grid'

interface RateToolbarProps {
  filter: string
  onFilterChange: (value: string) => void
  view: RateView
  onViewChange: (view: RateView) => void
  showViewToggle?: boolean
}

const VIEW_OPTIONS: { value: RateView; label: string }[] = [
  { value: 'list', label: 'List' },
  { value: 'grid', label: 'Grid' },
]

export function RateToolbar({ filter, onFilterChange, view, onViewChange, showViewToggle = true }: RateToolbarProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <label className="block w-full sm:max-w-xs">
        <span className="sr-only">Filter tokens</span>
        <input
          className="w-full rounded-full border border-ink-700 bg-ink-950 px-4 py-2 font-mono text-sm text-white placeholder:text-muted focus:border-kii-400/60"
          onChange={(event) => onFilterChange(event.target.value)}
          placeholder="Filter tokens…"
          type="search"
          value={filter}
        />
      </label>
      {showViewToggle ? <ViewToggle onViewChange={onViewChange} view={view} /> : null}
    </div>
  )
}

export function ViewToggle({ view, onViewChange }: Pick<RateToolbarProps, 'view' | 'onViewChange'>) {
  const reduceMotion = useReducedMotion()

  return (
    <div aria-label="Rate view" className="inline-flex items-center gap-1 self-start rounded-full border border-ink-800 bg-ink-900 p-1" role="group">
      {VIEW_OPTIONS.map((option) => {
        const isActive = view === option.value
        return (
          <button
            key={option.value}
            aria-pressed={isActive}
            className="relative rounded-full px-3 py-1.5 text-sm font-medium"
            onClick={() => onViewChange(option.value)}
            type="button"
          >
            {isActive ? (
              <motion.span
                className="absolute inset-0 rounded-full bg-kii-400"
                layoutId="rate-view-pill"
                transition={reduceMotion ? { duration: 0 } : SNAP_SPRING}
              />
            ) : null}
            <span className={`relative z-10 transition-colors duration-150 ${isActive ? 'text-ink-950' : 'text-muted hover:text-white'}`}>
              {option.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
