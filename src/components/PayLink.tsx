import { useAccount, useWriteContract, useWaitForTransactionReceipt, useSwitchChain } from 'wagmi'
import { celo } from 'wagmi/chains'
import { parseUnits } from 'viem'
import { erc20Abi } from '../abi'
import { G_ADDRESS } from '../config'

export default function PayLink({
  to,
  amount,
  memo,
}: {
  to: string
  amount: string | null
  memo: string | null
}) {
  const { isConnected, address } = useAccount()
  const { switchChain } = useSwitchChain()
  const { writeContract, data: hash, isPending } = useWriteContract()
  const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash })

  const amt = amount ? Number(amount) : 0
  const validRecipient = /^0x[a-fA-F0-9]{40}$/.test(to)

  const pay = async () => {
    if (!amount || !validRecipient) return
    try {
      await switchChain({ chainId: celo.id })
    } catch {
      /* user may already be on Celo */
    }
    writeContract({
      address: G_ADDRESS,
      abi: erc20Abi,
      functionName: 'transfer',
      args: [to as `0x${string}`, parseUnits(amount, 18)],
    })
  }

  return (
    <section>
      <h2>Payment request</h2>
      {!validRecipient ? (
        <p className="error">Invalid recipient address in this link.</p>
      ) : (
        <>
          <div className="payrow">
            <span>Pay to</span>
            <code>{to.slice(0, 10)}…{to.slice(-8)}</code>
          </div>
          <div className="payrow big">
            <span>Amount</span>
            <strong>{amount} G$</strong>
          </div>
          {memo && (
            <div className="payrow">
              <span>Note</span>
              <span>{memo}</span>
            </div>
          )}

          {!isConnected ? (
            <p className="muted">Connect your Celo wallet to pay with G$.</p>
          ) : (
            <button disabled={isPending || isLoading || amt <= 0} onClick={pay}>
              {isPending || isLoading ? 'Confirm in wallet…' : `Pay ${amount} G$`}
            </button>
          )}

          {isSuccess && hash && (
            <div className="result">
              <p className="success">Sent! ✅</p>
              <a href={`https://celoscan.io/tx/${hash}`} target="_blank" rel="noreferrer">
                View on CeloScan
              </a>
            </div>
          )}

          {address && (
            <p className="muted small">Paying from {address.slice(0, 6)}…{address.slice(-4)}</p>
          )}
        </>
      )}
    </section>
  )
}
