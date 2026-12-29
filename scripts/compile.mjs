// Compile contracts/PayLink.sol → contracts/out/PayLink.json { abi, bytecode }
// Uses the locally pinned solc (npm solc@0.8.28 — matches the pragma ^0.8.20).
import solc from 'solc'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const sourcePath = path.join(root, 'contracts', 'PayLink.sol')
const outPath = path.join(root, 'contracts', 'out', 'PayLink.json')

const source = fs.readFileSync(sourcePath, 'utf8')

console.log('using solc', solc.version())
const compiler = solc

const input = {
  language: 'Solidity',
  sources: { 'PayLink.sol': { content: source } },
  settings: {
    optimizer: { enabled: true, runs: 200 },
    outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } },
  },
}

const output = JSON.parse(compiler.compile(JSON.stringify(input)))

if (output.errors) {
  const fatal = output.errors.filter((e) => e.severity === 'error')
  for (const e of output.errors) console.error(e.formattedMessage)
  if (fatal.length) process.exit(1)
}

const contract = output.contracts['PayLink.sol']['PayLink']
const abi = contract.abi
const bytecode = '0x' + contract.evm.bytecode.object

fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, JSON.stringify({ abi, bytecode }, null, 2))

console.log('compiled OK — bytecode size:', (bytecode.length - 2) / 2, 'bytes')
console.log('out:', path.relative(root, outPath))
