/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0D1117',
        'brand-gray': '#161B22',
        'brand-light-gray': '#21262D',
        'brand-border': '#30363D',
        'brand-text': '#C9D1D9',
        'brand-text-light': '#8B949E',
        'brand-blue': '#58A6FF',
        'brand-green': '#3FB950',
      },
      animation: {
        'marquee-infinite': 'marquee 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};