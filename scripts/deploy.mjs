// Deploy PayLink.sol to Celo Mainnet using the key at ~/.keys/paylink-deployer.json
// Usage: node scripts/deploy.mjs
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { createPublicClient, createWalletClient, http, celo } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

const keyFile = JSON.parse(fs.readFileSync('/home/user/.keys/paylink-deployer.json', 'utf8'))
const account = privateKeyToAccount(keyFile.privateKey)
const { abi, bytecode } = JSON.parse(fs.readFileSync(path.join(root, 'contracts', 'out', 'PayLink.json'), 'utf8'))

const publicClient = createPublicClient({ chain: celo, transport: http('https://forno.celo.org') })
const walletClient = createWalletClient({ chain: celo, transport: http('https://forno.celo.org'), account })

console.log('deployer :', account.address)
const balance = await publicClient.getBalance({ address: account.address })
console.log('balance  :', Number(balance) / 1e18, 'CELO')
if (balance === 0n) { console.error('fund the deployer address first'); process.exit(1) }

const nonce = await publicClient.getTransactionCount({ address: account.address })
console.log('nonce    :', nonce)

console.log('sending deployment tx…')
const txHash = await walletClient.sendTransaction({
  account,
  chain: celo,
  data: bytecode,
  ...(nonce > 0n ? {} : {}),
})
console.log('tx hash  :', txHash)

console.log('waiting for receipt…')
const receipt = await publicClient.waitForTransactionReceipt({ hash: txHash })
console.log('status   :', receipt.status)
console.log('contract :', receipt.contractAddress)
console.log('gas used :', receipt.gasUsed.toString())
console.log('celoscan : https://celoscan.io/address/' + receipt.contractAddress)

if (receipt.status === 'success') {
  fs.writeFileSync(path.join(root, 'contracts', 'deployed.json'), JSON.stringify({
    address: receipt.contractAddress,
    txHash,
    deployer: account.address,
    deployedAt: new Date().toISOString(),
    chainId: 42220,
  }, null, 2))
  console.log('saved contracts/deployed.json')
}
