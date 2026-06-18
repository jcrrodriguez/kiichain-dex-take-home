import { useCallback, useMemo, useReducer, type PropsWithChildren } from 'react'
import { WatchlistContext } from './WatchlistContext'
import { watchlistReducer } from './watchlistReducer'

export function WatchlistProvider({ children }: PropsWithChildren) {
  const [symbols, dispatch] = useReducer(watchlistReducer, [])
  const isWatched = useCallback((symbol: string) => symbols.includes(symbol), [symbols])
  const requestAdd = useCallback((symbol: string) => dispatch({ type: 'add', symbol }), [])
  const remove = useCallback((symbol: string) => dispatch({ type: 'remove', symbol }), [])
  const toggle = useCallback(
    (symbol: string) =>
      dispatch({ type: symbols.includes(symbol) ? 'remove' : 'add', symbol }),
    [symbols],
  )
  const value = useMemo(
    () => ({ symbols, isWatched, requestAdd, remove, toggle }),
    [isWatched, remove, requestAdd, symbols, toggle],
  )

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>
}

