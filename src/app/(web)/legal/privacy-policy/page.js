'use client'
import NavBar from '@/components/NavBar'
import { useTranslation } from 'react-i18next'
import { v4 as id } from 'uuid'

function Privacy () {
  const { t } = useTranslation()
  const privacyPolicy = t('legal.privacy_policy', { returnObjects: true })

  return (
    <>
      <NavBar white />

      <div className='paddingBody px-6 py-6 md:py-20 text-xl leading-[1]'>
        <header>
          <h1 className='font-extrabold text-6xl md:text-7xl mb-7'>
            {privacyPolicy.title}
          </h1>
        </header>

        <main className='lg:w-2/3'>
          {privacyPolicy.texts.map((section, index, array) => (
            <div
              key={id()}
            >
              <h2 className='font-bold text-3xl mt-7' key={id()}>
                {section.title}
              </h2>
              {section.texts.map((point) => (
                <p className=' font-normal mt-4' key={id()}>
                  {point}
                </p>
              ))}
            </div>
          ))}
        </main>
      </div>
    </>
  )
}

export default Privacy
