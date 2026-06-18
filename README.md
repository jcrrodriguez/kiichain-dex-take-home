# KiiChain DEX Rate Desk

A polished single-page market viewer for live USD token reference rates, with wallet-scoped watchlists stored locally per connected address.

**Live:** https://kiichain-dex-take-home.vercel.app

## Run locally

Requirements: Node.js 20+ and npm 10+.

```bash
npm install
npm run dev
```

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
- Tailwind CSS 3 and Radix UI
- TanStack React Query 5
- wagmi 2 and viem 2 with the injected MetaMask connector
- Framer Motion for restrained state transitions
- Vitest and Testing Library

Rates are fetched from `https://rates.pay.kiichain.io/rates` every 30 seconds through React Query. Watchlists contain ticker symbols only and are persisted under `watchlist:${address.toLowerCase()}`.

There is no backend and no SSR. Vercel rewrites application routes to `index.html` for browser-router deep links.

