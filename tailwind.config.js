/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: '#00bcd4', // Cyan 500 for primary actions/branding
        accent: '#ff9800', // Orange 500 for highlights/secondary actions
        destructive: '#ef4444', // Red 500 for critical actions/errors
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}