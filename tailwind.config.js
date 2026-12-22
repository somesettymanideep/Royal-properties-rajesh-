/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#00234B',
          deep: '#001a38',
          soft: '#0a3366',
        },
        gold: {
          DEFAULT: 'rgb(var(--color-gold-rgb) / <alpha-value>)',
          light: '#d4ab66',
          soft: 'rgb(var(--color-gold-soft-rgb) / <alpha-value>)',
          dark: '#a37b38',
        },
        ivory: {
          DEFAULT: '#FAF4E7',
          deep: '#efe7d4',
          card: '#fcf9f0',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        signature: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        luxury: '0 24px 60px -20px rgba(0, 35, 75, 0.28)',
        card: '0 14px 36px -14px rgba(0, 35, 75, 0.14)',
        gold: '0 10px 28px -8px rgba(197, 152, 78, 0.45)',
      },
    },
  },
  plugins: [],
};
