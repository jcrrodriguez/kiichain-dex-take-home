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
        <Dialog.Overlay />
        <Dialog.Content aria-describedby="connect-description">
          <Dialog.Title>Connect wallet</Dialog.Title>
          <Dialog.Description id="connect-description">
            Connect MetaMask to keep a watchlist scoped to your wallet address.
          </Dialog.Description>
          {connection.error ? <p role="alert">{connection.error.message}</p> : null}
          <Button
            disabled={!metaMask || connection.isPending}
            onClick={() => metaMask && connection.connect({ connector: metaMask })}
          >
            {connection.isPending ? 'Connecting…' : 'Connect MetaMask'}
          </Button>
          {!metaMask ? <p>MetaMask was not detected.</p> : null}
          <Dialog.Close asChild>
            <Button>Cancel</Button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

