import '../globals.scss'

export const metadata = {
  title: 'Reboot Academy',
  description: 'Reboot Academy Website'
}

function formLayout ({ children }) {
  return (
    <html lang="en">
      <body>
        {children}

      </body>
    </html>
  )
}

export default formLayout
