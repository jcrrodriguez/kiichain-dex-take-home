# KiiChain DEX Rate Desk

A polished single-page market viewer for live USD token reference rates, with wallet-scoped watchlists stored locally per connected address.

**Live:** https://kiichain-dex-take-home.vercel.app

## Run locally

Requirements: Node.js 20+ and npm 10+.

```bash
npm install
npm run dev
```

To exercise the Watchlist locally you need the MetaMask browser extension installed. Connection only authorizes the dapp to read the address used to scope the watchlist — no on-chain calls are made, so MetaMask's currently selected network does not matter.

Useful checks:

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Stack

- React 19 and TypeScript 6
- Vite 8 SPA with React Router 6
- Tailwind CSS 3, Radix UI dialogs, and Sileo toasts
- TanStack React Query 5
- wagmi 2 and viem 2 with the injected MetaMask connector
- Framer Motion and SlotText for functional transitions
- Vitest and Testing Library

Rates are fetched from `https://rates.pay.kiichain.io/rates` every 30 seconds through React Query. Watchlists contain ticker symbols only and are persisted under `watchlist:${address.toLowerCase()}`.

Market and Watchlist share the same searchable list/grid browser. The selected view is stored locally, while token detail pages build a lightweight chart from successful polling snapshots collected during the current browser session.

There is no backend and no SSR. Token Detail, Watchlist, and the unlinked `/styleguide` route are loaded on demand. Vercel rewrites application routes to `index.html` for browser-router deep links.
