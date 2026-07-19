/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sakura: '#ec4899',
        ocean: '#38bdf8',
        lavender: '#8b5cf6',
        academia: '#d97706',
        luxury: '#f59e0b'
      }
    },
  },
  plugins: [],
};
