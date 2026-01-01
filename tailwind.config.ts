/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#36e27b',
        'primary-dark': '#2cc166',
        'background-light': '#f8fbfa',
        'background-dark': '#112117',
        'text-main': '#0e1b13',
        'text-secondary': '#50956c',
        'card-bg': '#ffffff',
      },
      fontFamily: {
        // We set the default 'sans' stack to use our Spline variable first
        sans: ['var(--font-spline)', 'sans-serif'],
        display: ['var(--font-spline)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
