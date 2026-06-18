import { useEffect } from 'react'
import { useAccount, useConnect } from 'wagmi'
import { Button } from '../../components/ui/Button'
import { Dialog } from '../../components/ui/Dialog'
import { useWalletDialog } from './WalletDialogContext'

export function WalletDialog() {
  const dialog = useWalletDialog()
  const account = useAccount()
  const connection = useConnect()
  const metaMask = connection.connectors.find((connector) => connector.id === 'injected')

  useEffect(() => {
    if (account.isConnected) dialog.setOpen(false)
  }, [account.isConnected, dialog])

  return (
    <Dialog.Root open={dialog.open} onOpenChange={dialog.setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-ink-700 bg-ink-900 p-7 shadow-panel" aria-describedby="connect-description">
          <span className="mb-5 grid size-11 place-items-center rounded-xl bg-kii-400 font-mono font-black text-ink-950">K</span>
          <Dialog.Title className="text-2xl font-semibold text-white">Connect wallet</Dialog.Title>
          <Dialog.Description className="mt-3 text-sm leading-6 text-muted" id="connect-description">
            Connect MetaMask to keep a watchlist scoped to your wallet address.
          </Dialog.Description>
          {connection.error ? <p className="mt-4 rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger" role="alert">{connection.error.message}</p> : null}
          <div className="mt-7 grid gap-3">
            <Button
              variant="primary"
              disabled={!metaMask || connection.isPending}
              onClick={() => metaMask && connection.connect({ connector: metaMask })}
            >
              {connection.isPending ? 'Connecting…' : 'Connect MetaMask'}
            </Button>
            {!metaMask ? <p className="text-center text-xs text-warning">MetaMask was not detected.</p> : null}
            <Dialog.Close asChild>
              <Button variant="ghost">Cancel</Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
