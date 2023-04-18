import './globals.css'
import NavBar from '@/components/NavBar.js'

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
      </body>
    </html>
  )
}
