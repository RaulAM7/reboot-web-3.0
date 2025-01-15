
import './globals.scss'
import { Analytics } from '@vercel/analytics/react'
import GoogleTagManager from '@/components/GoogleTagManager'

export const metadata = {
  title: 'Reboot Academy',
  description: 'Reboot Academy Website'
}

export default function RootLayout ({ children }) {
  return (
    <html lang='es'>
      <body>
        {children}
        <Analytics />
        <GoogleTagManager />
      </body>
    </html>
  )
}
