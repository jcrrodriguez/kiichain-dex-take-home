# 005 — Animate the mobile nav dock with transform instead of `top`

- **Status**: DONE
- **Commit**: 55cc155 (`AppShell.tsx` had an uncommitted brand-label edit at lines 50/53 — unrelated to this plan)
- **Severity**: MEDIUM
- **Category**: Performance / Easing
- **Estimated scope**: 2 files (component + its test), ~6 lines

## Problem

Below `lg`, the floating nav wrapper "docks" on scroll by changing `top` from `4.5rem` to `5.5rem` with `transition-[top] duration-300`. `top` is a layout property: animating it triggers layout + paint every frame **while the user is scrolling**, the worst moment to drop frames. Both nav transitions also use Tailwind's default easing (`cubic-bezier(0.4, 0, 0.2, 1)`) instead of a strong ease-out.

```tsx
// src/app/AppShell.tsx:57-59 — current
<div className={`fixed left-1/2 z-50 w-fit -translate-x-1/2 justify-self-center transition-[top] duration-300 lg:static lg:col-start-2 lg:row-start-1 lg:z-auto lg:translate-x-0 ${
  navDocked ? 'top-[5.5rem]' : disconnected ? 'top-[5.5rem]' : 'top-[4.5rem]'
}`}>
```

```tsx
// src/app/AppShell.tsx:62 — current (nav, hide/show on scroll)
className={`flex w-fit items-center justify-center gap-1 rounded-full border border-ink-800 bg-ink-900/95 p-1 shadow-panel backdrop-blur transition-transform duration-300 lg:translate-y-0 ${
```

## Target

- The wrapper's `top` depends only on `disconnected` (static, never animated): `top-[5.5rem]` when disconnected, `top-[4.5rem]` when connected.
- The 1rem dock offset (connected + docked) becomes `translate-y-4` (1rem), animated via `transition-transform`.
- `lg:translate-y-0` added so desktop stays unaffected (it already has `lg:translate-x-0`).
- Both wrapper and nav: `duration-300` with strong ease-out `ease-[cubic-bezier(0.23,1,0.32,1)]` (entering/exiting → ease-out). 300ms is kept: it is a large element moving a long distance.

```tsx
// target wrapper
<div className={`fixed left-1/2 z-50 w-fit -translate-x-1/2 justify-self-center transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] lg:static lg:col-start-2 lg:row-start-1 lg:z-auto lg:translate-x-0 lg:translate-y-0 ${
  disconnected ? 'top-[5.5rem]' : 'top-[4.5rem]'
} ${navDocked && !disconnected ? 'translate-y-4' : ''}`}>
```

Visual result is identical to today: connected+docked lands at 4.5rem + 1rem = 5.5rem; disconnected stays at 5.5rem.

## Repo conventions to follow

- The `<nav>` child already moves with `translate-y` classes and `transition-transform` (line 62) — the wrapper should match it.
- Tailwind composes `-translate-x-1/2` and `translate-y-4` into one `transform`, so both can coexist on the wrapper.

## Steps

1. `src/app/AppShell.tsx:57-59`: replace the wrapper `className` with the target above.
2. `src/app/AppShell.tsx:62`: in the nav `className`, replace `transition-transform duration-300` with `transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]`.
3. `src/app/AppShell.test.tsx:44`: the connected test now expects the dock as a transform. Replace
   `expect(nav.parentElement).toHaveClass('top-[5.5rem]')`
   with
   `expect(nav.parentElement).toHaveClass('top-[4.5rem]', 'translate-y-4')`.
   Leave lines 62 and 68 (disconnected case, still `top-[5.5rem]`) unchanged.

## Boundaries

- Do NOT change the scroll handler logic, thresholds, or the hide offsets on the nav.
- Do NOT touch the brand `NavLink` (lines 48–56).
- Do NOT add dependencies.
- If the code does not match the excerpts, STOP and report.

## Verification

- **Mechanical**: `npm run typecheck`, `npm run lint`, `npm test` — all pass.
- **Feel check**: mobile viewport (e.g. 390px) in DevTools, connected and disconnected:
  - Scroll down a little: the nav docks down by 1rem smoothly; scroll further: it hides; scroll up: it returns.
  - Final resting positions match the current build exactly (compare screenshots before/after).
  - DevTools → Performance, record while scrolling: no "Layout" entries attributable to the nav wrapper during the dock.
  - At ≥1024px: nav sits static in the header, no offset.
- **Done when**: no `transition-[top]` remains in `AppShell.tsx` and positions match the pre-change build.
