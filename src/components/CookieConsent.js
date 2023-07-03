'use client'

import { useEffect, useState } from 'react'
import { hasCookie, setCookie } from 'cookies-next'
import { Transition } from '@headlessui/react'

import Button from './Button'

export default function CookieConsent () {
  const [showConsent, setShowConsent] = useState(false)

  const acceptCookies = () => {
    setCookie('cookieConsent', 'true', { maxAge: 60 * 60 * 24 * 365 })
    setShowConsent(false)
  }

  const rejectCookies = () => {
    setCookie('cookieConsent', 'false', { maxAge: 60 * 60 * 24 * 365 })
    setShowConsent(false)
  }

  useEffect(() => {
    !hasCookie('cookieConsent') && setShowConsent(true)
  }, [])

  return (
    <Transition
      show={showConsent}
      enter='transition-opacity duration-100'
      enterFrom='opacity-0'
      enterTo='opacity-100'
      leave="transition-opacity duration-150"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
    >
      <div
        className={`fixed z-50 bottom-5 p-5 mx-auto inset-x-0 w-[90%] bg-white border border-opacity-50 border-black shadow-lg  ${showConsent ? '' : 'hidden'}`}
      >
        This Site use cookie, please accept them if you want
        <div className="flex align-middle justify-end mt-5">
          <Button text='Rechazar Cookies' className="mr-2" black handleClick={rejectCookies} />
          <Button text='Aceptar Cookies' handleClick={acceptCookies} />
        </div>
      </div>
    </Transition>
  )
}
