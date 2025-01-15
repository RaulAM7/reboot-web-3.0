import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import { I18NENG } from './src/i18n/EN/index.js'
import { I18NESP } from './src/i18n/ES/index.js'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'es'],
    preload: ['en', 'es'],
    defaultNS: 'index',
    react: {
      useSuspense: true
    },
    resources: {
      en: {
        index: I18NENG
      },
      es: {
        index: I18NESP
      }
    }
  })

export default i18n
