'use client'
import { useState, useEffect } from 'react'
import ScrollToTop from '@/components/ScrollToTop.js'
import Footer from '@/components/Footer.js'
import i18n from '../../../i18n'
import { hasCookie } from 'cookies-next'
import CookieConsent from '@/components/CookieConsent'

export default function RootLayout ({ children }) {
  const [isLanguageReady, setLanguageReady] = useState(false)
  const [display, setDisplay] = useState(!hasCookie('cookieConsent'))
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
      {display && <CookieConsent display={true} setDisplay={setDisplay} />}
      <Footer />
    </>
  )
}
