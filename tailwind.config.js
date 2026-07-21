/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        yellow: '#FFD84D',
        cyan: '#6FE8E0',
        ink: '#111111',
        'light-green': '#A8F5A2',
        'soft-pink': '#FFB3D1',
      },
      fontFamily: {
        poppins: ['"Poppins"', 'sans-serif'],
        baloo: ['"Baloo 2"', 'sans-serif'],
        caveat: ['"Caveat"', 'cursive'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        'brutal': '6px 6px 0px #111111',
        'brutal-sm': '4px 4px 0px #111111',
        'brutal-lg': '8px 8px 0px #111111',
        'brutal-white': '6px 6px 0px #FFFFFF',
        'brutal-hover': '3px 3px 0px #111111',
        'brutal-yellow': '6px 6px 0px #FFD84D',
        'brutal-cyan': '6px 6px 0px #6FE8E0',
      },
      borderRadius: {
        'brutal': '10px',
        'brutal-sm': '8px',
        'brutal-lg': '12px',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'float': 'float 5s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        'wiggle': 'wiggle 2s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-33.333%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        }
      }
    },
  },
  plugins: [],
}
