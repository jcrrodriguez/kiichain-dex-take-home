# 001 — Make the watch toggle press feedback transition instead of snap

- **Status**: DONE
- **Commit**: 55cc155 (working tree had uncommitted edits in other files; this file was clean)
- **Severity**: HIGH
- **Category**: Physicality & origin / Interruptibility
- **Estimated scope**: 1 file, 1 line

## Problem

The watch toggle (rendered in every market row and on `/styleguide` → Motion → "Watch morph") scales to 0.90 on press, but its transition only covers colors. `transform` is not in the transitioned properties, so the press scale **teleports** in and out. 0.90 is also far stronger than the 0.95–0.98 press range — the button visibly shrinks instead of feeling pressed. Color changes run at 300ms, which is slow for a hover/state color.

```tsx
// src/features/watchlist/WatchToggleButton.tsx:27 — current
className={`inline-flex shrink-0 items-center justify-center rounded-full border transition-colors duration-300 active:scale-90 ${dims.button} ${watched ? 'border-kii-400/40 bg-kii-950 text-kii-300' : 'border-ink-700 text-muted hover:border-kii-400/50 hover:text-white'} ${className}`}
```

## Target

- Transitioned properties: `color`, `background-color`, `border-color`, `transform`.
- Duration: **150ms** (press feedback budget is 100–160ms).
- Easing: strong ease-out `cubic-bezier(0.23, 1, 0.32, 1)`.
- Press scale: **0.97**.

```tsx
// target (only the motion classes change)
className={`inline-flex shrink-0 items-center justify-center rounded-full border transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${dims.button} ${watched ? 'border-kii-400/40 bg-kii-950 text-kii-300' : 'border-ink-700 text-muted hover:border-kii-400/50 hover:text-white'} ${className}`}
```

## Repo conventions to follow

- Motion is written as Tailwind utility classes inline in `className` template strings.
- Exemplar for press scale: `src/components/ui/Button.tsx:24` uses `active:scale-[0.97]`.
- Arbitrary easing values are fine for now; plan 008 later replaces `ease-[cubic-bezier(0.23,1,0.32,1)]` with a named token.

## Steps

1. In `src/features/watchlist/WatchToggleButton.tsx:27`, replace `transition-colors duration-300 active:scale-90` with `transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]`. Change nothing else on that line.

## Boundaries

- Do NOT touch the `motion.span` glyph animation (lines 32–44) — that is plan 002.
- Do NOT change colors, sizes, ARIA attributes or markup.
- Do NOT add dependencies.
- If line 27 does not match the "current" excerpt, STOP and report.

## Verification

- **Mechanical**: `npm run typecheck`, `npm run lint`, `npm test` — all pass.
- **Feel check**: `npm run dev`, open `/styleguide` → Motion → "Watch morph", and the market list.
  - Press and hold: the button eases down slightly (no jump); release eases back.
  - DevTools → Animations panel at 10%: the scale change is a smooth curve, not a single-frame step.
  - Hover the unwatched state: border/text color shift feels immediate, not laggy.
- **Done when**: line 27 contains `active:scale-[0.97]` and `transform` in the transition list; no `active:scale-90` or `duration-300` remains in the file.
