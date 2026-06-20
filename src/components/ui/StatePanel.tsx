import type { PropsWithChildren, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from './Button'

interface StatePanelProps extends PropsWithChildren {
  title: string
  icon?: ReactNode
  actionLabel?: string
  onAction?: () => void
  secondaryActionLabel?: string
  secondaryActionTo?: string
}

export function StatePanel({
  title,
  children,
  icon = '+',
  actionLabel,
  onAction,
  secondaryActionLabel,
  secondaryActionTo,
}: StatePanelProps) {
  return (
    <section className="rounded-3xl border border-ink-800 bg-ink-900 px-6 py-16 text-center shadow-panel">
      <div aria-hidden="true" className="relative mx-auto mb-6 grid size-16 place-items-center">
        <span className="absolute inset-0 rounded-full border border-ink-700 motion-safe:animate-pulse" />
        <span className="absolute inset-2 rounded-full border border-kii-400/30 motion-safe:animate-pulse" />
        <span className="grid size-12 place-items-center rounded-full border border-kii-400/25 bg-kii-950 font-mono text-kii-400">
          {icon}
        </span>
      </div>
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{children}</p>
      {actionLabel && onAction ? (
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
          {secondaryActionLabel && secondaryActionTo ? (
            <Link
              className="inline-flex min-h-10 items-center justify-center rounded-xl border border-ink-700 px-4 py-2 text-sm text-button text-white transition-colors hover:border-kii-400/60"
              to={secondaryActionTo}
            >
              {secondaryActionLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
