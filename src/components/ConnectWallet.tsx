import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { injected } from 'wagmi/connectors'

const CELO_HEX = '0xa4ec' // 42220

async function ensureCelo() {
  if (!window.ethereum) return
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: CELO_HEX }],
    })
  } catch (e: any) {
    // 4902 = chain not added yet
    if (e?.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [
            {
              chainId: CELO_HEX,
              chainName: 'Celo',
              nativeCurrency: { name: 'Celo', symbol: 'CELO', decimals: 18 },
              rpcUrls: ['https://forno.celo.org'],
              blockExplorerUrls: ['https://celoscan.io'],
            },
          ],
        })
      } catch {
        /* ignore */
      }
    }
  }
}

export default function ConnectWallet() {
  const { address, isConnected } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    return (
      <div className="wallet">
        <span className="addr">
          {address.slice(0, 6)}…{address.slice(-4)}
        </span>
        <button className="ghost" onClick={() => disconnect()}>
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="wallet">
      <button
        onClick={() => {
          ensureCelo()
          connect({ connector: injected() })
        }}
      >
        Connect wallet
      </button>
    </div>
  )
}
