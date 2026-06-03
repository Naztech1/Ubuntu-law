/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#e0c097',
          DEFAULT: '#b8926a', // Gold/Brass
          dark: '#967352',
        },
        navy: {
          light: '#2a3b4c',
          DEFAULT: '#1a2a3a', // Deep Navy
          dark: '#0f172a',
        }
      }
    },
  },
  plugins: [],
}
