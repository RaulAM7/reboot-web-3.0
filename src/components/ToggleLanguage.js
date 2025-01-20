import React from 'react'
import { useTranslation } from 'react-i18next'
// import useLanguage from '@/hooks/useLanguage'

const ToggleLanguage = ({ handleButton, checkStyle, extraStyles = '' }) => {
  const { i18n } = useTranslation()

  const handleLang = (lang) => {
    i18n.changeLanguage(lang)
    i18n.on('languageChanged', (lang) => {
      localStorage.setItem('lang', lang)
    })
  }
  return (
    <div className={`${extraStyles} flex mb-2 ml-4 md:my-4 text-lg md:text-2xl gap-2 mx-8`}>
      <div
        className={`rounded-md px-2 ${checkStyle('es')}`}
        onClick={() => {
          handleButton('es')
          handleLang('es')
        }}
      >
        ES
      </div>
      <button
        className={`rounded-md px-2 ${checkStyle('en')}`}
        onClick={() => {
          handleButton('en')
          handleLang('en')
        }}
      >
        EN
      </button>
    </div>
  )
}

export default ToggleLanguage
