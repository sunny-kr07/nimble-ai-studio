/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slateDeep: '#244B59',
        brandOrange: '#F16A24',
        brandBlack: '#080808',
        flashWhite: '#F5F5F2',
      },
      opacity: {
        6: '0.06',
        7: '0.07',
        8: '0.08',
        12: '0.12',
        14: '0.14',
        16: '0.16',
        18: '0.18',
        22: '0.22',
        24: '0.24',
        48: '0.48',
        68: '0.68',
        72: '0.72',
        74: '0.74',
        76: '0.76',
        78: '0.78',
        82: '0.82',
        88: '0.88',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(8, 8, 8, 0.08)',
        elevated: '0 24px 60px -15px rgba(36, 75, 89, 0.14)',
        glowOrange: '0 16px 40px -10px rgba(241, 106, 36, 0.35)',
      },
    },
  },
  plugins: [],
};
