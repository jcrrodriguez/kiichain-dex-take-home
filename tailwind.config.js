/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#000000',
          900: '#161616',
          850: '#1f1f1f',
          800: '#262626',
          700: '#333333',
        },
        kii: {
          300: '#e4ff9e',
          400: '#d5fd69',
          500: '#b9e84a',
          950: '#16210a',
        },
        muted: '#9ca3af',
        positive: '#75e6a4',
        danger: '#ff8b8b',
        warning: '#f4cf71',
      },
      fontFamily: {
        sans: ['"Geist Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 24px 80px rgba(0, 0, 0, 0.28)',
        focus: '0 0 0 3px rgba(213, 253, 105, 0.24)',
        glow: '0 0 24px 0 rgba(213, 253, 105, 0.2)',
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      keyframes: {
        'dialog-in': { from: { opacity: '0', scale: '0.96' }, to: { opacity: '1', scale: '1' } },
        'dialog-out': { from: { opacity: '1', scale: '1' }, to: { opacity: '0', scale: '0.96' } },
        'overlay-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'overlay-out': { from: { opacity: '1' }, to: { opacity: '0' } },
      },
      animation: {
        'dialog-in': 'dialog-in 200ms cubic-bezier(0.23, 1, 0.32, 1)',
        'dialog-out': 'dialog-out 150ms cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'overlay-in': 'overlay-in 200ms cubic-bezier(0.23, 1, 0.32, 1)',
        'overlay-out': 'overlay-out 150ms cubic-bezier(0.23, 1, 0.32, 1) forwards',
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant('hoverable', '@media (hover: hover) and (pointer: fine)')
    },
  ],
}
