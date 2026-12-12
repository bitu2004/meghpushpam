/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#06152f',
        blue: '#003bce',
        electric: '#075bff',
        cyan: '#00d9f5',
        soft: '#e7f5ff',
        light: '#f4faff',
      },
      fontFamily: {
        heading: ['Outfit', 'Segoe UI', 'sans-serif'],
        body: ['Manrope', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
