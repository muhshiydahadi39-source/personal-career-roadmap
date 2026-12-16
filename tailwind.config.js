/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        space: {
          950: '#050816',
          900: '#090f24',
          800: '#0f1735',
          700: '#16214a',
        },
        electric: {
          DEFAULT: '#2c67ed',
          400: '#5b8ef7',
          500: '#2c67ed',
          600: '#1d4ed8',
          glow: '#38bdf8',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 25px rgba(44, 103, 237, 0.35), 0 0 60px rgba(44, 103, 237, 0.12)',
        'neon-strong': '0 0 30px rgba(44, 103, 237, 0.55), 0 0 80px rgba(56, 189, 248, 0.25)',
      },
      animation: {
        'spin-slow': 'spin 32s linear infinite',
        'spin-reverse-slow': 'spin 24s linear infinite reverse',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.04)' },
        },
      },
    },
  },
  plugins: [],
};
