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
    <section>
      <h2>{title}</h2>
      <p>{children}</p>
      {actionLabel && onAction ? <Button onClick={onAction}>{actionLabel}</Button> : null}
    </section>
  )
}

