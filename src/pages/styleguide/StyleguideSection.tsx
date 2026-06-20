import type { PropsWithChildren } from 'react'

interface StyleguideSectionProps extends PropsWithChildren {
  title: string
  description?: string
}

export function StyleguideSection({
  title,
  description,
  children,
}: StyleguideSectionProps) {
  return (
    <section>
      <h2 className="text-label text-kii-400">{title}</h2>
      {description ? <p className="mt-2 max-w-3xl text-sm text-muted">{description}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  )
}
