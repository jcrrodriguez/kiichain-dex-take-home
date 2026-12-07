import type { PropsWithChildren, ReactNode } from 'react'

interface StyleguideSectionProps extends PropsWithChildren {
  title: string
  meta?: ReactNode
  className?: string
}

export function StyleguideSection({ title, meta, className = '', children }: StyleguideSectionProps) {
  return (
    <section className={`flex flex-col overflow-hidden rounded-3xl bg-ink-900 p-5 ${className}`}>
      <div className="flex items-baseline justify-between gap-3 text-xs font-semibold text-muted">
        <h2>{title}</h2>
        {meta ? <span className="truncate font-mono font-normal">{meta}</span> : null}
      </div>
      <div className="mt-3 grid min-h-0 flex-1 place-items-center">{children}</div>
    </section>
  )
}
