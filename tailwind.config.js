/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ink-black': '#0a0a0a',
        'ink-gold': '#d4af37',
      },
      fontFamily: {
        'display': ['Oswald', 'sans-serif'], // You can add Google Fonts later
      }
    },
  },
  plugins: [],
}