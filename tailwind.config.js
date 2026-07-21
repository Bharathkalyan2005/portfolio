/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        signal: {
          bg: '#0A0E12',
          surface: '#0D1218',
          cyan: '#7DF9FF',
          blue: '#4C7CF0',
          text: '#B8C4D9',
        },
        pulse: {
          bg: '#08090C',
          card: '#101218',
          pink: '#FF6B9D',
          purple: '#C471ED',
          cyan: '#12D8FA',
          text: '#A8ACB8',
        },
        ledger: {
          bg: '#F7F5F0',
          ink: '#1C1B19',
          terracotta: '#B14B2C',
          hoverBg: '#EFEBE2',
        }
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        sora: ['"Sora"', 'sans-serif'],
        fraunces: ['"Fraunces"', 'serif'],
        inter: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-33.333%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.15' },
          '50%': { opacity: '0.3' },
        }
      }
    },
  },
  plugins: [],
}
