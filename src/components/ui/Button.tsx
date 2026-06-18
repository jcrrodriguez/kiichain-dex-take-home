import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function Button({ className = '', variant = 'secondary', ...props }: ButtonProps) {
  const variants = {
    primary: 'border-kii-400 bg-kii-400 text-ink-950 hover:bg-kii-300',
    secondary: 'border-ink-700 bg-ink-800 text-white hover:border-kii-400/60',
    ghost: 'border-transparent bg-transparent text-muted hover:bg-ink-800 hover:text-white',
  }

  return (
    <button
      type="button"
      className={`inline-flex min-h-10 items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
