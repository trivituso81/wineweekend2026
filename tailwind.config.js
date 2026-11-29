/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        berry: {
          50: '#FDF6F8',
          100: '#F9E8EE',
          200: '#F1CEDB',
          300: '#E2A3BC',
          400: '#CC6D93',
          500: '#B0436E',
          600: '#912B54',
          700: '#751F42',
          800: '#5B1933',
          900: '#421225',
          950: '#290915',
        },
        parchment: {
          50: '#FCFAF7',
          100: '#F7F2EB',
          200: '#EDE3D5',
          300: '#DFCDBA',
        },
        vine: {
          600: '#4A5D4E',
          700: '#38473B',
        },
        oak: {
          500: '#B87D3B',
          600: '#966229',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
