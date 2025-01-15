import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import { I18NENG } from './src/i18n/EN/index.js'
import focusMentionEN from './src/i18n/EN/focusMention.js'
import bootcampIAEN from './src/i18n/EN/bootcamps/bootcamp_ia'
import bootcampEcommerceEN from './src/i18n/EN/bootcamps/bootcamp_ecommerce'
import bootcampFSEN from './src/i18n/EN/bootcamps/bootcamp_fs'
import miscEN from './src/i18n/EN/misc'

import { I18NESP } from './src/i18n/ES/index.js'
import focusMentionES from './src/i18n/ES/focusMention.js'
import bootcampIAES from './src/i18n/ES/bootcamps/bootcamp_ia'
import bootcampEcommerceES from './src/i18n/ES/bootcamps/botcamp_ecommerce.js'
import bootcampFSES from './src/i18n/ES/bootcamps/bootcamp_fs'
import miscES from './src/i18n/ES/misc'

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
        index: I18NENG,
        focusMention: focusMentionEN,
        bootcamps: [bootcampIAEN, bootcampEcommerceEN, bootcampFSEN],
        misc: miscEN
      },
      es: {
        index: I18NESP,
        focusMention: focusMentionES,
        bootcamps: [bootcampIAES, bootcampEcommerceES, bootcampFSES],
        misc: miscES
      }
    }
  })

export default i18n
