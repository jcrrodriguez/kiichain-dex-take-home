interface SkeletonProps {
  rows?: number
}

export function Skeleton({ rows = 6 }: SkeletonProps) {
  return (
    <div aria-busy="true" aria-label="Loading rates" className="overflow-hidden rounded-3xl border border-ink-800 bg-ink-900" role="status">
      <span className="sr-only">Loading live rates</span>
      {Array.from({ length: rows }, (_, index) => (
        <div className="grid grid-cols-[1fr_7rem] gap-4 border-b border-ink-800 px-4 py-6 last:border-0 sm:grid-cols-[1fr_8rem_5rem] sm:gap-5 sm:px-6" key={index}>
          <div className="space-y-2">
            <div className="h-4 w-16 animate-pulse rounded bg-ink-700" />
            <div className="h-3 w-28 animate-pulse rounded bg-ink-800" />
          </div>
          <div className="h-6 animate-pulse rounded bg-ink-700" />
          <div className="col-span-2 h-10 animate-pulse rounded-xl bg-ink-800 sm:col-span-1" />
        </div>
      ))}
    </div>
  )
}
