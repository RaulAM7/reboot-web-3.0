/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(176, 73%, 55%)',
        secondary: 'hsl(220, 98%, 74%)',
        black: 'hsl(174, 56%, 4%)',
        creme: 'hsl(40, 39%, 95%)'
      },
      fontFamily: {
        sans: ['Darker Grotesque', 'sans-serif']
      },
      screens: {
        'tablet': '800px'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms')
  ]
}
