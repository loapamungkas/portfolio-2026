/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        accent: '#ff4d1f',
        'accent-2': '#1a4cff',
      },
      animation: {
        'scroll': 'scroll 30s linear infinite',
        'pulse-live': 'pulse-live 2s infinite',
      },
      keyframes: {
        scroll: {
          to: { transform: 'translateX(-50%)' },
        },
        'pulse-live': {
          '50%': { boxShadow: '0 0 0 8px rgba(34,197,94,0)' },
        },
      },
    },
  },
  plugins: [],
}
