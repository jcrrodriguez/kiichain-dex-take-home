import { useAccount, useDisconnect } from 'wagmi'
import { Button } from '../../components/ui/Button'
import { formatAddress } from '../../lib/formatters'
import { useWalletDialog } from './WalletDialogContext'

export function ConnectButton() {
  const account = useAccount()
  const { disconnect } = useDisconnect()
  const dialog = useWalletDialog()

  if (account.isConnected && account.address) {
    return (
      <Button
        aria-label="Disconnect wallet"
        className="gap-2 px-3 font-mono sm:px-4"
        onClick={() => disconnect()}
      >
        <span>{formatAddress(account.address)}</span>
        <span className="hidden sm:inline">· Disconnect</span>
        <svg aria-hidden="true" className="size-4 sm:hidden" fill="none" viewBox="0 0 24 24">
          <path d="M9 5H5v14h4M14 8l4 4-4 4m4-4H9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
        </svg>
      </Button>
    )
  }

  return <Button variant="primary" onClick={dialog.openConnect}>Connect wallet</Button>
}
