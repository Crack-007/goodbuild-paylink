import { http, createConfig } from 'wagmi'
import { celo } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'

// Real GoodDollar (G$) token on Celo Mainnet.
// Override with VITE_G_ADDRESS in .env.local for dev testing (e.g. dev faucet G$).
export const G_ADDRESS = (import.meta.env.VITE_G_ADDRESS ??
  '0x62B8B11039FcfE5AB0C56E502b1C372A3D2a9C7A') as `0x${string}`

// Optional: deployed PayLink registry contract on Celo.
// Set VITE_PAYLINK_ADDRESS to enable "publish on-chain"; empty = feature hidden,
// the app works fully without it.
export const PAYLINK_ADDRESS = (import.meta.env.VITE_PAYLINK_ADDRESS ?? '') as
  | `0x${string}`
  | ''
export const CELO_RPC = 'https://forno.celo.org'
export const G_DECIMALS = 18

export const config = createConfig({
  chains: [celo],
  connectors: [injected()],
  transports: {
    [celo.id]: http(CELO_RPC),
  },
})
