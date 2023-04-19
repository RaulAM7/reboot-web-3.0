import './globals.scss'
import NavBar from '@/components/NavBar.js'
import Footer from '@/components/Footer.js'

export const metadata = {
  title: 'Reboot Academy',
  description: 'Reboot Academy Website'
}

export default function RootLayout ({ children }) {
  return (
    <html lang="en">
      <body>
        <NavBar />

        {children}

        <Footer />
      </body>
    </html>
  )
}
