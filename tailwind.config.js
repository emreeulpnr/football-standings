/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        football: {
          green: '#2e7d32',
          light: '#4caf50',
          dark: '#1b5e20',
          accent: '#cddc39',
        },
        dark: {
          bg: '#121212',
          surface: '#1e1e1e',
          text: '#e0e0e0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
