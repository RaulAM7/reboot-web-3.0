import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import { I18NENG } from './src/i18n/EN/index.js'
import { I18NESP } from './src/i18n/ES/index.js'

const isBrowser = typeof window !== 'undefined'

const detectorOptions = {
  order: ['querystring', 'localStorage', 'navigator'],
  caches: ['localStorage']
}

i18n.use(initReactI18next)

if (isBrowser) {
  i18n.use(LanguageDetector) // Solo usa el detector en el navegador
}
i18n.init({
  fallbackLng: isBrowser
    ? localStorage.getItem('i18nextLng') || 'en' // Client-side fallback
    : 'en',
  supportedLngs: ['en', 'es'],
  preload: ['en', 'es'],
  defaultNS: 'index',
  detection: isBrowser ? detectorOptions : undefined,
  resources: {
    en: {
      index: I18NENG
    },
    es: {
      index: I18NESP
    }
  },
  react: {
    useSuspense: false
  }
})

export default i18n
