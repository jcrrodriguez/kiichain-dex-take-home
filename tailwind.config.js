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
        glow: '0 0 48px 0 rgba(213, 253, 105, 0.4)',
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant('hoverable', '@media (hover: hover) and (pointer: fine)')
    },
  ],
}
