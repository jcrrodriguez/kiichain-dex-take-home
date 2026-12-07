# 006 — Tighten Button press timing and transitioned properties

- **Status**: DONE
- **Commit**: 55cc155 (`Button.tsx` had uncommitted edits — the hover-slide was removed and `duration-200` added; the excerpts below are the working-tree state)
- **Severity**: LOW
- **Category**: Easing & duration
- **Estimated scope**: 1 file, 2 lines

## Problem

`Button` uses Tailwind's bare `transition` (a broad property list) with the default curve `cubic-bezier(0.4, 0, 0.2, 1)`. The primary variant adds `duration-200`, so its `active:scale-[0.97]` press takes 200ms — above the 100–160ms press budget, making the main CTA feel slightly soft compared to secondary/ghost (150ms).

```tsx
// src/components/ui/Button.tsx:10-11 — current (primary variant)
primary:
  'rounded-full border-transparent bg-gradient-to-b from-kii-300 via-kii-400 to-kii-500 text-button text-ink-950 shadow-glow duration-200 hoverable:enabled:hover:brightness-105 hoverable:enabled:hover:shadow-[0_0_64px_0_rgba(213,253,105,0.6)] active:brightness-95',
```

```tsx
// src/components/ui/Button.tsx:24 — current
className={`inline-flex items-center justify-center border transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
```

## Target

- Explicit property list: `color, background-color, border-color, box-shadow, filter, opacity, transform`.
- **150ms** for every variant, strong ease-out `cubic-bezier(0.23, 1, 0.32, 1)`.
- Press scale stays `0.97`.

```tsx
// target line 24
className={`inline-flex items-center justify-center border transition-[color,background-color,border-color,box-shadow,filter,opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
```

## Repo conventions to follow

- Motion lives in inline Tailwind classes. Plan 008 later swaps the arbitrary easing for a named token.

## Steps

1. `src/components/ui/Button.tsx:11`: delete ` duration-200` from the primary variant string (keep everything else).
2. `src/components/ui/Button.tsx:24`: replace `transition active:scale-[0.97]` with `transition-[color,background-color,border-color,box-shadow,filter,opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]`.

## Boundaries

- Do NOT re-add the removed hover-slide markup.
- Do NOT change colors, glow values, sizes or variants.
- Do NOT add dependencies.
- If the code does not match the excerpts, STOP and report.

## Verification

- **Mechanical**: `npm run typecheck`, `npm run lint`, `npm test` — all pass.
- **Feel check**: `/styleguide` → Buttons.
  - Click Primary, Secondary, Ghost in quick succession: all three press with the same crisp timing.
  - Hover Primary (mouse): glow grows smoothly, not abruptly.
  - The large "Send" CTA presses without feeling mushy.
- **Done when**: `duration-200` and bare `transition ` no longer appear in `Button.tsx`.
