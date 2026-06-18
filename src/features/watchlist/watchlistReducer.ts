export type WatchlistAction =
  | { type: 'add'; symbol: string }
  | { type: 'remove'; symbol: string }
  | { type: 'hydrate'; symbols: string[] }

export function watchlistReducer(state: string[], action: WatchlistAction): string[] {
  if (action.type === 'hydrate') return [...new Set(action.symbols)].sort()
  if (action.type === 'add') return [...new Set([...state, action.symbol])].sort()
  return state.filter((symbol) => symbol !== action.symbol)
}

