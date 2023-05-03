import Footer from '@/components/Footer.js'
import './(web)/globals.scss'

export const metadata = {
  title: 'Reboot Academy',
  description: 'Reboot Academy Website'
}

export default function RootLayout ({ children }) {
  return (
    <html lang="es">
      <body>
        {children}

        <Footer />
      </body>
    </html>
  )
}
