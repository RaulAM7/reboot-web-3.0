/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(176, 73%, 55%)',
        secondary: 'hsl(220, 98%, 74%)',
        black: 'hsl(174, 56%, 4%)',
        creme: 'hsl(40, 39%, 95%)',
        whiteCreme: 'hsla(40, 100%, 99%, 1)',
        customGray: 'hsla(0, 0%, 73%, 0.9)'
      },
      fontFamily: {
        sans: ['Darker Grotesque', 'sans-serif']
      },
      screens: {
        '3xl': '1920px',
        '2xl': '1250px',
        '1xl': '1350px'
      },
      maskImage: {
        'gradient-mask':
          'linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 20%, rgba(0, 0, 0, 1) 80%, rgba(0, 0, 0, 0) 100%)'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
}
