'use client'
import { useState } from 'react'
// import { I18N } from '@/i18n'
import CookiesSection from './CookiesSection'
import CookiesTable from './CookiesTable'
import CookieConsent from '@/components/CookieConsent'
import Button from '@/components/Button'
import NavBar from '@/components/NavBar'
import { useTranslation } from 'react-i18next'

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

      <div className='paddingBody px-6 lg:w-2/3 py-6 md:py-20 text-xl leading-[1]'>
        <header>
          <h1 className='font-extrabold text-6xl md:text-7xl mb-7'>{cookies.title}</h1>
        </header>

        <main>
          <CookiesSection sections={cookies.texts} />
        </main>

        <section>
          <CookiesTable cookieTypes={cookies.cookies} />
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
