import { Link } from 'react-router-dom'
import { formatUsd } from '../../lib/formatters'

interface RateRowProps {
  symbol: string
  usdRate?: number
  watched: boolean
  onToggle: (symbol: string) => void
}

export function RateRow({ symbol, usdRate, watched, onToggle }: RateRowProps) {
  return (
    <li>
      <Link to={`/token/${symbol}`}>{symbol}</Link>{' '}
      <strong>{usdRate === undefined ? 'Unavailable' : formatUsd(usdRate)}</strong>{' '}
      <button type="button" onClick={() => onToggle(symbol)}>
        {watched ? 'Remove' : 'Add'}
      </button>
    </li>
  )
}

