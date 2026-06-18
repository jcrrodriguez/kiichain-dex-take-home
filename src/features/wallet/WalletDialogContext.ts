import { createContext, useContext } from 'react'

export interface WalletDialogValue {
  open: boolean
  pendingSymbol: string | null
  setOpen: (open: boolean) => void
  openConnect: () => void
  openForSymbol: (symbol: string) => void
  clearPending: () => void
}

export const WalletDialogContext = createContext<WalletDialogValue | null>(null)

export function useWalletDialog() {
  const value = useContext(WalletDialogContext)
  if (!value) throw new Error('useWalletDialog must be used inside WalletDialogProvider')
  return value
}

