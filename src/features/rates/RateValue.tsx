import { motion, useReducedMotion } from 'framer-motion'
import { formatUsd } from '../../lib/formatters'

interface RateValueProps {
  value?: number
}

export function RateValue({ value }: RateValueProps) {
  const reduceMotion = useReducedMotion()
  const label = value === undefined ? 'Unavailable' : formatUsd(value)

  return (
    <motion.strong
      key={label}
      className="font-mono text-xl font-medium tabular-nums text-white"
      initial={reduceMotion ? false : { opacity: 0.45, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
    >
      {label}
    </motion.strong>
  )
}

