export function formatUsd(value: number): string {
  const maximumFractionDigits = value >= 1 ? 2 : value >= 0.01 ? 5 : 8
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value >= 1 ? 2 : 2,
    maximumFractionDigits,
  }).format(value)
}

export function formatUpdatedAt(timestamp: number): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  }).format(timestamp)
}

export function formatAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`
}

