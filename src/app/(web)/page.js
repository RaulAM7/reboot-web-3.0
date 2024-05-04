'use client'

// import { I18N } from '@/i18n'
import SelectLanguage from '@/components/SelectLanguage'
// import useLanguage from '@/hooks/useLanguage'

export default function Home () {
  // const { I18N } = useLanguage()
  // const landing = I18N.landing

  return (
    <div className='relative h-screen bg-black opacity-[0.99]'>
      <div className='gradient absolute h-screen w-full -z-10 top-0m flex justify-center' />
      <main className='flex flex-col items-center w-full h-screen'>
        {/* MAIN HEADER */}
        <div className="self-end pr-4">
          <SelectLanguage />
        </div>
        <div
          className='flex flex-col w-full justify-center items-center'
        >
          <img
            className='w-1/2 h-auto py-4 max-w-4xl'
            src="/logo_reboot2.svg"
            alt="Reboot Logo"
          />
          <p className="text-white text-4xl">
            Echa un vistazo a lo que podemos ofrecerte!
          </p>
        </div>
        {/* REBOOT LOGO */}
        <div className="flex-grow w-full flex justify-center items-center relative">
          <div className="absolute top-20 flex flex-col gap-2">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img src="/academy.svg" alt="Reboot logo" />
          </div>
          <div className="absolute bottom-20 right-80 flex flex-col gap-2">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img src="/talent.svg" alt="Reboot logo" />
          </div>
          <div className="absolute bottom-20 left-80 flex flex-col gap-2">
            <img src="/reboot.svg" alt="Reboot logo" />
            <img src="/edtech.svg" alt="Reboot logo" />
          </div>
          <svg
            className="max-w-28 max-h-28"
            viewBox="0 0 101 109"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M100.323 58.3046C100.323 83.8882 81.7997 105.097 57.0541 108.548C33.9539 111.772 8.42987 97.6035 1.75944 70.5212C-3.00593 51.229 4.32416 30.4554 20.2337 18.6223C23.766 15.9904 28.5496 16.304 31.3577 19.3368C34.4416 22.6826 34.4761 27.3706 31.4414 30.8735C28.8254 33.8884 26.0371 36.7467 23.6477 39.9186C20.6327 43.9096 18.3616 48.3707 17.4946 53.3902C14.8096 68.9005 23.9039 84.5501 38.7227 90.0923C59.0296 97.6733 81.2824 83.9229 83.4304 62.243C84.6226 50.2182 80.3267 40.2669 71.0403 32.5987C68.2323 30.281 66.4834 27.597 67.1386 23.833C68.247 17.4372 75.3017 14.6661 80.4302 18.6223C88.5736 24.9136 94.1356 33.0694 97.5349 42.7591C99.3379 47.9005 100.392 53.1806 100.308 58.2873L100.323 58.3046Z" fill="#36E0D6" />
            <path d="M58.6305 29.339C58.6305 36.3448 58.665 43.3684 58.6305 50.3742C58.6157 54.8006 55.3741 58.2688 51.024 58.6697C46.7971 59.0532 42.8806 56.0556 42.0825 51.7858C41.9987 51.2804 41.9642 50.7577 41.9642 50.2345C41.9642 36.3973 41.9445 22.5596 41.9642 8.72241C41.9642 2.67483 47.5065 -1.42063 52.9995 0.46162C56.3988 1.62942 58.6157 4.80135 58.6157 8.58319C58.6305 15.5018 58.6157 22.4204 58.6157 29.339H58.6305Z" fill="#36E0D6" />
          </svg>
        </div>
      </main>
    </div>
  )
}
