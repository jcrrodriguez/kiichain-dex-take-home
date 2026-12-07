import { useEffect } from 'react'
import { ProviderNotFoundError, useAccount, useConnect } from 'wagmi'
import { Button } from '../../components/ui/Button'
import { Dialog } from '../../components/ui/Dialog'
import { useWalletDialog } from './WalletDialogContext'

export function WalletDialog() {
  const dialog = useWalletDialog()
  const account = useAccount()
  const connection = useConnect()
  // Prefer MetaMask's EIP-6963 announcement: it works even when another wallet extension owns window.ethereum.
  const metaMask =
    connection.connectors.find((connector) => connector.id === 'io.metamask') ??
    connection.connectors.find((connector) => connector.id === 'metaMask')

  useEffect(() => {
    if (account.isConnected) dialog.setOpen(false)
  }, [account.isConnected, dialog])

  const connectMetaMask = () => {
    if (metaMask) connection.connect({ connector: metaMask })
  }

  return (
    <Dialog.Root open={dialog.open} onOpenChange={dialog.setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm data-[state=open]:animate-overlay-in data-[state=closed]:animate-overlay-out" />
        <Dialog.Content
          aria-describedby="connect-description"
          className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,28rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-ink-700 bg-ink-900 shadow-panel data-[state=open]:animate-dialog-in data-[state=closed]:animate-dialog-out"
        >
          <div className="flex items-start justify-between gap-4 border-b border-ink-800 px-6 py-5">
            <div>
              <Dialog.Title className="text-xl font-semibold text-white">Connect wallet</Dialog.Title>
              <Dialog.Description className="mt-1 text-xs text-muted" id="connect-description">
                Select a provider to use a watchlist scoped to your wallet address.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button aria-label="Close" className="grid size-9 shrink-0 place-items-center rounded-full bg-ink-800 text-muted hover:text-white" type="button">
                ✕
              </button>
            </Dialog.Close>
          </div>

          <div className="px-6 py-5">
            <button
              className="flex w-full items-center justify-between gap-4 rounded-xl border border-ink-700 bg-ink-850 p-4 text-left transition-colors hover:border-kii-400/50 hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!metaMask || connection.isPending}
              type="button"
              onClick={connectMetaMask}
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full border border-ink-700 bg-ink-950 font-mono text-sm font-bold text-kii-400"
                >
                  M
                </span>
                <span className="font-semibold text-white">MetaMask</span>
              </span>
              <span aria-hidden="true" className="text-muted">
                ›
              </span>
            </button>
            {!metaMask ? <p className="mt-3 text-xs text-warning">MetaMask was not detected in this browser.</p> : null}
            {connection.error ? (
              <p className="mt-3 rounded-xl border border-danger/30 bg-danger/10 p-3 text-sm text-danger" role="alert">
                {connection.error instanceof ProviderNotFoundError
                  ? 'MetaMask was not detected in this browser. Install or enable the extension and reload the page.'
                  : connection.error.message}
              </p>
            ) : null}
          </div>

          <div className="border-t border-ink-800 bg-ink-850/60 px-6 py-5">
            <Button className="w-full" disabled={!metaMask || connection.isPending} variant="primary" onClick={connectMetaMask}>
              {connection.isPending ? 'Connecting…' : 'Connect MetaMask'}
            </Button>
            <p className="mt-4 text-center text-[11px] leading-5 text-muted">
              By connecting, you agree to our{' '}
              <a className="text-kii-400 hover:underline" href="#">
                Terms of Service
              </a>{' '}
              and{' '}
              <a className="text-kii-400 hover:underline" href="#">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
