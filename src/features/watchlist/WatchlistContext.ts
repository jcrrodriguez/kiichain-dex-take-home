import { createContext, useContext } from 'react'

export interface WatchlistValue {
  symbols: string[]
  isWatched: (symbol: string) => boolean
  requestAdd: (symbol: string) => void
  remove: (symbol: string) => void
  toggle: (symbol: string) => void
}

export const WatchlistContext = createContext<WatchlistValue | null>(null)

export function useWatchlist(): WatchlistValue {
  const value = useContext(WatchlistContext)
  if (!value) throw new Error('useWatchlist must be used inside WatchlistProvider')
  return value
}

