import { useSyncExternalStore } from 'react'
import type { RatesResponse, SessionPoint } from './types'

const MAX_SESSION_POINTS = 60
const EMPTY_HISTORY: SessionPoint[] = []

type SessionHistory = Record<string, SessionPoint[]>

let history: SessionHistory = {}
let lastUpdatedAt: number | null = null
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return history
}

export function recordRatesSnapshot(
  rates: RatesResponse,
  updatedAt: number,
): void {
  if (updatedAt === lastUpdatedAt) return

  lastUpdatedAt = updatedAt
  const next = { ...history }

  for (const [symbol, price] of Object.entries(rates)) {
    next[symbol] = [
      ...(history[symbol] ?? []),
      { t: updatedAt, price },
    ].slice(-MAX_SESSION_POINTS)
  }

  history = next
  listeners.forEach((listener) => listener())
}

export function useSessionHistory(symbol: string): SessionPoint[] {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  return snapshot[symbol] ?? EMPTY_HISTORY
}
