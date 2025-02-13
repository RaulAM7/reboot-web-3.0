import Button from '@/components/Button.js'
import NavBar from '@/components/NavBar.js'
import Link from 'next/link'
import { v4 as id } from 'uuid'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'

export default function PageHeader () {
  const { t } = useTranslation('index')
  const [bgLoaded, setBgLoaded] = useState(false)

  useEffect(() => {
    const img = new Image()
    img.src = '/landing_images/headerHome.jpg'
    img.onload = () => setBgLoaded(true)
  }, [])

  return (
    <>
      <div className='h-auto w-full bg-[rgba(0,0,0,1)] flex justify-center select-none'>
        <div
          className='h-auto bg-black w-full max-w-[1920px] header-bg '
          style={{
            backgroundImage: `linear-gradient(to right, 
                      rgba(0, 0, 0, 1) 0%, 
                      rgba(0, 0, 0, 0) 10%, 
                      rgba(0, 0, 0, 0) 90%, 
                      rgba(0, 0, 0, 1) 105%), 
                    url('/landing_images/headerHome.jpg')`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            opacity: bgLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out'
          }}
        >
          <NavBar />
          <main className='h-[500px] md:h-[600px] lg:h-[675px] w-auto flex items-center'>
            <div className='w-full px-6 paddingBody flex items-center h-full '>
              {/* TEXT LEFT */}
              <div className='w-full lg:w-[60%] text-white'>
                <h1
                  className='text-6xl md:text-7xl lg:text-[96px] leading-[0.9] font-extrabold '
                  dangerouslySetInnerHTML={{ __html: t('home.header.title') }}
                ></h1>
                {t('home.header.text') &&
                  t('home.header.text', { returnObjects: true }).map((p) => (
                    <h2
                      key={id()}
                      className='text-base leading-snug sm:text-xl md:text-3xl mt-6 md:mr-14 font-normal'
                      dangerouslySetInnerHTML={{ __html: p }}
                    ></h2>
                  ))}

                <div className='flex mt-6 space-between gap-5'>
                  {t('home.header.button') && (
                    <Link href={t('home.header.button1.url')}>
                      <Button
                        text={t('home.header.button1.text')}
                        className='hidden md:block'
                      ></Button>
                    </Link>
                  )}
                  {/* {button2 && (
                <Button text={t('home.header.button2')} light></Button>
              )} */}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  )
}
