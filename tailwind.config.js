/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          800: '#1B2D4F',
          900: '#132238',
        }
      }
    }
  },
  plugins: []
}
