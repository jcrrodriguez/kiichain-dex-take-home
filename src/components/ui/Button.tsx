import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
}

export function Button({ className = '', variant = 'secondary', size = 'md', children, ...props }: ButtonProps) {
  const variants = {
    primary:
      'group relative overflow-hidden rounded-full border-transparent bg-gradient-to-b from-kii-300 via-kii-400 to-kii-500 text-button text-ink-950 shadow-glow hover:brightness-105 active:brightness-95',
    secondary: 'rounded-xl border-ink-700 bg-ink-800 text-button text-white hover:border-kii-400/60',
    ghost: 'rounded-xl border-transparent bg-transparent text-button text-muted hover:bg-ink-800 hover:text-white',
  }

  const sizes = {
    md: 'min-h-10 gap-2 px-4 py-2 text-sm',
    lg: 'min-h-14 gap-3 px-8 py-3 text-base',
  }

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center border transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {variant === 'primary' ? (
        <>
          <span className="relative z-10 flex items-center justify-center gap-2">
            <span className="inline-block transition-all duration-300 hoverable:group-hover:translate-x-3 hoverable:group-hover:opacity-0">
              {children}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 z-10 flex translate-x-3 items-center justify-center gap-2 opacity-0 transition-all duration-300 hoverable:group-hover:translate-x-0 hoverable:group-hover:opacity-100"
          >
            <span>{children}</span>
            <ArrowRightIcon className="size-4" />
          </span>
        </>
      ) : (
        children
      )}
    </button>
  )
}

export function ArrowRightIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="M5 12h14m-6-7 7 7-7 7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
    </svg>
  )
}
