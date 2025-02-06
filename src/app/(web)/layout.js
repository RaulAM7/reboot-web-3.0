'use client'
import { useState, useEffect } from 'react'
import ScrollToTop from '@/components/ScrollToTop.js'
import Footer from '@/components/Footer.js'
import i18n from '../../../i18n'

export default function RootLayout ({ children }) {
  const [isLanguageReady, setLanguageReady] = useState(false)

  useEffect(() => {
    const detectedLng = localStorage?.i18nextLng || 'es'
    if (i18n.language !== detectedLng) {
      i18n.changeLanguage(detectedLng).then(() => setLanguageReady(true))
    } else {
      setLanguageReady(true)
    }
  }, [])

  if (!isLanguageReady) {
    return <div></div> // Prevents mismatched content
  }

  return (
    <>
      <ScrollToTop />
      {children}
      <Footer />
    </>
  )
}
