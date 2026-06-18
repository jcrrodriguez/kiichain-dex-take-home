import type { RatesResponse } from './types'

export function hasBackgroundError(isError: boolean, data: RatesResponse | undefined): boolean {
  return isError && data !== undefined
}

