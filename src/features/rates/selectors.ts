export function normalizeSymbol(value: string | undefined): string {
  return value?.trim().toUpperCase() ?? ''
}

