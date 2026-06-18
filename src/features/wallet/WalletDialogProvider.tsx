import { useMemo, useState, type PropsWithChildren } from 'react'
import { WalletDialog } from './WalletDialog'
import { WalletDialogContext } from './WalletDialogContext'

export function WalletDialogProvider({ children }: PropsWithChildren) {
  const [open, setOpen] = useState(false)
  const [pendingSymbol, setPendingSymbol] = useState<string | null>(null)
  const value = useMemo(
    () => ({
      open,
      pendingSymbol,
      setOpen,
      openConnect: () => {
        setPendingSymbol(null)
        setOpen(true)
      },
      openForSymbol: (symbol: string) => {
        setPendingSymbol(symbol)
        setOpen(true)
      },
      clearPending: () => setPendingSymbol(null),
    }),
    [open, pendingSymbol],
  )

  return (
    <WalletDialogContext.Provider value={value}>
      {children}
      <WalletDialog />
    </WalletDialogContext.Provider>
  )
}

