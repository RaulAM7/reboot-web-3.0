'use client'
import { useState } from 'react'
// import { I18N } from '@/i18n'
import CookiesSection from './CookiesSection'
import CookiesTable from './CookiesTable'
import CookieConsent from '@/components/CookieConsent'
import Button from '@/components/Button'
import NavBar from '@/components/NavBar'
import { useTranslation } from 'react-i18next'
import { v4 as id } from 'uuid'

function Cookies () {
  const { t } = useTranslation()
  const cookies = t('legal.cookies', { returnObjects: true })
  const [displayConsent, setDisplayConsent] = useState(false)

  const handleClick = () => {
    setDisplayConsent(true)
  }

  return (
    <>
      <NavBar white />

      <div className='paddingBody px-6 py-6 md:py-20 text-xl leading-[1]'>
        <header>
          <h1 className='font-extrabold text-6xl md:text-7xl mb-7'>
            {cookies.title}
          </h1>
        </header>
        <h3 className='font-bold mb-4 text-xl md:text-2xl'>
          {cookies.subtitle}
        </h3>
        <div className='border-[0.5px] border-gray-300 rounded-lg p-4 lg:w-2/3'>
          {cookies.responsable.map((responsable, index) => (
            <p
              className='mb-2'
              key={index}
              dangerouslySetInnerHTML={{ __html: responsable }}
            />
          ))}
        </div>
        <main className='lg:w-2/3'>
          <CookiesSection sections={cookies.texts} />
        </main>
        <section className='lg:w-2/3'>
          <CookiesTable cookieTypes={cookies.cookies} />
        </section>
        <section className='lg:w-2/3'>
          <h2
            className='font-bold text-[25px]/[25px] sm:text-[30px]/[30px] md:text-3xl mt-7'
            dangerouslySetInnerHTML={{ __html: cookies.updatedCookies.title }}
          />
          {cookies.updatedCookies.text.map((text) => (
            <p
              className='text-[16px]/[16px] sm:text-[20px]/[20px] mt-4 lg:text-xl '
              key={id()}
            >
              {text}
            </p>
          ))}
        </section>
        <Button
          className='mt-10'
          text={t('misc.cookie.manage')}
          handleClick={handleClick}
        />
        {displayConsent && (
          <CookieConsent
            display={displayConsent}
            setDisplay={setDisplayConsent}
          />
        )}
      </div>
    </>
  )
}

export default Cookies
