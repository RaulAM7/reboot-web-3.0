import React from 'react'
import { useTranslation } from 'react-i18next'
// import useLanguage from '@/hooks/useLanguage'

const ToggleLanguage = ({ handleButton, checkStyle }) => {
  const { i18n } = useTranslation()

  const handleLang = (lang) => {
    i18n.changeLanguage(lang)
    i18n.on('languageChanged', (lang) => {
      localStorage.setItem('lang', lang)
    })
  }
  return (
    <div className="flex mb-2 ml-4 md:my-4">
      <button
        className={`rounded px-2 mr-2 ${checkStyle('es')}`}
        onClick={() => { handleButton('es'); handleLang('es') }}
      >
        ES
      </button>
      <button
        className={`rounded px-2 ${checkStyle('en')}`}
        onClick={() => { handleButton('en'); handleLang('en') }}>
        EN
      </button>
    </div>
  )
}

export default ToggleLanguage
