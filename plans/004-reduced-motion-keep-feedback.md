# 004 — Reduced motion: drop movement, keep color/opacity feedback

- **Status**: DONE
- **Commit**: 55cc155
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 1 file, 1 line

## Problem

The global reduced-motion rule sets every CSS transition to 0.01ms. That removes movement (good), but also removes **all** non-motion feedback — hover color shifts, border highlights, opacity fades. Reduced motion means fewer and gentler animations, not zero: color and opacity changes aid comprehension and do not trigger vestibular issues.

```css
/* src/index.css:40-48 — current */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Target

Instead of zeroing transition durations, restrict which properties may transition. Movement properties (`transform`, `translate`, `scale`, `rotate`, `top`, `width`, …) drop out and change instantly; color/opacity/shadow keep their authored duration and easing.

```css
/* target */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-property: color, background-color, border-color, opacity, box-shadow !important;
  }
}
```

Keyframe animations stay effectively disabled (they are almost always movement here). Framer Motion is unaffected by this rule; components already branch on `useReducedMotion()`.

## Repo conventions to follow

- This global rule is the repo's reduced-motion safety net (referenced in `DESIGN.md`: "Everything routes through `useReducedMotion` and the global `prefers-reduced-motion` media query"). Keep it global; change only the transition line.

## Steps

1. `src/index.css`: in the `@media (prefers-reduced-motion: reduce)` block, replace `transition-duration: 0.01ms !important;` with `transition-property: color, background-color, border-color, opacity, box-shadow !important;`. Leave the other three declarations as they are.

## Boundaries

- Do NOT change any component files.
- Do NOT remove the media query or the animation overrides.
- Note for the reviewer: `slot-text` (the "Live/Refreshing…" status) waits for a `transform` `transitionend`; with `transform` no longer transitioning it falls back to its built-in safety-net `setTimeout` (`node_modules/slot-text/dist/slotText.js:252`), so it still settles. Verify in the feel check below.
- If the block does not match the excerpt, STOP and report.

## Verification

- **Mechanical**: `npm run lint`, `npm test`, `npm run build` — all pass.
- **Feel check**: DevTools → Rendering → emulate `prefers-reduced-motion: reduce`, then on `/styleguide`:
  - Hover a secondary button: border color still fades to lime (not a hard swap).
  - Press any button: no scale movement.
  - Motion → "Live status" → Toggle several times: the text always ends up showing the correct label ("Live" / "Refreshing…") within ~1s, never stuck mid-roll.
  - Scroll on a mobile viewport: the nav hides/shows without sliding.
- **Done when**: no `transition-duration: 0.01ms` remains in `src/index.css` and the checks above hold.
