import { useMemo, useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { keccak256, parseUnits, stringToHex } from 'viem'
import { G_DECIMALS, PAYLINK_ADDRESS } from '../config'
import { paylinkAbi } from '../abi'

const MEMO_MAX_BYTES = 140 // PayLinkRegistry.MEMO_MAX

const truncateBytes = (s: string, max: number) => {
  let out = s
  while (new TextEncoder().encode(out).length > max) out = out.slice(0, -1)
  return out
}

function friendlyError(message: string): string {
  if (message.includes('LinkExists')) return 'This exact link is already recorded on-chain ✓'
  if (message.includes('MemoTooLong')) return 'Memo is too long (max 140 characters).'
  if (message.includes('ZeroAmount')) return 'Amount must be greater than zero.'
  if (message.includes('BadRecipient')) return 'Recipient address looks wrong.'
  if (/reject|denied/i.test(message)) return 'Transaction cancelled in wallet.'
  return message.split('\n')[0]
}

export default function CreateLink() {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [memo, setMemo] = useState('')
  const [link, setLink] = useState('')
  const [copied, setCopied] = useState(false)

  const { address: connected } = useAccount()
  const { writeContract, data: txHash, isPending, isSuccess, error, reset } =
    useWriteContract()
  const { data: receipt } = useWaitForTransactionReceipt({ hash: txHash })

  const isValid =
    /^0x[a-fA-F0-9]{40}$/.test(recipient) && Number(amount) > 0

  // Deterministic link id: keccak256 of the share URL.
  // Same URL → same id → the registry rejects duplicates (LinkExists).
  const linkId = useMemo(
    () => (link ? keccak256(stringToHex(link)) : undefined),
    [link]
  )

  const generate = () => {
    const url = new URL(window.location.origin + '/')
    url.searchParams.set('to', recipient)
    url.searchParams.set('amount', amount)
    if (memo.trim()) url.searchParams.set('memo', memo.trim())
    setLink(url.toString())
    setCopied(false)
    reset()
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      /* ignore */
    }
  }

  const publishOnChain = () => {
    if (!PAYLINK_ADDRESS || PAYLINK_ADDRESS === 'none' || !isValid || !linkId) return
    writeContract({
      address: PAYLINK_ADDRESS,
      abi: paylinkAbi,
      functionName: 'createLink',
      args: [
        recipient as `0x${string}`,
        parseUnits(amount, G_DECIMALS),
        truncateBytes(memo.trim(), MEMO_MAX_BYTES),
        linkId,
      ],
    })
  }

  const onChainEnabled = PAYLINK_ADDRESS && PAYLINK_ADDRESS !== 'none'

  return (
    <section>
      <h2>Create a payment link</h2>
      <p className="muted">
        Sellers: enter your Celo wallet, the G$ amount, and an optional note.
        Share the link — anyone can pay you in GoodDollar.
      </p>

      <label>Seller wallet (Celo)</label>
      <input
        placeholder="0x…"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
      />

      <label>Amount (G$)</label>
      <input
        type="number"
        min="0"
        step="0.01"
        placeholder="10"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <label>Memo (optional)</label>
      <input
        placeholder="Market stall #4"
        maxLength={140}
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
      />

      <button disabled={!isValid} onClick={generate}>
        Generate link
      </button>

      {link && (
        <div className="result">
          <code>{link}</code>
          <button className="ghost" onClick={copy}>
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      )}

      {link && onChainEnabled && (
        <div className="onchain">
          <button
            className="ghost"
            disabled={!connected || isPending || !isValid}
            onClick={publishOnChain}
          >
            {!connected
              ? 'Connect wallet to publish on-chain'
              : isPending
                ? 'Confirm in your wallet…'
                : 'Also record this link on-chain (optional)'}
          </button>
          <p className="muted" style={{ fontSize: '0.8rem' }}>
            Records the link in the PayLinkRegistry contract on Celo — a public,
            tamper-proof receipt. It moves no funds.
          </p>
          {error && <p className="muted">⚠️ {friendlyError(error.message)}</p>}
          {txHash && (
            <p className="muted">
              tx:{' '}
              <a href={`https://celoscan.io/tx/${txHash}`} target="_blank" rel="noreferrer">
                view on Celoscan
              </a>
              {isSuccess && (receipt ? receipt.status === 'success' : true)
                ? ' — ✅ recorded on-chain'
                : ' — confirming…'}
            </p>
          )}
        </div>
      )}
    </section>
  )
}
