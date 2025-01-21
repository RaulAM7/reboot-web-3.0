import Button from '@/components/Button.js'
import NavBar from '@/components/NavBar.js'
import Link from 'next/link'
import { v4 as id } from 'uuid'
import { useTranslation } from 'react-i18next'

export default function PageHeader () {
  const { t } = useTranslation('index')

  return (
    <div
      className='h-[720px] md:h-[700px] lg:h-[775px] bg-black opacity-[0.99] '
      style={{
        backgroundImage: 'url(\'/landing_images/headerHome.png\')',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <NavBar />

      <main className='h-[675px]'>
        <div className='px-8 lg:px-16 flex items-center h-full'>
          {/* TEXT LEFT */}
          <div className='w-[90%] sm:w-96 md:w-[36rem] text-white py-16 md:py-10'>
            <h1
              className='text-6xl md:text-7xl font-extrabold leading-[65px]'
              dangerouslySetInnerHTML={{ __html: t('home.header.title') }}
            ></h1>
            {t('home.header.text') &&
              t('home.header.text', { returnObjects: true }).map((p) => (
                <h2
                  key={id()}
                  className='text-base md:text-xl mt-6 md:mr-14 font-normal text-justify'
                  dangerouslySetInnerHTML={{ __html: p }}
                ></h2>
              ))}

            <div className='flex mt-6 space-between gap-5'>
              {t('home.header.button') && (
                <Link href={t('home.header.button1.url')}>
                  <Button text={t('home.header.button1.text')}></Button>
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
  )
}
