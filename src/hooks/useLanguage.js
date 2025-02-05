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

// import config from '../../i18n'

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
