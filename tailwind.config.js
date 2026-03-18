/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f8ede3',
          100: '#f1dcc8',
          500: '#b77952',
          600: '#9f6240',
          700: '#7f4b31',
        },
        accent: {
          500: '#5f8b7e',
          600: '#4d7569',
          700: '#3d5f55',
        },
        highlight: {
          500: '#d08c60',
          600: '#bb7448',
          700: '#9a5b34',
        },
        sand: {
          50: '#f6efe6',
          100: '#efe3d3',
        },
        ink: {
          500: '#7a6a5d',
          600: '#5f5147',
          700: '#4a3f37',
          900: '#241c18',
        },
      },
    },
  },
  plugins: [],
}
