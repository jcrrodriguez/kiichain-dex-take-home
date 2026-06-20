import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type PropsWithChildren,
} from 'react'
import { sileo } from 'sileo'
import { useAccount } from 'wagmi'
import { useWalletDialog } from '../wallet/WalletDialogContext'
import { WatchlistContext } from './WatchlistContext'
import { getWatchlistKey, readWatchlist, writeWatchlist } from './persistence'
import { watchlistReducer } from './watchlistReducer'

export function WatchlistProvider({ children }: PropsWithChildren) {
  const account = useAccount()
  const storageKey = account.address ? getWatchlistKey(account.address) : null

  return (
    <AddressWatchlistProvider key={storageKey ?? 'disconnected'} storageKey={storageKey}>
      {children}
    </AddressWatchlistProvider>
  )
}

interface AddressWatchlistProviderProps extends PropsWithChildren {
  storageKey: string | null
}

function AddressWatchlistProvider({
  children,
  storageKey,
}: AddressWatchlistProviderProps) {
  const [symbols, dispatch] = useReducer(
    watchlistReducer,
    storageKey,
    (key) => (key ? readWatchlist(key) : []),
  )
  const { isConnected } = useAccount()
  const { pendingSymbol, clearPending, openForSymbol } = useWalletDialog()

  useEffect(() => {
    if (storageKey) writeWatchlist(storageKey, symbols)
  }, [storageKey, symbols])

  useEffect(() => {
    if (isConnected && pendingSymbol) {
      dispatch({ type: 'add', symbol: pendingSymbol })
      clearPending()
    }
  }, [clearPending, isConnected, pendingSymbol])

  const isWatched = useCallback((symbol: string) => symbols.includes(symbol), [symbols])
  const requestAdd = useCallback(
    (symbol: string) => {
      if (!isConnected) {
        openForSymbol(symbol)
        return
      }
      dispatch({ type: 'add', symbol })
      sileo.success({ title: `${symbol} added to watchlist` })
    },
    [isConnected, openForSymbol],
  )
  const remove = useCallback(
    (symbol: string) => {
      dispatch({ type: 'remove', symbol })
      sileo.success({ title: `${symbol} removed from watchlist` })
    },
    [],
  )
  const toggle = useCallback(
    (symbol: string) => {
      if (symbols.includes(symbol)) remove(symbol)
      else requestAdd(symbol)
    },
    [remove, requestAdd, symbols],
  )
  const value = useMemo(
    () => ({ symbols, isWatched, requestAdd, remove, toggle }),
    [isWatched, remove, requestAdd, symbols, toggle],
  )

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>
}
