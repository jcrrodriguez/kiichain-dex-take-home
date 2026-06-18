import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type PropsWithChildren,
} from 'react'
import { useAccount } from 'wagmi'
import { useToast } from '../../components/ui/Toast'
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
  const account = useAccount()
  const walletDialog = useWalletDialog()
  const toast = useToast()
  useEffect(() => {
    if (storageKey) writeWatchlist(storageKey, symbols)
  }, [storageKey, symbols])

  useEffect(() => {
    if (account.isConnected && walletDialog.pendingSymbol) {
      dispatch({ type: 'add', symbol: walletDialog.pendingSymbol })
      walletDialog.clearPending()
    }
  }, [account.isConnected, walletDialog])

  const isWatched = useCallback((symbol: string) => symbols.includes(symbol), [symbols])
  const requestAdd = useCallback(
    (symbol: string) => {
      if (!account.isConnected) {
        walletDialog.openForSymbol(symbol)
        return
      }
      dispatch({ type: 'add', symbol })
      toast.notify(`${symbol} added to watchlist`)
    },
    [account.isConnected, toast, walletDialog],
  )
  const remove = useCallback(
    (symbol: string) => {
      dispatch({ type: 'remove', symbol })
      toast.notify(`${symbol} removed from watchlist`)
    },
    [toast],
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
