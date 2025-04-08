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
            <div key={id()}>
              <h2 className='font-bold text-3xl mt-7' key={id()}>
                {section.title}
              </h2>
              {section.texts.map((point) => (
                <div
                  className=' font-normal mt-4'
                  key={id()}
                  dangerouslySetInnerHTML={{ __html: point }}
                />
              ))}
              <ol className=' ml-8'>
                {section.listItems?.map((list) => (
                  <li key={id()}>
                    {list.title && (
                      <div
                        className='font-bold mt-7'
                        dangerouslySetInnerHTML={{ __html: list.title }}
                      />
                    )}

                    {list.itemsText && (
                      <ol className='list-disc ml-8 mt-2'>
                        {list?.itemsText?.map((text) => (
                          <li
                            className='font-normal mb-2'
                            key={id()}
                            dangerouslySetInnerHTML={{ __html: text }}
                          />
                        ))}
                      </ol>
                    )}
                  </li>
                ))}
              </ol>
              {section.subtext && (
                <div
                  className='font-normal mt-4'
                  dangerouslySetInnerHTML={{ __html: section.subtext }}
                />
              )}
            </div>
          ))}
        </main>
      </div>
    </>
  )
}

export default Privacy
