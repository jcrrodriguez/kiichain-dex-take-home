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
      <Button className="font-mono" onClick={() => disconnect()}>
        {formatAddress(account.address)} · Disconnect
      </Button>
    )
  }

  return <Button variant="primary" onClick={dialog.openConnect}>Connect wallet</Button>
}
