import { useState } from 'react'

export default function CreateLink() {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [memo, setMemo] = useState('')
  const [link, setLink] = useState('')
  const [copied, setCopied] = useState(false)

  const isValid =
    /^0x[a-fA-F0-9]{40}$/.test(recipient) && Number(amount) > 0

  const generate = () => {
    const url = new URL(window.location.origin + '/')
    url.searchParams.set('to', recipient)
    url.searchParams.set('amount', amount)
    if (memo.trim()) url.searchParams.set('memo', memo.trim())
    setLink(url.toString())
    setCopied(false)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      /* ignore */
    }
  }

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
    </section>
  )
}
