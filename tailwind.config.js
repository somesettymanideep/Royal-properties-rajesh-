/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#192430',
          deep: '#131c26',
          soft: '#223142',
        },
        gold: {
          DEFAULT: '#977438',
          light: '#b48f4d',
          soft: '#c9aa6e',
          dark: '#7c5d2a',
        },
        ivory: {
          DEFAULT: '#FBF9ED',
          deep: '#f2edd7',
          card: '#fdfcf5',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        signature: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        luxury: '0 24px 60px -20px rgba(25, 36, 48, 0.22)',
        card: '0 14px 36px -14px rgba(25, 36, 48, 0.12)',
        gold: '0 10px 28px -8px rgba(151, 116, 56, 0.45)',
      },
    },
  },
  plugins: [],
};
