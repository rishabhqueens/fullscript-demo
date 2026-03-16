/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: {
        fs: {
          green: '#3DAD77',
          'green-hover': '#329966',
          'green-light': '#E8F5EE',
          'green-bg': '#F0F7F4',
          navy: '#1C3F5E',
          'navy-dark': '#152E45',
        },
      },
    },
  },
  plugins: [],
}
