import { http, createConfig } from 'wagmi'
import { celo } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'

// Real GoodDollar (G$) token on Celo Mainnet.
// Override with VITE_G_ADDRESS in .env.local for dev testing (e.g. dev faucet G$).
export const G_ADDRESS = (import.meta.env.VITE_G_ADDRESS ??
  '0x62B8B11039FcfE5AB0C56E502b1C372A3D2a9C7A') as `0x${string}`

// PayLinkRegistry contract deployed on Celo Mainnet (verified on Sourcify):
// https://celoscan.io/address/0xa2F6d7Ab4770b6A193FC4188cFf398312320e906
// Set VITE_PAYLINK_ADDRESS to override; set it to 'none' to hide the on-chain feature.
export const PAYLINK_ADDRESS = (import.meta.env.VITE_PAYLINK_ADDRESS ??
  '0xa2F6d7Ab4770b6A193FC4188cFf398312320e906') as `0x${string}` | 'none'
export const CELO_RPC = 'https://forno.celo.org'
export const G_DECIMALS = 18

export const config = createConfig({
  chains: [celo],
  connectors: [injected()],
  transports: {
    [celo.id]: http(CELO_RPC),
  },
})
