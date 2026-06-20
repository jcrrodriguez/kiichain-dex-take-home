import type { RatesResponse } from './types'

export function normalizeSymbol(value: string | undefined): string {
  return value?.trim().toUpperCase() ?? ''
}

export function selectRateSymbols(
  rates: RatesResponse,
  symbols: string[] = Object.keys(rates),
  filter = '',
): string[] {
  const query = normalizeSymbol(filter)
  const selected = query
    ? symbols.filter((symbol) => symbol.toUpperCase().includes(query))
    : symbols

  return [...selected].sort((left, right) => left.localeCompare(right))
}
