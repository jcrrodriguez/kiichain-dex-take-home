import { Component } from 'react'
import { SlotText } from 'slot-text/react'
import { formatUsd } from '../../lib/formatters'

interface RateValueProps {
  value?: number
  className?: string
}

interface RateValueState {
  value?: number
  direction: 'up' | 'down'
}

export class RateValue extends Component<RateValueProps, RateValueState> {
  state: RateValueState = {
    value: this.props.value,
    direction: 'up',
  }

  static getDerivedStateFromProps(
    props: RateValueProps,
    state: RateValueState,
  ): RateValueState | null {
    if (props.value === state.value) return null

    return {
      value: props.value,
      direction:
        props.value === undefined || state.value === undefined
          ? state.direction
          : props.value < state.value
            ? 'down'
            : 'up',
    }
  }

  render() {
    const {
      value,
      className = 'text-lg text-white sm:text-xl',
    } = this.props

    return (
      <SlotText
        className={`whitespace-nowrap font-mono font-medium tabular-nums ${className}`}
        options={{ direction: this.state.direction }}
        text={value === undefined ? 'Unavailable' : formatUsd(value)}
      />
    )
  }
}
