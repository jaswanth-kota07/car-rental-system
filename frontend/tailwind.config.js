/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff5c5c', // Example vibrant red/orange from image
          dark: '#e04a4a',
        },
        background: {
          DEFAULT: '#0f0c14', // Dark background from image
          lighter: '#1a1625',
        },
        accent: {
          purple: '#b06ab3',
          blue: '#4568dc',
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
