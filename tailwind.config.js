/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sacred-gold': '#FFD700',
        'deep-midnight': '#E3F2FD',
        'parchment': '#1F2937',
      },
      fontFamily: {
        sans: ['"EB Garamond"', 'serif'],
        display: ['"Cinzel"', 'serif'],
        serif: ['"EB Garamond"', 'serif'],
      },
    },
  },
  plugins: [],
}
