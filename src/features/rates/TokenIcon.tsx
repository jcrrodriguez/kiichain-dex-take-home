import { useState } from 'react'
import { NATIVE_SYMBOL } from '../../lib/constants'

const PALETTE = ['#3a2e12', '#142a1f', '#1c2440', '#34163a', '#1d3636', '#3a1e1e', '#2a2a40']

function hashSymbol(symbol: string): number {
  let hash = 0
  for (let index = 0; index < symbol.length; index += 1) {
    hash = (hash << 5) - hash + symbol.charCodeAt(index)
    hash |= 0
  }
  return Math.abs(hash)
}

interface TokenIconProps {
  symbol: string
  size?: 'sm' | 'lg'
}

export function TokenIcon({ symbol, size = 'sm' }: TokenIconProps) {
  const isNative = symbol === NATIVE_SYMBOL
  const [imageFailed, setImageFailed] = useState(false)
  const boxSize = size === 'lg' ? 'size-14' : 'size-8'

  if (!isNative && !imageFailed) {
    return (
      <img
        alt=""
        aria-hidden="true"
        className={`shrink-0 rounded-full bg-ink-800 object-contain p-1 ${boxSize}`}
        src={`/token-icons/${symbol.toLowerCase()}.svg`}
        onError={() => setImageFailed(true)}
      />
    )
  }

  if (isNative) {
    return (
      <span
        aria-hidden="true"
        className={`grid shrink-0 place-items-center rounded-full font-mono font-bold ${boxSize} ${size === 'lg' ? 'text-xl' : 'text-xs'}`}
        style={{ backgroundColor: '#d5fd69', color: '#000000' }}
      >
        {symbol.slice(0, 1)}
      </span>
    )
  }

  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-mono font-medium text-white ${boxSize} ${size === 'lg' ? 'text-2xl' : 'text-sm'}`}
      style={{ backgroundColor: PALETTE[hashSymbol(symbol) % PALETTE.length] }}
    >
      {symbol.slice(0, 1)}
    </span>
  )
}
