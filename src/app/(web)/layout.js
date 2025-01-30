'use client'

import ScrollToTop from '@/components/ScrollToTop.js'
import '../../../i18n.js'
import Footer from '@/components/Footer.js'

export default function RootLayout ({ children }) {
  return (
    <>
      <ScrollToTop />
      {children}
      <Footer />
    </>
  )
}
