/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Design tokens — one shared system for Student, Teacher and Parent.
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dce8ff',
          200: '#bdd2ff',
          300: '#90b2fb',
          400: '#6089f3',
          500: '#3d66e0',
          600: '#2a4ec4',
          700: '#1f3fa3', // primary
          800: '#1b3480',
          900: '#172b63',
          950: '#0f1b40',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 27, 64, 0.04), 0 1px 3px rgba(15, 27, 64, 0.06)',
        pop: '0 12px 32px -8px rgba(15, 27, 64, 0.28)',
      },
    },
  },
  plugins: [],
};
