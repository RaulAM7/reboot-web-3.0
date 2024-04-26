'use client'
import { useState } from 'react'
// import { I18N } from '@/i18n'
import CookiesSection from './CookiesSection'
import CookiesTable from './CookiesTable'
import CookieConsent from '@/components/CookieConsent'
import Button from '@/components/Button'
import NavBar from '@/components/NavBar'
import useLanguage from '@/hooks/useLanguage'

function Cookies () {
  const { I18N } = useLanguage()
  const cookies = I18N.legal.cookies
  const [displayConsent, setDisplayConsent] = useState(false)

  const handleClick = () => {
    setDisplayConsent(true)
  }

  return (
    <>
      <NavBar dark />

      <div className="wrapper">
        <header >
          <h1 className="font-extrabold sm:text-[80px]/[65px] mt-16 text-[60px]/[45px] " >{cookies.title}</h1>
        </header>

        <main>
          <CookiesSection sections={cookies.texts} />
        </main>

        <section>
          <CookiesTable cookieTypes={cookies.cookies} />
        </section>

        <Button
          className="mb-8"
          text={I18N.misc.cookie.manage}
          handleClick={handleClick}
        />
       { displayConsent && <CookieConsent display={displayConsent} setDisplay={setDisplayConsent} />}
      </div>
    </>
  )
}

export default Cookies
