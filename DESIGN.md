# Design and architecture

## Direction

The interface uses an institutional FX-terminal vocabulary rather than a speculative crypto-dashboard aesthetic. Graphite surfaces keep the long market list calm; a restrained lime accent references KiiChain’s visual identity and is reserved for active navigation, primary actions, freshness, and focus. Tabular monospace rates are the visual hero of each row.

The layout begins as a compact two-column mobile row and becomes a table-like three-column presentation on larger screens. Loading skeletons preserve that geometry. Empty, error, disconnected, stale, and unavailable-token states each explain what happened and what remains safe.

Motion is functional: new query data fades into place, changed prices receive a brief value transition, and watchlist mutations produce a toast. All motion respects `prefers-reduced-motion`.

## Architecture

Vite was selected because this assessment explicitly forbids SSR. The app is a browser-only SPA with three React Router routes and a Vercel rewrite for deep links.

The rates endpoint returns a flat `Record<string, number>`. That raw map remains the canonical React Query value: lists derive alphabetically sorted symbols while detail pages retain constant-time ticker lookup. Runtime parsing rejects arrays, strings, and non-finite rates before data enters the UI.

React Query owns server state and 30-second polling through `refetchInterval`; no manual timer or duplicated loading state exists. `dataUpdatedAt` drives the displayed timestamp. A failed background refresh keeps previous data visible and adds a stale warning.

wagmi and application requests share one `QueryClient`. Wallet connection uses only the injected MetaMask connector on Kii Testnet Oro. Watchlist state is isolated in Context plus `useReducer`. Persistence is intentionally namespaced by lowercase address—`watchlist:${address}`—so switching accounts reads a different storage entry rather than filtering a shared list.

## Accessibility

The app includes a skip link, semantic landmarks, visible focus rings, keyboard-operable Radix dialog/toast primitives, descriptive control labels, reduced-motion handling, and polite live regions for timestamps. Text and controls are designed for WCAG AA contrast against the dark surfaces.

## With more time

- Add browser-level wallet tests using a deterministic EIP-1193 provider.
- Split wallet dependencies into a lazy chunk to reduce the initial bundle.
- Add search and keyboard-first market filtering.
- Add telemetry for endpoint freshness and client-side query failures.

## References

- KiiChain public brand and product positioning
- Radix UI accessibility patterns
- Financial terminal conventions: restrained color, tabular numerals, and scan-first hierarchy
