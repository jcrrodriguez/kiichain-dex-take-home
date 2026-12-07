# 007 — Remove the infinite pulse from StatePanel

- **Status**: DONE
- **Commit**: 55cc155
- **Severity**: LOW
- **Category**: Purpose & frequency
- **Estimated scope**: 1 file, 2 lines

## Problem

`StatePanel` (used for error, empty-watchlist and recoverable states; shown on `/styleguide` → States & feedback) runs two infinite, in-phase `animate-pulse` loops on its decorative rings. A pulse conventionally means "loading / something is happening", which misleads on a static error or empty state, and the perpetual motion competes with the copy and the action the panel exists to surface. There is no purpose this motion serves.

```tsx
// src/components/ui/StatePanel.tsx:26-27 — current
<span className="absolute inset-0 rounded-full border border-ink-700 motion-safe:animate-pulse" />
<span className="absolute inset-2 rounded-full border border-kii-400/30 motion-safe:animate-pulse" />
```

## Target

Static rings — delete the animation class, keep the rings themselves.

```tsx
// target
<span className="absolute inset-0 rounded-full border border-ink-700" />
<span className="absolute inset-2 rounded-full border border-kii-400/30" />
```

## Repo conventions to follow

- Loading states in this repo use `src/components/ui/Skeleton.tsx`; StatePanel is for settled states and should be still.

## Steps

1. `src/components/ui/StatePanel.tsx:26`: remove ` motion-safe:animate-pulse`.
2. `src/components/ui/StatePanel.tsx:27`: remove ` motion-safe:animate-pulse`.

## Boundaries

- Do NOT remove the ring `<span>`s or change their borders/insets.
- Do NOT touch callers of `StatePanel`.
- If the code does not match the excerpts, STOP and report.

## Verification

- **Mechanical**: `npm test` (includes `StatePanel.test.tsx`), `npm run lint` — pass.
- **Feel check**: `/styleguide` → States & feedback, and the empty watchlist page: the icon rings are still, and the eye goes to the title and "Try again" button.
- **Done when**: `animate-pulse` no longer appears in `StatePanel.tsx`.
