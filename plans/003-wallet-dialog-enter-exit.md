# 003 — Give the wallet dialog an enter/exit transition

- **Status**: DONE
- **Commit**: 55cc155 (`WalletDialog.tsx` had uncommitted edits — copy, close button, error message — none affect this plan)
- **Severity**: MEDIUM
- **Category**: Missed opportunities / Physicality & origin
- **Estimated scope**: 2 files, ~20 lines

## Problem

The Radix wallet dialog (opened from the header "Connect" button and from `/styleguide` → "Open wallet dialog") mounts and unmounts with no motion. Overlay and panel teleport in and out, which reads as jarring for an occasional, modal-level change — exactly where a standard animation belongs.

```tsx
// src/features/wallet/WalletDialog.tsx:27-31 — current
<Dialog.Overlay className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" />
<Dialog.Content
  aria-describedby="connect-description"
  className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,28rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-ink-700 bg-ink-900 shadow-panel"
>
```

## Target

- **Content enter**: `opacity 0 → 1`, `scale 0.96 → 1`, **200ms**, `cubic-bezier(0.23, 1, 0.32, 1)`.
- **Content exit**: `opacity 1 → 0`, `scale 1 → 0.96`, **150ms**, `cubic-bezier(0.23, 1, 0.32, 1)`.
- **Overlay**: opacity fade, 200ms in / 150ms out, same curve.
- Origin: center (modals are centered — `transform-origin: center` is correct, leave it).
- **Critical**: animate the standalone CSS `scale` property, NOT `transform`. The content is positioned with Tailwind's `-translate-x-1/2 -translate-y-1/2`, which sets `transform`; a keyframe that animates `transform` would wipe the centering and make the dialog jump to the bottom-right during the animation. `scale` composes with `transform` independently.
- Radix waits for the `data-state="closed"` animation to finish before unmounting, so keyframes (not transitions) are the right tool here. A modal is not triggered rapidly, so keyframe non-interruptibility is acceptable.

```js
// tailwind.config.js — target additions inside theme.extend
keyframes: {
  'dialog-in': { from: { opacity: '0', scale: '0.96' }, to: { opacity: '1', scale: '1' } },
  'dialog-out': { from: { opacity: '1', scale: '1' }, to: { opacity: '0', scale: '0.96' } },
  'overlay-in': { from: { opacity: '0' }, to: { opacity: '1' } },
  'overlay-out': { from: { opacity: '1' }, to: { opacity: '0' } },
},
animation: {
  'dialog-in': 'dialog-in 200ms cubic-bezier(0.23, 1, 0.32, 1)',
  'dialog-out': 'dialog-out 150ms cubic-bezier(0.23, 1, 0.32, 1) forwards',
  'overlay-in': 'overlay-in 200ms cubic-bezier(0.23, 1, 0.32, 1)',
  'overlay-out': 'overlay-out 150ms cubic-bezier(0.23, 1, 0.32, 1) forwards',
},
```

## Repo conventions to follow

- Theme extensions live in `tailwind.config.js` under `theme.extend` (see `boxShadow` there as the exemplar). Tailwind is 3.4.19, so `data-[state=open]:` arbitrary variants are supported.
- Motion classes are inline in `className`.

## Steps

1. `tailwind.config.js`: inside `theme.extend`, after `boxShadow`, add the `keyframes` and `animation` blocks exactly as in Target.
2. `src/features/wallet/WalletDialog.tsx:27`: append `data-[state=open]:animate-overlay-in data-[state=closed]:animate-overlay-out` to the `Dialog.Overlay` className.
3. `src/features/wallet/WalletDialog.tsx:30`: append `data-[state=open]:animate-dialog-in data-[state=closed]:animate-dialog-out` to the `Dialog.Content` className.

## Boundaries

- Do NOT touch `src/components/ui/Dialog.tsx`, wallet logic, copy, or layout classes.
- Do NOT use `transform`, `translate` or `x`/`y` in the keyframes.
- Do NOT add dependencies (no `tailwindcss-animate`).
- If the code does not match the excerpts, STOP and report.

## Verification

- **Mechanical**: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` — all pass.
- **Feel check**: `/styleguide` → States & feedback → "Open wallet dialog".
  - Opening: the panel fades and grows slightly in place, perfectly centered the whole time (no jump or slide from a corner).
  - Closing (✕, Esc, overlay click): it shrinks and fades out quickly; the overlay fades too, nothing pops.
  - DevTools Animations panel at 10%: confirm the panel never leaves the center during the animation.
  - Rendering panel → `prefers-reduced-motion: reduce`: the dialog appears/disappears effectively instantly and focus still moves into it.
  - Keyboard: open with Enter, close with Esc — focus returns to the trigger.
- **Done when**: both open and close animate, the dialog stays centered throughout, and all checks pass.
