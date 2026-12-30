/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#050506',
          900: '#0a0a0c',
          850: '#0f0f12',
          800: '#141418',
          700: '#1c1c22',
          600: '#26262e',
          500: '#3a3a44',
        },
        silver: {
          300: '#d8d8de',
          400: '#b9b9c2',
          500: '#9a9aa6',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans: ['Jost', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
