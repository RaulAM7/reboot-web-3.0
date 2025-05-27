'use client'
import NavBar from '@/components/NavBar'
import { useTranslation } from 'react-i18next'
import { v4 as id } from 'uuid'

export default function Notice () {
  const { t } = useTranslation()
  const notice = t('legal.notice', { returnObjects: true })
  return (
    <>
      <NavBar white />
      <div className='paddingBody px-6 py-6 md:py-20 text-xl leading-[1]'>
        <header>
          <h1 className='font-extrabold text-6xl md:text-7xl mb-7'>
            {notice.title}
          </h1>
        </header>
        <main className='lg:w-2/3'>
          {notice.sections.map((section, index, array) => (
            <div key={id()}>
              <h2 className='font-bold text-3xl mt-7' key={id()}>
                {section.title}
              </h2>
              {section.texts.map((point) => (
                <p
                  className='font-normal mt-4'
                  key={id()}
                  dangerouslySetInnerHTML={{ __html: point }}
                />
              ))}
              {section.titleData && (
                <div>
                  <p className='font-bold mt-7' key={id()}>
                    {section.titleData}
                  </p>
                  <p>{section.titleDataText}</p>
                  <div className='ml-6'>
                    <p className='font-bold mt-7' key={id()}>
                      {section.identificationData.title}
                    </p>
                    {section.identificationData.texts.map((point) => (
                      <p className=' font-normal' key={id()}>
                        {point}
                      </p>
                    ))}
                  </div>
                  <p className=' mt-7' key={id()}>
                    {section.identificationData.subText}
                  </p>
                </div>
              )}

              {section?.listText && (
                <ol className='list-[upper-alpha] ml-6 mt-4'>
                  {section.listText.map((list) => (
                    <li className='font-normal mb-4' key={id()}>
                      <div dangerouslySetInnerHTML={{ __html: list.titleList }} />

                      {list.itemList && (
                        <ol className='list-[lower-alpha] ml-6 mt-2 mb-4'>
                          {list.itemList.map((item) => (
                            <li
                              className='font-normal'
                              key={id()}
                              dangerouslySetInnerHTML={{ __html: item }}
                            />
                          ))}
                        </ol>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </main>
      </div>
    </>
  )
}
