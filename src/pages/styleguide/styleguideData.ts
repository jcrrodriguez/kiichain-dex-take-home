export interface ColorSwatch {
  name: string
  hex: string
  className: string
}

export interface ColorGroup {
  label: string
  swatches: ColorSwatch[]
}

export const COLOR_GROUPS: ColorGroup[] = [
  {
    label: 'Ink — surfaces',
    swatches: [
      { name: 'ink-950', hex: '#000000', className: 'bg-ink-950' },
      { name: 'ink-900', hex: '#161616', className: 'bg-ink-900' },
      { name: 'ink-850', hex: '#1f1f1f', className: 'bg-ink-850' },
      { name: 'ink-800', hex: '#262626', className: 'bg-ink-800' },
      { name: 'ink-700', hex: '#333333', className: 'bg-ink-700' },
    ],
  },
  {
    label: 'Kii — accent',
    swatches: [
      { name: 'kii-300', hex: '#e4ff9e', className: 'bg-kii-300' },
      { name: 'kii-400', hex: '#d5fd69', className: 'bg-kii-400' },
      { name: 'kii-500', hex: '#b9e84a', className: 'bg-kii-500' },
      { name: 'kii-950', hex: '#16210a', className: 'bg-kii-950' },
    ],
  },
  {
    label: 'Status',
    swatches: [
      { name: 'muted', hex: '#9ca3af', className: 'bg-muted' },
      { name: 'positive', hex: '#75e6a4', className: 'bg-positive' },
      { name: 'danger', hex: '#ff8b8b', className: 'bg-danger' },
      { name: 'warning', hex: '#f4cf71', className: 'bg-warning' },
    ],
  },
]

export const RADIUS_SAMPLES = [
  {
    name: 'Pills & CTAs',
    className: 'rounded-full',
    usage: 'Primary actions, navigation and segmented controls',
  },
  {
    name: 'Cards',
    className: 'rounded-3xl',
    usage: 'Panels, data containers and dialogs',
  },
  {
    name: 'Controls',
    className: 'rounded-xl',
    usage: 'Secondary actions, fields and compact surfaces',
  },
  {
    name: 'Icons',
    className: 'rounded-full',
    usage: 'Token marks and circular action buttons',
  },
]
