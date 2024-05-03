'use client'

// import { I18N } from '@/i18n'
import SelectLanguage from '@/components/SelectLanguage'
// import useLanguage from '@/hooks/useLanguage'

export default function Home () {
  // const { I18N } = useLanguage()
  // const landing = I18N.landing

  return (
    <div className='h-screen bg-black opacity-[0.99]'>
      <div className='gradient absolute h-screen w-full -z-10 top-0m flex justify-center' />
      <main className='flex flex-col items-center w-full h-screen absolute'>
        {/* MAIN HEADER */}
        <div className="self-end pr-4">
          <SelectLanguage />
        </div>
        <div
          className='flex w-full justify-center items-center'
        >
          <img
            className='w-1/2 h-auto py-4 max-w-4xl'
            src="/logo_reboot2.svg"
            alt="Reboot Logo"
          />
        </div>
        {/* REBOOT LOGO */}
        <div className="w-1/6 max-w-md h-auto justify-self-center relative top-48">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="hsl(176, 73%, 55%)">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5.636 5.636a9 9 0 1 0 12.728 0M12 3v9" />
          </svg>
        </div>
      </main>
    </div>
  )
}
