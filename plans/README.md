# Animation plans

Audit of the motion on `/styleguide` (and the shell around it), at commit `55cc155`. Each plan is self-contained and can be run by any agent.

| # | Plan | Severity | Status |
|---|---|---|---|
| 001 | [Watch toggle press feedback](001-watch-toggle-press-feedback.md) | HIGH | DONE |
| 002 | [Watch toggle morph → snap spring](002-watch-toggle-morph-spring.md) | HIGH | DONE |
| 003 | [Wallet dialog enter/exit](003-wallet-dialog-enter-exit.md) | MEDIUM | DONE |
| 004 | [Reduced motion keeps color/opacity](004-reduced-motion-keep-feedback.md) | MEDIUM | DONE |
| 005 | [Nav dock via transform, not `top`](005-nav-dock-transform.md) | MEDIUM | DONE |
| 006 | [Button press timing](006-button-press-timing.md) | LOW | DONE |
| 007 | [Remove StatePanel pulse](007-state-panel-remove-pulse.md) | LOW | DONE |
| 008 | [Motion tokens + styleguide docs](008-motion-tokens.md) | LOW | DONE |

## Recommended order

1. **001 → 002** (same file, `WatchToggleButton.tsx`; run sequentially, not in parallel).
2. **003, 004, 005, 006, 007** — independent of each other, any order or in parallel.
3. **008 last** — it renames values introduced by 001, 002, 005 and 006.

## Open question (owner, not executor)

Resolved: "+" → "−" is the intended morph; `DESIGN.md` updated.
