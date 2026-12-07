export interface ColorSwatch {
  name: string
  hex: string
  className: string
}

export interface ColorCard {
  label: string
  hex: string
  className: string
  ramp: ColorSwatch[]
}

export const COLOR_CARDS: ColorCard[] = [
  {
    label: 'Accent',
    hex: '#d5fd69',
    className: 'bg-kii-400 text-ink-950',
    ramp: [
      { name: 'kii-950', hex: '#16210a', className: 'bg-kii-950' },
      { name: 'kii-500', hex: '#b9e84a', className: 'bg-kii-500' },
      { name: 'kii-400', hex: '#d5fd69', className: 'bg-kii-400' },
      { name: 'kii-300', hex: '#e4ff9e', className: 'bg-kii-300' },
    ],
  },
  {
    label: 'Surface',
    hex: '#161616',
    className: 'bg-ink-900 text-white',
    ramp: [
      { name: 'ink-950', hex: '#000000', className: 'bg-ink-950' },
      { name: 'ink-900', hex: '#161616', className: 'bg-ink-900' },
      { name: 'ink-850', hex: '#1f1f1f', className: 'bg-ink-850' },
      { name: 'ink-800', hex: '#262626', className: 'bg-ink-800' },
      { name: 'ink-700', hex: '#333333', className: 'bg-ink-700' },
      { name: 'muted', hex: '#9ca3af', className: 'bg-muted' },
      { name: 'white', hex: '#ffffff', className: 'bg-white' },
    ],
  },
  {
    label: 'Status',
    hex: '3 tones',
    className: 'bg-ink-850 text-white',
    ramp: [
      { name: 'positive', hex: '#75e6a4', className: 'bg-positive' },
      { name: 'warning', hex: '#f4cf71', className: 'bg-warning' },
      { name: 'danger', hex: '#ff8b8b', className: 'bg-danger' },
    ],
  },
]

export const TYPE_CARDS = [
  { label: 'Display', meta: 'Geist Sans · 600', className: 'font-sans font-semibold text-white' },
  { label: 'Body', meta: 'Geist Sans · 400', className: 'font-sans text-muted' },
  { label: 'Data', meta: 'Geist Mono · tabular', className: 'font-mono text-kii-400' },
]

export const RADIUS_TOKENS = [
  { name: 'full', usage: 'pill · icon', className: 'h-10 w-20 rounded-full' },
  { name: 'xl', usage: 'control', className: 'h-12 w-20 rounded-xl' },
  { name: '3xl', usage: 'card · dialog', className: 'h-20 w-24 rounded-3xl' },
]

export const MOTION_TOKENS = [
  { name: 'ease-out-strong', value: 'cubic-bezier(0.23, 1, 0.32, 1)' },
  { name: 'ease-in-out-strong', value: 'cubic-bezier(0.77, 0, 0.175, 1)' },
  { name: 'SNAP_SPRING', value: 'spring 0.35s · bounce 0.15' },
  { name: 'press', value: '150ms · scale 0.97' },
]
