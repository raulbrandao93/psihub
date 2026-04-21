/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4efff',
          100: '#e9ddff',
          200: '#d0bcff',
          300: '#bf9cff',
          400: '#a077f0',
          500: '#8558dc',
          600: '#6b46c1',
          700: '#532aa8',
          800: '#3f1f82',
          900: '#23005c',
        },
        lilac: {
          100: '#ebdcff',
          200: '#d4bbff',
          300: '#b794f6',
        },
        peach: {
          100: '#ffddba',
          200: '#ffb866',
          300: '#f6ad55',
          400: '#d98c1a',
          500: '#885300',
        },
        surface: {
          DEFAULT: '#f9f9ff',
          low: '#f1f3ff',
          mid: '#e8eeff',
          high: '#e3e8f9',
          top: '#dde2f3',
          dim: '#d4daea',
        },
        ink: {
          DEFAULT: '#161c27',
          muted: '#494453',
          soft: '#7a7484',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.375rem',
        lg: '0.625rem',
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        soft: '0 4px 20px -8px rgba(83, 42, 168, 0.18)',
        card: '0 2px 12px -4px rgba(22, 28, 39, 0.08)',
      },
    },
  },
  plugins: [],
};
