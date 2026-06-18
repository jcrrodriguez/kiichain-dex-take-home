export function getWatchlistKey(address: string): string {
  return `watchlist:${address.toLowerCase()}`
}

export function readWatchlist(key: string): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'string')) {
      return []
    }
    return [...new Set(parsed.map((symbol) => symbol.toUpperCase()))].sort()
  } catch {
    return []
  }
}

export function writeWatchlist(key: string, symbols: string[]): void {
  localStorage.setItem(key, JSON.stringify(symbols))
}

