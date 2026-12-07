# 002 — Replace the watch toggle's overshoot tween with the app's snap spring

- **Status**: DONE
- **Commit**: 55cc155
- **Severity**: HIGH
- **Category**: Easing & duration / Cohesion
- **Estimated scope**: 1 file, ~4 lines

## Problem

The watch toggle glyph morph uses a back-out curve with overshoot (`y1 = 1.56`) at **400ms** (rotate) and **320ms** (bar collapse). Both exceed the 300ms UI budget, and this control is hit tens of times a day (every market row). It is also the only bouncy, overshooting component in an otherwise crisp dashboard — the segmented control and nav pill use a gentle spring.

```tsx
// src/features/watchlist/WatchToggleButton.tsx:17 — current
const MORPH_EASE = [0.34, 1.56, 0.64, 1] as const
```

```tsx
// src/features/watchlist/WatchToggleButton.tsx:32-44 — current
<motion.span
  animate={{ rotate: watched ? 180 : 0 }}
  className={`relative ${dims.glyph}`}
  transition={{ duration: reduceMotion ? 0 : 0.4, ease: MORPH_EASE }}
>
  <span aria-hidden="true" className={`absolute inset-0 m-auto rounded-full bg-current ${dims.horizontal}`} />
  <motion.span
    animate={{ scaleY: watched ? 0 : 1 }}
    aria-hidden="true"
    className={`absolute inset-0 m-auto rounded-full bg-current ${dims.vertical}`}
    transition={{ duration: reduceMotion ? 0 : 0.32, ease: MORPH_EASE }}
  />
</motion.span>
```

## Target

Both glyph animations use the same spring the rest of the app uses:

```ts
{ type: 'spring', duration: 0.35, bounce: 0.15 }
```

Reduced motion keeps `{ duration: 0 }`. Springs also retarget with velocity when the user toggles rapidly, which the fixed tween does not.

```tsx
// target
const MORPH_SPRING = { type: 'spring', duration: 0.35, bounce: 0.15 } as const
...
transition={reduceMotion ? { duration: 0 } : MORPH_SPRING}
```

## Repo conventions to follow

- Exemplar: `src/features/rates/RateToolbar.tsx:48`
  `transition={reduceMotion ? { duration: 0 } : { type: 'spring', duration: 0.35, bounce: 0.15 }}`
- Plan 008 later moves this spring to a shared constant; for now keep it local in this file.

## Steps

1. `src/features/watchlist/WatchToggleButton.tsx:17`: replace `const MORPH_EASE = [0.34, 1.56, 0.64, 1] as const` with `const MORPH_SPRING = { type: 'spring', duration: 0.35, bounce: 0.15 } as const`.
2. Line 35: replace `transition={{ duration: reduceMotion ? 0 : 0.4, ease: MORPH_EASE }}` with `transition={reduceMotion ? { duration: 0 } : MORPH_SPRING}`.
3. Line 42: replace `transition={{ duration: reduceMotion ? 0 : 0.32, ease: MORPH_EASE }}` with `transition={reduceMotion ? { duration: 0 } : MORPH_SPRING}`.

## Boundaries

- Do NOT change the glyph shape or the `rotate`/`scaleY` target values. (Open question for the owner, not the executor: `DESIGN.md` says the toggle morphs "+" into a check, but the code morphs "+" into "−".)
- Do NOT touch the button `className` on line 27 — that is plan 001.
- Do NOT add dependencies.
- If the code does not match the excerpts, STOP and report.

## Verification

- **Mechanical**: `npm run typecheck`, `npm run lint`, `npm test` — all pass (`WatchToggleButton.test.tsx` included).
- **Feel check**: `/styleguide` → Motion → "Watch morph", and a market row.
  - Toggle once: the glyph settles in roughly a third of a second with at most a hint of settle — no visible overshoot past 180°.
  - Click rapidly 5–6 times: the rotation reverses from wherever it is, never jumps back to 0° or 180° first.
  - Compare side by side with the List/Grid segment on the same page: both should feel like the same family.
  - Rendering panel → emulate `prefers-reduced-motion: reduce`: the glyph switches instantly.
- **Done when**: `MORPH_EASE` no longer exists in the repo and both `transition` props use `MORPH_SPRING`.
