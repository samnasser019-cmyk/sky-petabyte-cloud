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
        brand: {
          navy: {
            950: '#030816',
            900: '#061025',
            850: '#0a1631',
            800: '#0e1f42',
            700: '#172d5c',
            600: '#234180',
          },
          solar: {
            DEFAULT: '#ff7a00',
            50: '#fff7ed',
            100: '#ffedd5',
            200: '#fed7aa',
            300: '#fdba74',
            400: '#fb923c',
            500: '#ff7a00',
            600: '#ea580c',
            700: '#c2410c',
            glow: 'rgba(255, 122, 0, 0.4)',
          },
          cyan: {
            DEFAULT: '#00f0ff',
            300: '#67e8f9',
            400: '#22d3ee',
            500: '#00f0ff',
            600: '#0891b2',
            glow: 'rgba(0, 240, 255, 0.35)',
          }
        }
      },
      fontFamily: {
        sans: ['Cairo', 'Tajawal', 'Segoe UI', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2.5s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(255, 122, 0, 0.2)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 122, 0, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
