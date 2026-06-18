import { defineChain } from 'viem'
import { createConfig, http } from 'wagmi'
import { injected } from 'wagmi/connectors'

export const kiiTestnet = defineChain({
  id: 1336,
  name: 'Kii Testnet Oro',
  nativeCurrency: {
    decimals: 18,
    name: 'KII',
    symbol: 'KII',
  },
  rpcUrls: {
    default: {
      http: ['https://json-rpc.dos.sentry.testnet.v3.kiivalidator.com/'],
    },
  },
  blockExplorers: {
    default: {
      name: 'KiiChain Explorer',
      url: 'https://explorer.kiichain.io/testnet',
    },
  },
  testnet: true,
})

export const wagmiConfig = createConfig({
  chains: [kiiTestnet],
  connectors: [injected({ target: 'metaMask' })],
  transports: {
    [kiiTestnet.id]: http(),
  },
})

