import { readStorageItem, writeStorageItem } from '../../lib/storage'

export function getWatchlistKey(address: string): string {
  return `watchlist:${address.toLowerCase()}`
}

export function readWatchlist(key: string): string[] {
  try {
    const parsed: unknown = JSON.parse(readStorageItem(key) ?? '[]')
    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'string')) {
      return []
    }
    return [...new Set(parsed.map((symbol) => symbol.toUpperCase()))].sort()
  } catch {
    return []
  }
}

export function writeWatchlist(key: string, symbols: string[]): void {
  writeStorageItem(key, JSON.stringify(symbols))
}
