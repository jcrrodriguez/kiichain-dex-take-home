/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#090b0a',
          900: '#0e110f',
          850: '#131714',
          800: '#1a1f1b',
          700: '#293029',
        },
        kii: {
          300: '#d8ff73',
          400: '#c6f45d',
          500: '#aee638',
          950: '#19220b',
        },
        muted: '#929b93',
        positive: '#75e6a4',
        danger: '#ff8b8b',
        warning: '#f4cf71',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 24px 80px rgba(0, 0, 0, 0.28)',
        focus: '0 0 0 3px rgba(198, 244, 93, 0.24)',
      },
    },
  },
  plugins: [],
}
