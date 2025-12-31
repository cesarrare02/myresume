/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      width: {
        'hero-s': '640px',
        'hero-m': '1024px',
        'hero-l': '1200px',
        'hero-xl': '1300px',
      },
      height: {
        'hero-s': '300px',
        'hero-m': '300px',
        'hero-l': '300px',
        'hero-xl': '400px',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },

      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },

    },
  },
  plugins: [],
};
