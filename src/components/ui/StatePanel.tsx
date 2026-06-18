import type { PropsWithChildren } from 'react'
import { Button } from './Button'

interface StatePanelProps extends PropsWithChildren {
  title: string
  actionLabel?: string
  onAction?: () => void
}

export function StatePanel({
  title,
  children,
  actionLabel,
  onAction,
}: StatePanelProps) {
  return (
    <section className="rounded-2xl border border-ink-800 bg-ink-900 px-6 py-16 text-center shadow-panel">
      <span aria-hidden="true" className="mx-auto mb-6 grid size-12 place-items-center rounded-full border border-kii-400/25 bg-kii-950 font-mono text-kii-400">+</span>
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{children}</p>
      {actionLabel && onAction ? <Button className="mt-7" variant="primary" onClick={onAction}>{actionLabel}</Button> : null}
    </section>
  )
}
