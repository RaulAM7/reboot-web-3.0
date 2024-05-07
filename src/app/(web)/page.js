'use client'
import { useState } from 'react'
import SelectLanguage from '@/components/SelectLanguage'
import useLanguage from '@/hooks/useLanguage'

import LandingLogos from '@/components/LandingLogos'
import LandingCard from '@/components/LandingCard'

export default function Home () {
  const { I18N } = useLanguage()
  const landing = I18N.landing
  const [selected, setSelected] = useState('')

  const handleSelect = (name) => {
    setSelected(name)
  }

  return (
    <div className='relative h-screen md:h-[100vmin] bg-black opacity-[0.99]'>
      <div className='gradient absolute h-screen md:h-full -z-10 w-full top-0m flex justify-center' />
      {/* <img src="/Landing.svg" alt="la puta madre" /> */}
      {
        !selected
          ? <main className='flex flex-col items-center w-full h-full'>
          {/* MAIN HEADER */}
          <div className="self-end pr-4">
            <SelectLanguage />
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
            <div className="flex flex-col gap-2 my-4">
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/academy.svg" alt="Reboot logo" />
            </div>
            <div className="flex flex-col gap-2 my-4">
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/talent.svg" alt="Reboot logo" />
            </div>
            <div className="flex flex-col gap-2 my-4">
              <img src="/reboot.svg" alt="Reboot logo" />
              <img className='h-8' src="/edtech.svg" alt="Reboot logo" />
            </div>
            <img
              className="max-w-36 max-h-36"
              src="/rebootLogo.svg"
              alt="Reboot Logo"
            />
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
          : <LandingCard selected={selected} fn={handleSelect} />
      }
    </div>
  )
}
