# KiiChain Take-Home — Technical Defense Cheat Sheet

> Interview is in English. Answers are in my voice: concise, honest, anchored to the actual implementation.
> ⚠️ = trap question or known gap — answer with honesty, not defensiveness.

---

## ARCHITECTURE & STRUCTURE

**Walk me through your folder structure.**
> Feature-first: `src/features/{rates,wallet,watchlist}`. Each feature owns its components, hooks, types, reducers, selectors, and tests. `src/pages` are thin route components — mostly composition. `src/components/ui` for shared primitives. `src/lib` for cross-cutting utilities. The benefit: when working on a feature, all relevant files are in one place.

**Why no `index.ts` barrel files?**
> Deliberate. Barrel exports create hidden transitive dependencies and make tree-shaking harder. Explicit imports like `../../components/ui/StatePanel` keep the dependency graph readable and refactoring safe.

**How is your provider nesting ordered and why does it matter?**
> `WagmiProvider → QueryClientProvider → WalletDialogProvider → WatchlistProvider`. Load-bearing order: `WatchlistProvider` calls `useAccount()` from wagmi, so it must be inside `WagmiProvider`. Get it wrong and you get runtime hook errors.

**Why lazy-load some routes?**
> `MarketPage` is eager — every user lands there first. `TokenDetailPage`, `WatchlistPage`, `StyleguidePage` are lazy via React Router's `lazy` API. Users who only browse market never pay the cost of loading the other routes.

**Why Context + useReducer instead of Zustand/Redux?**
> For this scope, React's built-in primitives are sufficient. Both pieces of global state — watchlist and dialog — have clear provider/consumer relationships. No need to access state from disconnected branches of the tree. I'd reach for Zustand if that changed.

⚠️ **Have you worked on large production codebases with this architecture?**
> I'm self-taught — I haven't worked in a large enterprise codebase in a formal setting. But the decisions here aren't conventions I copied: I can explain the trade-offs of feature-first structure, explicit imports, provider ordering. I know there's a gap between applying a pattern in a take-home and maintaining it under a team of fifteen people with competing priorities.

⚠️ **What would you change structurally at scale?**
> Path aliases (`@features/*`, `@lib/*`) instead of relative paths. More explicit contracts between features — right now `WatchlistProvider` directly imports from the wallet feature; I'd define a published interface. At significant scale, a monorepo with shared packages.

---

## DATA FETCHING & POLLING

**How does the 30-second polling work?**
> I used TanStack Query's `refetchInterval: 30_000` in `queryOptions` — not `useEffect + setInterval`. React Query manages the cleanup, so there's no risk of a memory leak from an un-cleared interval. It also exposes `isFetching`, `dataUpdatedAt`, and `isError-with-stale-data` out of the box, which I use in the UI to show a refresh warning when a background refetch fails.

**Key file:** `src/features/rates/useRates.ts`
```ts
export const ratesQueryOptions = queryOptions({
  queryKey: ['rates'],
  queryFn: fetchRates,
  refetchInterval: RATES_REFETCH_INTERVAL, // 30_000ms
  refetchIntervalInBackground: false,
})
```

**Why `refetchIntervalInBackground: false`?**
> Trade-off decision. The typical use case is an active tab. When the user returns, React Query fires an immediate refetch via `refetchOnWindowFocus` (on by default). This saves bandwidth and battery for the common case. If the product needed always-fresh data on tab return, I'd flip it to `true`.

**How do you validate the API response?**
> `parseRatesResponse()` in `useRates.ts` validates: response is a non-null object, all keys are non-empty strings, all values are finite numbers. If validation fails, it throws — React Query catches it and sets `isError`.

**What API are you hitting?**
> `https://rates.pay.kiichain.io/rates` — returns `Record<string, number>` (symbol → USD rate). Defined in `src/lib/constants.ts`.

**What happens on network failure?**
> React Query retries once (`retry: 1` in `queryClient.ts`). After that: if there's no prior data, I show a `<StatePanel>` with a "Try again" button that calls `rates.refetch()`. If there's stale data, I show a `<RefreshWarning>` banner so the user knows prices may be outdated but can still see the last known values.

⚠️ **Why not WebSockets for real-time prices?**
> The API I'm consuming is REST — it doesn't offer a WebSocket endpoint. Polling at 30s is the right fit for the available data source. If the API exposed a WebSocket, I'd switch: connect once, push updates, no wasted requests. With TanStack Query I'd replace `refetchInterval` with a `queryClient.setQueryData()` call in the socket's `onmessage` handler.

---

## STATE MANAGEMENT & WATCHLIST PERSISTENCE

**How does the watchlist work?**
> `WatchlistProvider` uses `useReducer` with three action types: `add`, `remove`, `hydrate`. The reducer keeps the symbols array sorted and deduplicated (via `Set`). State is persisted to localStorage after every change via a `useEffect` that syncs on `[storageKey, symbols]`.

**How is it scoped per wallet address?**
> The localStorage key is `watchlist:${address.toLowerCase()}`. When the user connects or switches wallets, `WatchlistProvider` re-mounts with the new `storageKey`, loading that address's watchlist from scratch. Key file: `src/features/watchlist/persistence.ts`.

**Why `toLowerCase()` on the address?**
> Ethereum addresses are case-insensitive for identity purposes. EIP-55 defines checksum casing as a convention, not an identifier. The same wallet can come with different casing depending on the provider. `toLowerCase()` guarantees one key per wallet, no duplicates.

**How does lazy initialization work?**
> `useReducer(watchlistReducer, storageKey, initFunction)` — the third argument is an initializer function called once on mount with `storageKey` as its argument. It reads from localStorage and returns the initial state. No `useEffect` needed for the initial load.

**What happens if localStorage is unavailable or corrupted?**
> All reads/writes are wrapped in try/catch via `src/lib/storage.ts`. `readWatchlist()` catches parse errors and returns `[]`. The app keeps working; watchlist state just doesn't persist that session.

**What if the user tries to add a token while disconnected?**
> `requestAdd()` in `WatchlistProvider` opens the wallet dialog instead of adding directly, and stores the `pendingSymbol` in `WalletDialogContext`. When the wallet connects, the pending symbol is added automatically. This is tested in `WatchlistProvider.test.tsx`.

**Why `useReducer` instead of `useState`?**
> The watchlist has three well-defined state transitions — add, remove, hydrate from storage. Modeling them as named actions makes each transition explicit and independently testable. I can import the reducer and test it as a pure function without mounting any components.

---

## WALLET / WAGMI

**How is wagmi configured?**
> `src/app/wagmi.ts` defines a custom chain (KiiChain testnet, chain ID 1336) with `defineChain` from viem, one connector (`injected({ target: 'metaMask' })`), and HTTP transport. The `WagmiProvider` wraps the entire app.

**Walk me through the connect flow.**
> User clicks "Connect wallet" → `ConnectButton` calls `useWalletDialog().openConnect()` → `WalletDialog` opens (Radix UI Dialog) → user clicks MetaMask button → `useConnect()` from wagmi fires → on success, `WatchlistProvider` detects the new `account.address` and loads that address's watchlist.

**wagmi hooks you used:**
> `useAccount()` — connected address and status. `useConnect()` — initiate connection. `useDisconnect()` — disconnect. That's it. Clean surface area.

⚠️ **Why only MetaMask? What if the user doesn't have it?**
> For the take-home, MetaMask was sufficient to demonstrate wagmi integration. If MetaMask isn't detected, the dialog shows a disabled button — at least it doesn't crash. In a real product I'd add `walletConnect()` from wagmi and probably use RainbowKit or ConnectKit for a multi-wallet modal. The current architecture supports it — just add connectors to the array.

⚠️ **What is viem and why is it a dependency?**
> viem is the TypeScript library that wagmi is built on. It provides the low-level Ethereum primitives — `defineChain`, `http` transport, type-safe contract interactions. I used `defineChain` to register KiiChain testnet since it's not in viem's built-in chain list. I didn't use viem directly beyond that.

---

## ERROR HANDLING

**How do you handle API errors in the UI?**
> Three states, covered in both Market and Watchlist pages:
> 1. No data + error → `<StatePanel>` with "Try again" button (`rates.refetch()`)
> 2. Stale data + background refetch error → `<RefreshWarning>` banner, data still visible
> 3. Loading → `<Skeleton>` placeholder

**How do you handle wallet connection errors?**
> `WalletDialog.tsx` reads `connection.error` from wagmi's `useConnect()` and renders it in a `role="alert"` box. The connect button is disabled during `connection.isPending`.

**How do you handle corrupted localStorage?**
> `persistence.ts` catches JSON parse errors and returns `[]`. `storage.ts` catches any `localStorage` API errors (e.g., storage quota exceeded, storage disabled) and returns `null` on read or `false` on write.

⚠️ **Is there an Error Boundary?**
> No, and that's a gap I'd close first. If any component throws during render — a third-party library bug, an unexpected null — the entire app unmounts. I'd add an `<ErrorBoundary>` wrapping `<RouterProvider>` that shows a recovery screen, and a second level at the page boundary for more granular degradation. In production that boundary would also report to Sentry.

---

## ACCESSIBILITY

**What accessibility features did you implement?**
> - Skip link in `AppShell.tsx` — jumps to `#main-content`
> - Semantic landmarks: `<main>`, `<nav aria-label="Primary navigation">`, `<section>`
> - `aria-live="polite"` + `aria-atomic="true"` on the "Last updated" timestamp — screen readers announce updates
> - `aria-pressed` + dynamic `aria-label` on `WatchToggleButton`
> - `<time dateTime={...}>` elements with machine-readable dates
> - `aria-busy="true"` + `role="status"` on the skeleton loader
> - `role="alert"` on wallet connection errors
> - `useReducedMotion()` respected in every animated component

**What does `useReducedMotion` do?**
> It reads the OS-level "reduce motion" preference (`prefers-reduced-motion` media query) and returns a boolean. If true, I skip animations entirely — framer-motion's `motion.*` components check this before animating. It's a one-liner that makes the app significantly more accessible for users with vestibular disorders.

⚠️ **What about keyboard navigation and focus management?**
> The basics are covered: semantic elements get native keyboard behavior, WalletDialog uses Radix UI which handles focus trapping and restoring focus on close. The gap is explicit focus ring styling on custom buttons — I rely on browser defaults in some places, which may not be visible enough on the dark theme without WCAG contrast verification.

---

## PERFORMANCE

**How do you avoid unnecessary re-renders?**
> Context value objects are wrapped in `useMemo` in both providers (WatchlistProvider, WalletDialogProvider). Callbacks are wrapped in `useCallback`. `filteredSymbols` in `RateBrowser` is memoized via `useMemo`. This prevents the entire consumer tree from re-rendering on every parent render.

**How does code splitting work?**
> React Router's `lazy()` API wraps dynamic `import()` calls for secondary routes. The market page is in the main bundle; everything else loads on demand.

**Is polling cleanup handled?**
> Yes. React Query manages the `refetchInterval` internally — when the component unmounts, polling stops. I don't need to call `clearInterval` manually. The scroll listener in `AppShell` and the MediaQuery listener in `useMediaQuery` both clean up in their `useEffect` return functions.

**What's the session history store?**
> An in-memory JS object (max 60 data points per symbol) that tracks price snapshots for the sparkline chart. It's subscribed to via `useSyncExternalStore`. It caps at 60 points to bound memory usage.

⚠️ **How would you scale this to 10,000 tokens?**
> Virtualization. `@tanstack/react-virtual` for the list and grid — render only visible rows. The `selectRateSymbols` selector is already memoized, so filtering 10K symbols is fast. The API would also become a bottleneck — I'd move to pagination or WebSocket push instead of polling the full dataset every 30 seconds.

---

## UX / DESIGN DECISIONS

**Walk me through the three screens.**
> Market: live rate browser with list/grid toggle, search filter, per-token watch button. 30s polling with visible "Last updated" timestamp and a stale data warning if the background refresh fails. Token Detail: icon, price, session sparkline, watch toggle, and a sidebar ticker of other tokens. Watchlist: wallet-gated — prompts to connect if no wallet, then shows the user's watched tokens with the same rate browser.

**Why a list/grid toggle?**
> Different information densities for different use cases. List shows the rate more prominently alongside the watch button — better for scanning. Grid shows more tokens per screen — better for browsing. The preference persists to localStorage per page (`"market:view"`, `"watchlist:view"`).

**What is the sparkline showing?**
> Price history from the current session — each successful fetch adds a data point, capped at 60 points. It shows price direction (green = up, red = down from session start). It resets on page refresh because there's no historical price API — this is intentional and documented.

**How does the pending watchlist add work?**
> If a user clicks the watch button on a token while disconnected, the dialog opens to prompt connection. The symbol is stored as `pendingSymbol` in `WalletDialogContext`. After the wallet connects, the symbol is automatically added. No user action lost.

---

## WHAT I'D CHANGE WITH MORE TIME

*Have this answer ready — they almost always ask it.*

> "In priority order:
> 1. **Error Boundary** — wrapping `RouterProvider` and at the page level with a proper fallback UI and error reporting
> 2. **Multi-wallet support** — add WalletConnect connector, probably use RainbowKit for the modal
> 3. **Integration tests** — page-level tests using MSW to mock the rates API and verify the full state machine (loading → data → error → retry)
> 4. **Environment variables** — move the rates endpoint and RPC URL to `VITE_*` env vars
> 5. **Persistent session history** — serialize to localStorage with a TTL so the sparkline survives a page refresh
> 6. **WCAG contrast audit** — verify the dark theme meets AA contrast ratios, add explicit focus ring styles to custom buttons"

---

## CONCEPTS QUICK REFERENCE

**`useSyncExternalStore`**
> Hook for subscribing React components to stores that live outside React's state system (plain JS objects, third-party stores). Guarantees a consistent snapshot across concurrent renders — prevents "tearing" where different parts of the tree see different versions of the store during the same render. Used in `sessionHistoryStore.ts` because the price history is a plain JS object, not React state.

**`useReducer` vs `useState`**
> `useState` = one value, one setter. `useReducer` = multiple named state transitions (actions). Use it when you have complex state with multiple well-defined ways to update it. Makes each transition testable in isolation — the reducer is a pure function that takes state + action and returns new state. In my code: `add`, `remove`, `hydrate` are the three watchlist transitions.

**`Context + useReducer` vs Zustand/Redux**
> Context + useReducer works when global state has a clear provider/consumer scope. Zustand/Redux are worth it when state needs to be accessed from disconnected branches of the tree, or when you need fine-grained subscriptions (only re-render when the specific slice you care about changes). My app doesn't need either — both pieces of global state have a well-defined scope.

**`getDerivedStateFromProps` (RateValue class component)**
> Static method on React class components that runs before every render. It receives the next props and current state, and returns a partial state update or null. I used it in `RateValue` to compare the incoming price to the previous price and derive a direction (up/down) for the color animation — without a `useEffect`. The functional equivalent would be a `useRef` tracking the previous value.

**`refetchIntervalInBackground: false`**
> TanStack Query setting that pauses polling when the browser tab is not active. `refetchOnWindowFocus: true` (default) fires an immediate refetch when the tab becomes active again. Combined: saves bandwidth when the user isn't looking, instant refresh when they return.

**`defineChain` (viem)**
> viem utility to register a custom chain not in viem's built-in list. KiiChain testnet (ID 1336) doesn't ship with viem, so I defined it manually with the RPC URL, block explorer, and native currency. This is the standard wagmi/viem pattern for custom EVM chains.

---

## THE ONE-LINER SUMMARY

*If they ask "how would you describe this codebase in one sentence":*

> "A feature-first React 19 SPA that separates server state from local state cleanly — React Query owns data fetching with polling, Context + useReducer owns persistence, and wagmi handles wallet integration — with accessibility and error states built in from the start, not bolted on."
