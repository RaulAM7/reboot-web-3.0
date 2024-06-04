'use client'

import { useState } from 'react'
import LandingLogos from '@/components/LandingLogos'
import LandingCard from '@/components/LandingCard'
import { I18NENG } from '@/i18n/EN'
import { I18NESP } from '@/i18n/ES'

export default function Home () {
  let lang
  if (typeof window !== 'undefined') {
    lang = localStorage?.getItem('lang') || 'Español'
  } else {
    lang = 'Español'
  }
  const [language, setLanguage] = useState(lang)
  const [selected, setSelected] = useState('')
  const I18N = language === 'Español' ? I18NESP : I18NENG
  const landing = I18N.landing

  const handleSelect = (name) => {
    setSelected(name)
  }

  const handleClick = (lang) => {
    setLanguage(lang)
    localStorage.setItem('lang', lang)
  }

  const checkLang = (lang) => {
    return lang === language ? 'bg-primary' : 'border border-primary text-primary'
  }

  return (
    <div className='relative bg-black opacity-[0.99]'>
      <div className='gradient absolute h-full md:h-full -z-10 w-full top-0m flex justify-center'/>
      {
        !selected
          ? <main className='flex flex-col items-center w-full h-full md:h-screen'>
          {/* MAIN HEADER */}
          <div className="w-full ml-2">
            <img
              className='w-2/6 md:w-1/6 h-auto py-4 max-w-4xl self-center md:self-start pl-2 md:pl-8'
              src="/logo_reboot2.svg"
              alt="Reboot Logo"
            />
          </div>
          <div
            className='flex flex-col w-full justify-center items-center md:items-start md:-mb-32 md:pl-8'
          >
              <div className="flex flex-col md:flex-row w-full items-center ml-4">
                <div className="flex flex-col w-full justify-start">
                  <div className="w-full flex align-baseline">
                    <p className="text-white text-3xl md:text-6xl mr-2 md:mr-4 font-bold">
                      { landing.welcome }
                    </p>
                    <img className='h-6 md:h-12 self-center' src="/reboot.svg" alt="Reboot" />
                  </div>
                  <p className="text-white text-xl md:text-2xl self-start font-semibold">
                    { landing.title }
                  </p>
                </div>
                <div className="flex justify-end mt-2 pr-8 self-end md:self-start w-40 md:w-[10vw]">
                  <button
                    className={`rounded px-2 mr-2 ${checkLang('Español')}`}
                    onClick={() => handleClick('Español')}
                  >
                    ES
                  </button>
                  <button
                    className={`rounded px-2 ${checkLang('English')}`}
                    onClick={() => handleClick('English')}>
                    EN
                  </button>
                </div>
              </div>

          </div>
          {/* SMALL DEVICES */}
            <div className='flex w-full items-center justify-center h-full py-8 md:hidden'>
              <LandingLogos
                fn={handleSelect}
                width="5000"
                height="500"
                view="150 200 1150 1000"
                id="1"
              />
          </div>
          {/* OTHER DEVICES */}
          <div className="hidden w-1/2 h-full md:flex justify-center items-center">
            <LandingLogos
              fn={handleSelect}
              width="5000"
              height="700"
              view="130 0 1200 1024"
              id="2"
            />
          </div>
          </main>
          : <LandingCard
              selected={selected}
              fn={handleSelect}
              lang={language}
              setLang={handleClick}
            />
      }
    </div>
  )
}
