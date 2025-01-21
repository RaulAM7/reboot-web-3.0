import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import { I18NENG } from './src/i18n/EN/index.js'
import { I18NESP } from './src/i18n/ES/index.js'

const isBrowser = typeof window !== 'undefined'

const detectorOptions = {
  order: ['querystring', 'localStorage', 'navigator'], // Preferencia de detección
  caches: ['localStorage'] // Dónde almacenar el idioma detectado
}

i18n
  .use(initReactI18next)
  .use(isBrowser ? LanguageDetector : null)
  .init({
    fallbackLng: 'en',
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
