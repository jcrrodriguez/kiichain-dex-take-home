import type { PropsWithChildren } from 'react'

interface RefreshWarningProps extends PropsWithChildren {
  actionLabel?: string
  onAction?: () => void
}

export function RefreshWarning({
  children,
  actionLabel,
  onAction,
}: RefreshWarningProps) {
  const hasAction = Boolean(actionLabel && onAction)

  return (
    <div
      className={`mb-6 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning ${
        hasAction ? 'flex items-center justify-between gap-4' : ''
      }`}
      role="status"
    >
      <span>{children}</span>
      {hasAction ? (
        <button
          className="font-semibold underline underline-offset-4"
          onClick={onAction}
          type="button"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}
