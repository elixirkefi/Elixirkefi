/**
 * ELIXIR KEFI vibrant fruity theme.
 * Token names are kept from the previous theme for stability:
 * - `cream`  = soft vanilla cream (page backgrounds)
 * - `cocoa`  = deep raspberry / strawberry pink (primary brand, dark sections)
 * - `gold`   = mango amber (accents, highlights, buttons)
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFBF5',
          100: '#FFF3E4',
          200: '#FFE8D3',
          300: '#FFD8BC',
        },
        cocoa: {
          50: '#FDF2F6',
          100: '#FADCE8',
          400: '#F0699B',
          500: '#E14C86',
          600: '#C22E6C',
          700: '#96205A',
          800: '#6E1543',
          900: '#4C0D2E',
        },
        gold: {
          300: '#FFE0A3',
          400: '#FFC24D',
          500: '#FFA82E',
          600: '#C26E0A',
        },
        pistachio: {
          50: '#F3FAF0',
          100: '#E3F3DC',
          400: '#8CC873',
          500: '#63A94C',
          600: '#478236',
        },
        mint: {
          50: '#EFFBF7',
          100: '#D9F4EC',
          400: '#4FC4A4',
          500: '#2AA385',
          600: '#1D7A63',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Jost"', 'Avenir', 'Helvetica', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        marquee: 'marquee 30s linear infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
