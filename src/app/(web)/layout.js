'use client'

import ScrollToTop from '@/components/ScrollToTop.js'
import Footer from '@/components/Footer.js'
import i18n from '../../../i18n'

export default function RootLayout ({ children }) {
  if (typeof window !== 'undefined') {
    const detectedLng = localStorage?.i18nextLng || 'es'
    // Change i18n language on the server
    i18n.changeLanguage(detectedLng)
  }
  return (
    <>
      <ScrollToTop />
      {children}
      <Footer />
    </>
  )
}
