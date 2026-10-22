/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f0fbfa',
          100: '#ccf3ef',
          200: '#99e7df',
          300: '#5fd4c8',
          400: '#2eb9ad',
          500: '#149e93',
          600: '#0c7d75',
          700: '#0d635e',
          800: '#0e4f4c',
          900: '#0c4140',
        },
        accent: {
          50: '#fff8ed',
          100: '#ffefd4',
          200: '#fedba8',
          300: '#fdc070',
          400: '#fb9a37',
          500: '#f97d16',
          600: '#ea640b',
          700: '#c24a0c',
          800: '#9a3b11',
          900: '#7c3212',
        },
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease-out both',
        fadeIn: 'fadeIn 0.8s ease-out both',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
