'use client'

import '../../../i18n.js'
import Footer from '@/components/Footer.js'

export default function RootLayout ({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  )
}
