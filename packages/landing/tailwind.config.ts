import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: { DEFAULT: '#7c3aed', light: '#a78bfa', deep: '#4c1d95', soft: 'rgba(124, 58, 237, 0.20)', sm: 'rgba(124, 58, 237, 0.10)' },
        bg: { DEFAULT: '#0b0b12', deep: '#06060c', panel: '#11111e', elev: '#1a1a2e' },
        text: { DEFAULT: '#f0f0f5', dim: '#8b8ba3', mut: '#6b6b83' },
      },
      fontFamily: { sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'], mono: ['JetBrains Mono', 'Fira Code', 'monospace'] },
      boxShadow: { glow: '0 0 24px rgba(124, 58, 237, 0.4)', panel: '0 4px 24px rgba(0,0,0,0.5)', 'glow-sm': '0 0 12px rgba(124,58,237,0.3)' },
      animation: { 'glow-pulse': 'glow-pulse 1.4s ease-in-out infinite', 'fade-in': 'fade-in 0.3s ease', 'slide-up': 'slide-up 0.4s ease' },
      keyframes: {
        'glow-pulse': { '0%,100%': { boxShadow: '0 0 20px rgba(124,58,237,0.35)' }, '50%': { boxShadow: '0 0 36px rgba(124,58,237,0.6)' } },
        'fade-in': { from: { opacity: '0', transform: 'translateY(4px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'slide-up': { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
export default config;
