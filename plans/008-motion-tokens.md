# 008 — Consolidate motion into tokens and document them in the styleguide

- **Status**: DONE
- **Commit**: 55cc155
- **Severity**: LOW
- **Category**: Cohesion & tokens (+ missed opportunity: styleguide documents no motion values)
- **Estimated scope**: 6–8 files, small edits
- **Depends on**: run AFTER plans 001, 002, 005 and 006 (it renames the values they introduce). Works even if some were skipped — only replace what exists.

## Problem

Motion values are hand-typed and duplicated:

- The snap spring is copied verbatim in two places:
  ```tsx
  // src/app/AppShell.tsx:79 and src/features/rates/RateToolbar.tsx:48 — current
  transition={reduceMotion ? { duration: 0 } : { type: 'spring', duration: 0.35, bounce: 0.15 }}
  ```
  (and, after plan 002, a third local copy as `MORPH_SPRING` in `src/features/watchlist/WatchToggleButton.tsx`).
- After plans 001/005/006, the strong ease-out appears as the arbitrary class `ease-[cubic-bezier(0.23,1,0.32,1)]` in several files.
- `/styleguide` is the living spec (`DESIGN.md`), but its "Motion" section shows demos only — no curves, durations or springs a contributor could reuse.

## Target

1. **Easing tokens** in Tailwind:
   ```js
   // tailwind.config.js → theme.extend
   transitionTimingFunction: {
     'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
     'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
   },
   ```
   giving classes `ease-out-strong` and `ease-in-out-strong`.
2. **Shared spring** constant:
   ```ts
   // src/lib/motion.ts (new)
   export const SNAP_SPRING = { type: 'spring', duration: 0.35, bounce: 0.15 } as const
   ```
3. **Styleguide**: a "Motion tokens" row listing each token, its value and its usage.

## Repo conventions to follow

- Theme extensions: `tailwind.config.js` `theme.extend` (exemplar: `boxShadow`).
- Shared constants: `src/lib/` (exemplar: `src/lib/constants.ts`, plain `export const`).
- Styleguide data: `src/pages/styleguide/styleguideData.ts` exports arrays (exemplar: `RADIUS_SAMPLES` with `name` / `className` / `usage`), rendered in `src/pages/StyleguidePage.tsx`.

## Steps

1. `tailwind.config.js`: add the `transitionTimingFunction` block from Target inside `theme.extend`.
2. Search `src/` for `ease-[cubic-bezier(0.23,1,0.32,1)]` and replace every occurrence with `ease-out-strong`.
3. Create `src/lib/motion.ts` with the `SNAP_SPRING` export from Target.
4. `src/app/AppShell.tsx:79` and `src/features/rates/RateToolbar.tsx:48`: replace `{ type: 'spring', duration: 0.35, bounce: 0.15 }` with `SNAP_SPRING`, and add `import { SNAP_SPRING } from '../lib/motion'` / `'../../lib/motion'` respectively.
5. If `src/features/watchlist/WatchToggleButton.tsx` defines `MORPH_SPRING`, delete that constant, import `SNAP_SPRING` from `'../../lib/motion'`, and use it in place of `MORPH_SPRING`.
6. `src/pages/styleguide/styleguideData.ts`: append
   ```ts
   export const MOTION_TOKENS = [
     { name: 'ease-out-strong', value: 'cubic-bezier(0.23, 1, 0.32, 1)', usage: 'Enter, exit, press and hover feedback' },
     { name: 'ease-in-out-strong', value: 'cubic-bezier(0.77, 0, 0.175, 1)', usage: 'Elements moving or morphing on screen' },
     { name: 'SNAP_SPRING', value: 'spring · 0.35s · bounce 0.15', usage: 'Sliding pills, watch toggle morph' },
     { name: 'Press', value: '150ms · scale 0.97', usage: 'Every pressable control' },
   ]
   ```
7. `src/pages/StyleguidePage.tsx`: import `MOTION_TOKENS` alongside `COLOR_GROUPS, RADIUS_SAMPLES`, and inside the "Motion" `StyleguideSection`, after the existing `grid` of demos, add:
   ```tsx
   <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
     {MOTION_TOKENS.map((token) => (
       <div className="rounded-2xl border border-ink-800 bg-ink-900 p-4" key={token.name}>
         <p className="font-mono text-xs font-semibold text-white">{token.name}</p>
         <p className="mt-1 font-mono text-[11px] text-kii-400">{token.value}</p>
         <p className="mt-2 text-[11px] text-muted">{token.usage}</p>
       </div>
     ))}
   </div>
   ```

## Boundaries

- Do NOT change any motion *values* — this plan only renames and documents.
- Do NOT touch the `transition={{ … duration: 0.22 }}` fades in `RateRow`, `RateGrid`, `RateList`, `PriceTicker`, `TokenSparkline` — out of scope for this audit.
- Do NOT add dependencies.
- If a referenced line has drifted, locate the same expression by search; if it cannot be found, STOP and report.

## Verification

- **Mechanical**: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` — all pass. `grep -rn "cubic-bezier(0.23,1,0.32,1)\|bounce: 0.15" src` returns only `src/lib/motion.ts` (and nothing for the arbitrary class).
- **Feel check**: nothing should look or feel different anywhere — compare nav pill, List/Grid segment, watch toggle and buttons before/after. `/styleguide` → Motion shows the new token row, readable at 375px width.
- **Done when**: one source of truth per curve/spring, and the styleguide displays them.
