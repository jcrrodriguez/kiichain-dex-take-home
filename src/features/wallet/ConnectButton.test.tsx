import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ConnectButton } from './ConnectButton'

const mocks = vi.hoisted(() => ({
  account: {
    address: '0x9658abcdefE080' as `0x${string}` | undefined,
    isConnected: true,
  },
  disconnect: vi.fn(),
}))

vi.mock('wagmi', () => ({
  useAccount: () => mocks.account,
  useDisconnect: () => ({ disconnect: mocks.disconnect }),
}))

vi.mock('./WalletDialogContext', () => ({
  useWalletDialog: () => ({ openConnect: vi.fn() }),
}))

describe('ConnectButton', () => {
  beforeEach(() => mocks.disconnect.mockReset())

  it('uses a compact icon action for disconnecting while keeping the address visible', () => {
    render(<ConnectButton />)

    expect(screen.getByText('0x9658…E080')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Disconnect wallet' })).toBeInTheDocument()
    expect(screen.queryByText('Disconnect')).not.toBeInTheDocument()
  })
})
