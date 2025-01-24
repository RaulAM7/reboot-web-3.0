'use client'

import { v4 as id } from 'uuid'
import { useEffect, useState } from 'react'
import { hasCookie, setCookie } from 'cookies-next'
import { Transition } from '@headlessui/react'

import Button from './Button'
import { useTranslation } from 'react-i18next'

export default function CookieConsent ({ display = false, setDisplay }) {
  const [showConsent, setShowConsent] = useState(display)
  const [showConfiguration, setShowConfiguration] = useState(false)
  const [selected, setSelected] = useState(false)
  const { t } = useTranslation()
  const { title, texts, settings } = t('legal.cookies.banner', { returnObjects: true })

  const acceptCookies = (value) => {
    setCookie('cookieConsent', 'true', { maxAge: 60 * 60 * 24 * 365 })

    if (value === 'all' || selected) {
      // eslint-disable-next-line no-undef
      gtag('consent', 'update', {
        ad_storage: 'granted',
        analytics_storage: 'granted'
      })
    }
    setShowConsent(false)
    setDisplay(false)
  }

  const rejectCookies = () => {
    setCookie('cookieConsent', 'false', { maxAge: 60 * 60 * 24 * 365 })
    setShowConsent(false)
    setDisplay(false)
  }

  const Information = () => {
    return (
      <div>
        {texts &&
          texts.map((t) => (
            <p
              key={id()}
              className='mb-2'
              dangerouslySetInnerHTML={{ __html: t }}
            ></p>
          ))}

        <div className='flex align-middle justify-end mt-5'>
          <Button
            text={t('misc.cookie.config')}
            className='mr-2'
            black
            handleClick={() => setShowConfiguration(true)}
          />
          <Button
            text={t('misc.cookie.accept')}
            handleClick={() => acceptCookies('all')}
          />
        </div>
      </div>
    )
  }

  const Configuration = () => {
    return (
      <>
        <div className='h-full'>
          {settings &&
            settings.map((s, idx) => (
              <div
                key={id()}
                className={`flex gap-2 pb-2 justify-between ${
                  idx !== 0 && 'divide-y'
                }`}
              >
                <div className='w-52'>{s.title}</div>
                <div>
                  {s.description.map((d) => (
                    <p
                      key={id()}
                      className='mb-2'
                      dangerouslySetInnerHTML={{ __html: d }}
                    ></p>
                  ))}
                </div>
                <div className='w-52 flex justify-center items-center'>
                  <input
                    type='checkbox'
                    checked={s.accepted}
                    disabled={s.accepted}
                    onChange={(e) => setSelected(e.target.checked)}
                  />
                </div>
              </div>
            ))}
        </div>
        <div className='flex align-middle justify-end mt-5'>
          <Button
            text={t('misc.cookie.revoke')}
            className='mr-2'
            black
            handleClick={rejectCookies}
          />
          <Button
            text={t('misc.cookie.select')}
            handleClick={() => acceptCookies('some')}
          />
        </div>
      </>
    )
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
        className={`paddingBody py-8  fixed z-50 bottom-0 p-5 mx-auto inset-x-0 h-full md:h-fit w-full bg-white border border-opacity-50 border-black shadow-xl text-black ${showConsent ? '' : 'hidden'} overflow-y-auto`}
      >
        <h1 className='font-bold text-lg mb-4'>{title}</h1>
        <div>
          { showConfiguration
            ? <Configuration />
            : <Information />
          }
        </div>
      </div>
    </Transition>
  )
}
