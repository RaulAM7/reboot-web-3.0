'use client'
/*
import { useState } from 'react'

import { I18NENG } from '@/i18n/EN/index'
import { I18NESP } from '@/i18n/ES/index'

const useLanguage = () => {
  const [currentLang, setCurrentLang] = useState(() => {
    if (typeof window !== 'undefined') {
      const lang = localStorage.getItem('lang')
      if (lang) {
        return lang
      } else {
        return 'Español'
      }
    }
  })

  const setLanguage = (e) => {
    setCurrentLang(e.target.value)
    localStorage.setItem('lang', e.target.value)
    // window.location.reload()
  }

  const I18N = currentLang === 'Español' ? I18NESP : I18NENG

  return { currentLang, I18N, setLanguage }
}

export default useLanguage */

import { useState, useEffect } from 'react'

import { I18NENG } from '@/i18n/EN'
import { I18NESP } from '@/i18n/ES'
import i18n from 'i18next'

const useLanguage = () => {
  const [currentLang, setCurrentLang] = useState(localStorage.getItem('lang') || 'es')

  useEffect(() => {
    const lang = localStorage.getItem('lang') || 'es'
    setCurrentLang(lang)
  }, [currentLang])

  const setLanguage = (newLang) => {
    // Server side components cannot access localStorage
    if (typeof window !== 'undefined') {
      setCurrentLang(newLang)
      localStorage.setItem('lang', newLang)
      // window.location.reload()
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
