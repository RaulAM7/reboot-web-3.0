import './globals.scss'
import { Analytics } from '@vercel/analytics/react'

export const metadata = {
  title: 'Reboot Academy',
  description: 'Reboot Academy Website'
}

export default function RootLayout ({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
        <Analytics />

      </body>
    </html>
  )
}
