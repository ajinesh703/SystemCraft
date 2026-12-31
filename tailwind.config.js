/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        indigo: {
          400: '#d8c598',
          500: '#c6ae79',
          600: '#c6ae79',
          700: '#a8905b',
        },
        sc: {
          bg: 'var(--sc-bg)',
          sidebar: 'var(--sc-sidebar)',
          card: 'var(--sc-card)',
          border: 'var(--sc-border)',
          primary: '#c6ae79',
          accent: '#c6ae79',
          text: 'var(--sc-text)',
          muted: 'var(--sc-muted)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
