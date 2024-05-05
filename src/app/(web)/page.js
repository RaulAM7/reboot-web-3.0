'use client'

import SelectLanguage from '@/components/SelectLanguage'
import useLanguage from '@/hooks/useLanguage'

export default function Home () {
  const { I18N } = useLanguage()
  const landing = I18N.landing

  return (
    <div className='relative h-screen bg-black opacity-[0.99]'>
      <div className='gradient absolute h-screen w-full -z-10 top-0m flex justify-center' />
      <main className='flex flex-col items-center w-full h-full'>
        {/* MAIN HEADER */}
        <div className="self-end pr-4">
          <SelectLanguage />
        </div>
        <div
          className='flex flex-col w-full justify-center items-center'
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
        <div className='flex flex-col w-full items-center justify-center h-full md:hidden'>
          <div className="flex flex-col gap-2 hover:opacity-100 opacity-50 my-4">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img className='h-8' src="/academy.svg" alt="Reboot logo" />
          </div>
          <div className="flex flex-col gap-2 hover:opacity-100 opacity-50 my-4">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img className='h-8' src="/talent.svg" alt="Reboot logo" />
          </div>
          <div className="flex flex-col gap-2 hover:opacity-100 opacity-50 my-4">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img className='h-8' src="/edtech.svg" alt="Reboot logo" />
          </div>
          <img
            className="max-w-36 max-h-36 mt-16"
            src="/rebootLogo.svg"
            alt="Reboot Logo"
          />
        </div>
        <div className="hidden flex-grow w-1/2 h-1/2 md:flex justify-center items-center relative">
          <div className="absolute top-20 lg:top-12 flex flex-col gap-2 hover:opacity-100 opacity-50 w-1/4">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img className='h-8' src="/academy.svg" alt="Reboot logo" />
          </div>
          <img
            className='absolute mb-16 right-10 lg:right-14 xl:right-32 lg:mb-28 h-[25vh] lg:h-[35vh]'
            src="/arrowDown.svg"
            alt="Arrow Down"
          />
          <div className="absolute bottom-28 right-12 flex flex-col gap-2 hover:opacity-100 opacity-50 w-1/4">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img className='h-8' src="/talent.svg" alt="Reboot logo" />
          </div>
          <img
            className='absolute mb-16 lg:mb-28 left-10 lg:left-20 xl:left-32 h-[25vh] lg:h-[35vh]'
            src="/arrowRight.svg"
            alt="Arrow Right"
          />
          <div className="absolute bottom-28 left-12 flex flex-col gap-2 hover:opacity-100 opacity-50 w-1/4">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img className='h-8' src="/edtech.svg" alt="Reboot logo" />
          </div>
          <img
            className='absolute bottom-0 mb-16 lg:mb-8 w-[25vh] lg:w-[40vh]'
            src="/arrowUp.svg"
            alt="Arrow Up"
          />
          {/* REBOOT LOGO */}
          <img
            className="max-w-28 max-h-28"
            src="/rebootLogo.svg"
            alt="Reboot Logo"
          />
        </div>
      </main>
    </div>
  )
}
