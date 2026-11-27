import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#fb923c', // naranja de stats-user (orange-400)
        surface: '#2b2b2b',
        'surface-2': '#4b4b4b',
        ink: '#0f0f0f',
      },
    },
  },
  plugins: [],
}

export default config
