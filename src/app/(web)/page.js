'use client'
import { useState } from 'react'
import LandingLogos from '@/components/LandingLogos'
import LandingCard from '@/components/LandingCard'
import { I18NENG } from '@/i18n/EN'
import { I18NESP } from '@/i18n/ES'

export default function Home () {
  const [language, setLanguage] = useState('Español')
  const [selected, setSelected] = useState('')
  const I18N = language === 'Español' ? I18NESP : I18NENG
  const landing = I18N.landing

  const handleSelect = (name) => {
    setSelected(name)
  }

  const handleClick = (lang) => {
    setLanguage(lang)
  }

  const checkLang = (lang) => {
    return lang === language ? 'bg-primary' : 'border border-primary text-primary'
  }

  return (
    <div className='relative bg-black opacity-[0.99]'>
      <div className='gradient absolute h-full md:h-full -z-10 w-full top-0m flex justify-center' />
      {
        !selected
          ? <main className='flex flex-col items-center w-full h-full'>
          {/* MAIN HEADER */}
          <div className="self-end pr-8 mt-4">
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
          <div
            className='flex flex-col w-full justify-center items-center md:-mb-32'
          >
            <img
              className='w-5/6 md:w-1/2 h-auto py-4 max-w-4xl'
              src="/logo_reboot2.svg"
              alt="Reboot Logo"
            />
            <p className="text-white text-2xl">
              { landing.title }
            </p>
          </div>
          {/* SMALL DEVICES */}
          <div className='flex flex-col w-full items-center justify-center h-screen md:hidden'>
            <img
              className="max-w-36 max-h-36"
              src="/rebootLogo.svg"
              alt="Reboot Logo"
            />
              <div
                className="flex flex-col gap-2 my-4"
                onClick={() => handleSelect('academy')}
            >
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/academy.svg" alt="Reboot logo" />
            </div>
              <div
                className="flex flex-col gap-2 my-4"
                onClick={() => handleSelect('talent')}
              >
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/talent.svg" alt="Reboot logo" />
            </div>
              <div
                className="flex flex-col gap-2 my-4"
                onClick={() => handleSelect('edTech')}
              >
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/edtech.svg" alt="Reboot logo" />
            </div>
          </div>
          <div className="hidden w-1/2 h-full md:flex justify-center items-center relative">
            {/* <img src="/Landing ES 9.svg" alt="Me mato" /> */}
            {/* <div className="absolute top-20 md:top-28 flex flex-col gap-2 hover:opacity-100 opacity-50 w-1/5">
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/academy.svg" alt="Reboot logo" />
            </div>
            <div className="absolute bottom-28 right-28 flex flex-col gap-2 hover:opacity-100 opacity-50 w-1/5">
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/talent.svg" alt="Reboot logo" />
            </div>
            <div className="absolute bottom-28 left-28 flex flex-col gap-2 hover:opacity-100 opacity-50 w-1/5">
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/edtech.svg" alt="Reboot logo" />
            </div> */}
            <LandingLogos fn={handleSelect} />
          </div>
          </main>
          : <LandingCard selected={selected} fn={handleSelect} lang={language} setLang={handleClick} />
      }
    </div>
  )
}
