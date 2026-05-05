/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#25302d',
        warm: '#fff7ed',
        clay: '#e86f51',
        mint: '#7ab7a5',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(80, 63, 47, 0.10)',
      },
    },
  },
  plugins: [],
};
