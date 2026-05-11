/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          500: '#4F46E5',
          600: '#4338CA',
        },
        mint: {
          50: '#E8F5E9',
          100: '#C8E6C9',
          200: '#A5D6A7',
        },
        sidebar: {
          bg: '#FFFFFF',
          active: '#4F46E5',
        }
      },
      screens: {
        'xs': '300px',
      },
    },
  },
  plugins: [],
}
