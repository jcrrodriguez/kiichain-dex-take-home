import { queryOptions, useQuery } from '@tanstack/react-query'
import { RATES_ENDPOINT, RATES_REFETCH_INTERVAL } from '../../lib/constants'
import { recordRatesSnapshot } from './sessionHistoryStore'
import type { RatesResponse } from './types'

export function parseRatesResponse(value: unknown): RatesResponse {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('Invalid rates response')
  }

  // The live API sends rates as decimal strings ("86890.72…"); plain numbers are accepted too.
  const entries = Object.entries(value).map(([symbol, rate]) => [
    symbol,
    typeof rate === 'string' && rate.trim() !== '' ? Number(rate) : rate,
  ])
  if (
    entries.some(
      ([symbol, rate]) =>
        symbol.length === 0 || typeof rate !== 'number' || !Number.isFinite(rate),
    )
  ) {
    throw new Error('Invalid rates response')
  }

  return Object.fromEntries(entries)
}

async function fetchRates(): Promise<RatesResponse> {
  const response = await fetch(RATES_ENDPOINT)

  if (!response.ok) {
    throw new Error(`Rates request failed (${response.status})`)
  }

  const rates = parseRatesResponse(await response.json())
  recordRatesSnapshot(rates, Date.now())
  return rates
}

export const ratesQueryOptions = queryOptions({
  queryKey: ['rates'],
  queryFn: fetchRates,
  refetchInterval: RATES_REFETCH_INTERVAL,
  refetchIntervalInBackground: false,
})

export function useRates() {
  return useQuery(ratesQueryOptions)
}
