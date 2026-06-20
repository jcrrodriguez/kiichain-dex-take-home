import { useEffect, useMemo, useState } from 'react'
import { StatePanel } from '../../components/ui/StatePanel'
import { readStorageItem, writeStorageItem } from '../../lib/storage'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { RateGrid } from './RateGrid'
import { RateList } from './RateList'
import { RateToolbar, type RateView } from './RateToolbar'
import { selectRateSymbols } from './selectors'
import type { RatesResponse } from './types'

interface RateBrowserProps {
  rates: RatesResponse
  symbols?: string[]
  isWatched: (symbol: string) => boolean
  onToggle: (symbol: string) => void
  storageKey: string
  staggerRows?: boolean
}

export function RateBrowser({
  rates,
  symbols,
  isWatched,
  onToggle,
  storageKey,
  staggerRows = false,
}: RateBrowserProps) {
  const [view, setView] = useState<RateView>(() =>
    readStorageItem(storageKey) === 'grid' ? 'grid' : 'list',
  )
  const [filter, setFilter] = useState('')
  const isMobile = useMediaQuery('(max-width: 639px)')
  const renderedView: RateView = isMobile ? 'grid' : view
  const filteredSymbols = useMemo(
    () => selectRateSymbols(rates, symbols, filter),
    [filter, rates, symbols],
  )

  useEffect(() => {
    writeStorageItem(storageKey, view)
  }, [storageKey, view])

  return (
    <>
      <RateToolbar
        filter={filter}
        onFilterChange={setFilter}
        onViewChange={setView}
        showViewToggle={!isMobile}
        view={view}
      />
      {filteredSymbols.length === 0 ? (
        <StatePanel title="No matching tokens">Try a different symbol.</StatePanel>
      ) : renderedView === 'grid' ? (
        <RateGrid
          isWatched={isWatched}
          onToggle={onToggle}
          rates={rates}
          staggerRows={staggerRows}
          symbols={filteredSymbols}
        />
      ) : (
        <RateList
          isWatched={isWatched}
          onToggle={onToggle}
          rates={rates}
          staggerRows={staggerRows}
          symbols={filteredSymbols}
        />
      )}
    </>
  )
}
