# Design and architecture

## Direction

The visual language is a true-black canvas with a single vivid neon-lime accent, pulled from a fintech mobile reference rather than invented from scratch: a soft radial lime glow behind the header, pill shapes for primary actions and active navigation, squircle (`rounded-3xl`) cards for panels, and `rounded-xl` for secondary controls. Tabular monospace rates are the visual hero of every row — Geist Mono keeps symbols, prices and timestamps aligned even though the reference itself doesn't speak to typography.

Layout starts as a two-column mobile row and becomes a table-like three-column presentation on larger screens; loading skeletons preserve that geometry so nothing jumps when data arrives. Market and Watchlist share one `RateBrowser`: a filter input plus a List/Grid toggle (persisted per page in `localStorage`, forced to Grid under `sm:`). Every recoverable situation — empty list, failed fetch, disconnected wallet, stale background refresh, an unknown token symbol — gets its own explanation and a next action instead of a blank screen.

Motion is functional, not decorative: new query data fades in, the active nav/segmented-control pill slides between tabs, the watchlist toggle morphs a "+" into a check, price changes and the "Live/Refreshing…" status roll digit-by-digit via `SlotText`, and the header nav docks/hides on scroll to give the long list more room. Everything routes through `useReducedMotion` and the global `prefers-reduced-motion` media query.

## Architecture

Vite was chosen because the brief explicitly forbids SSR. The app is a browser-only SPA with three product routes (Market, Token Detail, Watchlist) plus an unlinked `/styleguide` reference route; everything but Market is lazy-loaded so wallet, dialog and charting code don't bloat the first paint. Vercel rewrites all paths to `index.html` for router deep links.

The rates endpoint returns a flat `Record<string, number>`; that raw map stays the canonical React Query value. `parseRatesResponse` rejects arrays, non-string keys, and non-finite rates before anything reaches the UI. One selector (`selectRateSymbols`) owns filtering and alphabetical sorting for both pages; detail pages do a constant-time lookup by symbol. React Query owns the 30-second `refetchInterval`, loading state and `dataUpdatedAt` — there's no manual timer. A failed background refresh keeps the last good data on screen and surfaces a dismissible stale-data warning instead of clearing the page. Each successful poll also feeds an in-memory, session-only history (capped at 60 points/symbol, via `useSyncExternalStore`) that powers the token detail sparkline — intentionally not persisted, since it's a "what happened while you were watching" chart, not historical market data.

Wallet state and rate-fetching share one `QueryClient`. Wallet connection uses only wagmi's injected MetaMask connector; the configured Kii Testnet Oro chain exists to satisfy `createConfig`, but the app never calls `switchChain`, since the connected address is used purely as a watchlist key, not for on-chain reads or writes. Watchlist state lives in Context + `useReducer`, fully remounted per address (`key={storageKey}`) so switching wallets can't leak state between accounts; persistence is namespaced as `watchlist:${address.toLowerCase()}` and every `localStorage` read/write is wrapped to fail silently if storage is unavailable. Toggling watch on a token while disconnected opens the connect dialog and queues that symbol, applying it automatically once a wallet connects.

The codebase stays feature-first — `rates`, `watchlist`, `wallet` own their own components/hooks/tests; `components/ui` holds cross-feature primitives (`Button`, `Dialog`, `StatePanel`, `Skeleton`, `Toast`); pages compose those contracts directly rather than through barrel files.

## Accessibility

Skip link, semantic landmarks, visible focus rings, a keyboard-operable Radix dialog for wallet connect, Sileo toasts for add/remove feedback, `aria-pressed`/descriptive labels on the watch toggle, polite live regions on "last updated" timestamps, and an `sr-only` text summary of the sparkline trend for screen readers (the chart itself is `aria-hidden`). All motion respects `prefers-reduced-motion`. Text and surfaces target WCAG AA contrast against the dark backgrounds.

## With more time

- Add browser-level wallet tests against a deterministic EIP-1193 provider instead of mocking wagmi hooks directly.
- Support additional connectors (WalletConnect, Coinbase) beyond injected MetaMask.
- Add keyboard shortcuts to focus/clear the market filter.
- Persist a longer price history (e.g. via a small backend or indexer) instead of the session-only in-memory sparkline.
- Add telemetry for endpoint freshness and client-side query failures.

## References

- A single fintech mobile mockup ("HUMAN REFERENCE") was the actual source of truth for the look: true-black background, vivid neon-lime accent, dark squircle chips, pill CTAs with a lime glow. Its exact colors were pixel-sampled directly from the image rather than eyeballed.
- `design/stitch/` holds an earlier Stitch-generated exploration (desktop/mobile mockups for Market, Token Detail, Connect Wallet, Watchlist, plus the reference screenshot itself). Stitch's auto-generated design-system tokens (a different lime, JetBrains Mono) were deliberately not adopted once they diverged from the reference image — that folder is kept as a record of the exploration, not as the spec.
- `/styleguide` is the living spec going forward: color tokens, radius/elevation usage, typography, buttons, motion samples and state primitives, all pulled from the same components the product pages use.
- Radix UI's accessibility patterns for the connect-wallet dialog; financial-terminal conventions (tabular numerals, scan-first hierarchy) for the rate list.
