import '../globals.scss'

export const metadata = {
  title: 'Reboot Academy',
  description: 'Reboot Academy Website'
}

export default function FormLayout ({ children }) {
  return (
    <html lang="es">
      <body>
        {children}

      </body>
    </html>

  )
}
