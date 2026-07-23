/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: { DEFAULT: '#7c3aed', light: '#a78bfa', deep: '#4c1d95', soft: 'rgba(124, 58, 237, 0.20)', sm: 'rgba(124, 58, 237, 0.10)' },
        bg: { DEFAULT: '#0b0b12', deep: '#06060c', panel: '#11111e', elev: '#1a1a2e' },
        text: { DEFAULT: '#f0f0f5', dim: '#8b8ba3', mut: '#6b6b83' },
      },
      fontFamily: { sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'], mono: ['JetBrains Mono', 'Fira Code', 'monospace'] },
      boxShadow: { glow: '0 0 24px rgba(124, 58, 237, 0.4)', panel: '0 4px 24px rgba(0,0,0,0.5)' },
    },
  },
  plugins: [],
};
