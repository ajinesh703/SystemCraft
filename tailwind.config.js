/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sc: {
          bg: 'var(--sc-bg)',
          sidebar: 'var(--sc-sidebar)',
          card: 'var(--sc-card)',
          border: 'var(--sc-border)',
          primary: '#6366F1',
          accent: '#06B6D4',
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
