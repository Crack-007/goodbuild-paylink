import ConnectWallet from './components/ConnectWallet'
import CreateLink from './components/CreateLink'
import PayLink from './components/PayLink'

export default function App() {
  const params = new URLSearchParams(window.location.search)
  const to = params.get('to')
  const amount = params.get('amount')
  const memo = params.get('memo')
  const isPay = !!to

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>G$ Pay Link</h1>
          <p className="sub">Merchant checkout &amp; tipping in GoodDollar (G$) on Celo</p>
        </div>
        <ConnectWallet />
      </header>

      <main className="card">
        {isPay ? (
          <PayLink to={to!} amount={amount} memo={memo} />
        ) : (
          <CreateLink />
        )}
      </main>

      <footer className="footer">
        Uses real G$ on Celo Mainnet · token{' '}
        <a
          href="https://celoscan.io/token/0x62B8B11039FcfE5AB0C56E502b1C372A3D2a9C7A"
          target="_blank"
          rel="noreferrer"
        >
          0x62B8…C7A
        </a>{' '}
        · chainId 42220
      </footer>
    </div>
  )
}
