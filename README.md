# G$ Pay Link — GoodBuild Hackathon entry (track: G$ Payments)

A pay-by-link checkout for market sellers and tippers, settled in **GoodDollar (G$)**
on **Celo Mainnet**. A seller generates a link (`?to=0x…&amount=10&memo=…`); a payer
opens it, connects a Celo wallet, and sends real G$ in one tap.

## Live links
- **App (this repo, GitHub Pages):** https://crack-007.github.io/goodbuild-paylink/
- **Published on GoodBuild:** https://g-link-pay.goodbuildit.xyz
- **PayLinkRegistry contract (Celo mainnet):**
  [`0xa2F6d7Ab4770b6A193FC4188cFf398312320e906`](https://celoscan.io/address/0xa2F6d7Ab4770b6A193FC4188cFf398312320e906)
  — `createLink(recipient, amount, memo, linkId)` emits `LinkCreated`; the app's
  "record this link on-chain" button writes to it (moves no funds).
- **Deploy tx (from the entrant's own GoodBuild wallet):**
  [`0xf9d2765555b2ec68cd779200349f4b7bbb77070ba14b2908a68869bca17538f0`](https://celoscan.io/tx/0xf9d2765555b2ec68cd779200349f4b7bbb77070ba14b2908a68869bca17538f0)

## Why this fits the rules
- **Track:** G$ Payments (merchant checkout / pay-by-link). ✅
- **Deployed on Celo, signed from your wallet:** `PayLinkRegistry` deployed on Celo
  mainnet from the builder's own GoodBuild wallet; the frontend calls Celo Mainnet. ✅
- **Uses G$ somewhere real:** real ERC-20 `transfer` of G$ (`0x62B8B11039FcfE5AB0C56E502b1C372A3D2a9C7A`,
  18 decimals, Celo chainId 42220). ✅
- **Open source / new work after 18 Nov 2026.** ✅

## Run locally
```bash
npm install
npm run dev      # open the printed URL
```
On the home page create a link; open the generated URL to pay.

## Deploy the frontend (live link needed for approvals)
Easiest: push to GitHub, import the repo in Vercel (or Netlify / GitHub Pages).
Static build: `npm run build` → `dist/`.

## Deploy the contract (optional, "deploy to Celo" + +30 credits)
No install needed — use Remix IDE (https://remix.ethereum.org):
1. Create a file with `contracts/PayLink.sol` content.
2. Compile (Solidity 0.8.20+).
3. Deploy with the "Injected Provider" environment, connected to **Celo Mainnet**
   (add network RPC `https://forno.celo.org`, chainId 42220) from your wallet.
4. Copy the deployed address for your submission.

## Submission checklist (GoodBuild)
1. Create the entry on goodbuildit.xyz/hackathon/submit (this is the required first commit).
2. Connect GitHub; push this code to the repo GoodBuild created.
3. Deploy frontend → add the live link to your project.
4. (Optional) Deploy `PayLink.sol` to Celo mainnet.
5. Recruit verified GoodDollar users to approve (each has 3 approvals).
