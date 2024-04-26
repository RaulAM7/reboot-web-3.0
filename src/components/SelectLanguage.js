import React from 'react'
import useLanguage from '@/hooks/useLanguage'

const SelectLanguage = () => {
  const { currentLang, setLanguage } = useLanguage()

  const handleLanguageChange = (event) => {
    setLanguage(event.target.value)
  }

  return (
    <div className='sm:col-span-3'>
      <div className='mt-2'>
        <select
          className='block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary sm:max-w-xs sm:text-sm sm:leading-6'
          value={currentLang}
          onChange={handleLanguageChange}
        >
          <option value='Español'>Español</option>
          <option value='English'>English</option>
        </select>
      </div>
    </div>
  )
}

export default SelectLanguage
