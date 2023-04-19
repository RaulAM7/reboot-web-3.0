/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(176, 73%, 55%)',
        secondary: 'hsl(245, 100%, 79%)',
        black: 'hsl(174, 56%, 4%)'
      }
    },
    fontFamily: {
      sans: ['Darker Grotesque', 'sans-serif'],
      serif: ['Darker Grotesque', 'sans-serif']
    }
  },
  plugins: []
}
