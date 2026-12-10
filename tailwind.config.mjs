/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0c',
        panel: '#111116',
        line: '#23232b',
        muted: '#8b8b98',
        term: {
          green: '#7ee787',
          cyan: '#79c0ff',
          purple: '#d2a8ff',
          amber: '#ffa657',
          red: '#ff7b72',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};