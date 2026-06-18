/* eslint-disable react-refresh/only-export-components */
import * as ToastPrimitive from '@radix-ui/react-toast'
import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'

interface ToastValue {
  notify: (message: string) => void
}

const ToastContext = createContext<ToastValue | null>(null)

export function ToastProvider({ children }: PropsWithChildren) {
  const [message, setMessage] = useState('')
  const [open, setOpen] = useState(false)
  const value = useMemo(
    () => ({
      notify: (nextMessage: string) => {
        setMessage(nextMessage)
        setOpen(true)
      },
    }),
    [],
  )

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}
        <ToastPrimitive.Root
          className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-xl border border-kii-400/30 bg-ink-800 px-5 py-4 text-sm text-white shadow-panel"
          duration={3000}
          open={open}
          onOpenChange={setOpen}
        >
          <ToastPrimitive.Title>{message}</ToastPrimitive.Title>
          <ToastPrimitive.Close aria-label="Dismiss notification" className="text-muted hover:text-white">
            ×
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
        <ToastPrimitive.Viewport className="fixed bottom-5 right-5 z-[60] m-0 grid w-[min(24rem,calc(100vw-2.5rem))] list-none gap-3 p-0" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastValue {
  const value = useContext(ToastContext)
  if (!value) throw new Error('useToast must be used inside ToastProvider')
  return value
}
