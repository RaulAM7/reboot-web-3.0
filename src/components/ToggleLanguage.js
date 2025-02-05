import React from 'react'
import { useTranslation } from 'react-i18next'
// import useLanguage from '@/hooks/useLanguage'

const ToggleLanguage = ({ handleButton, checkStyle, extraStyles = '' }) => {
  const { i18n } = useTranslation()

  const handleLang = (lang) => {
    i18n.changeLanguage(lang)
    i18n.on('languageChanged', (lang) => {
      localStorage.setItem('i18nextLng', lang)
    })
  }
  return (
    <div
      className={`${extraStyles}  md:ml-4 text-lg lg:text-2xl gap-2 md:mx-8`}
    >
      <div
        className={`rounded-md flex items-center justify-center px-2 ${checkStyle(
          'es'
        )}`}
        onClick={() => {
          handleButton('es')
          handleLang('es')
        }}
      >
        <p className='text-center'>ES</p>
      </div>
      <div
        className={`rounded-md flex items-center justify-center px-2 ${checkStyle(
          'en'
        )}`}
        onClick={() => {
          handleButton('en')
          handleLang('en')
        }}
      >
        <p>EN</p>
      </div>
    </div>
  )
}

export default ToggleLanguage
