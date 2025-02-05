'use client'

import { useState, useEffect } from 'react'

import { I18NENG } from '@/i18n/EN'
import { I18NESP } from '@/i18n/ES'

import { useTranslation } from 'react-i18next'

const useLanguage = () => {
  const { i18n } = useTranslation()
  const [currentLang, setCurrentLang] = useState(null)

  useEffect(() => {
    const lang = i18n?.language || localStorage.getItem('i18nextLng') || 'es'
    setCurrentLang(lang)
  }, [i18n.language])

  const setLanguage = (newLang) => {
    // Server side components cannot access localStorage
    if (typeof window !== 'undefined') {
      setCurrentLang(newLang)
      localStorage.setItem('i18nextLng', newLang)
    }
  }

  const I18N = currentLang === 'es' ? I18NESP : I18NENG

  if (typeof window === 'undefined') {
    return { I18N }
  } else {
    return { currentLang, I18N, setLanguage }
  }
}

export default useLanguage
