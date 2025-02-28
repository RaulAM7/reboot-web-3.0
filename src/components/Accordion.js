'use client'
import { v4 as id } from 'uuid'
import { Disclosure } from '@headlessui/react'
import { MinusSmallIcon, PlusSmallIcon } from '@heroicons/react/24/outline'
import { useTranslation } from 'react-i18next'

export default function Accordion ({ items }) {
  const { t } = useTranslation()
  return (
    <>
      {items && (
        <div className='bg-creme'>
          <div className='divide-y divide-gray-900/10'>
            <dl className='divide-y divide-gray-900/10'>
              {items.map((i) => (
                <Disclosure as='div' key={id()}>
                  {({ open }) => (
                    <>
                      <dt
                        className={`paddingBody px-6 flex items-center p-2 ${
                          open ? 'border-primary' : 'border-transparent'
                        }`}
                      >
                        <Disclosure.Button className='flex w-full items-center justify-between text-left text-black '>
                          <span className='text-2xl py-7 lg:text-4xl font-bold leading-7'>
                            {i.title}
                          </span>
                          <span className='flex items-center'>
                            {open
                              ? (
                              <MinusSmallIcon
                                className='h-10 w-10'
                                aria-hidden='true'
                              />
                                )
                              : (
                              <PlusSmallIcon
                                className='h-10 w-10'
                                aria-hidden='true'
                              />
                                )}
                          </span>
                        </Disclosure.Button>
                      </dt>
                      <Disclosure.Panel
                        as='dd'
                        className={`paddingBody px-6 ${
                          open
                            ? 'border-primary bg-whiteCreme py-6 md:py-14 3xl:bg-creme'
                            : 'border-transparent'
                        }`}
                      >
                        {/* HAY DOS CASOS: EL PRIMERO ES PARA AÑOS DONDE TODAS LAS SUBVENCIONES ESTÁN EN UN SOLO PDF, Y EL SEGUNDO CASO PARA LOS DESGLOSES DE SUBVENCIONES EN UN AÑO DONDE HAY UN PDF FOR SUBVENCIÓN */}
                        {i.text && (
                          !i.isSubventions
                            ? i.text.map(t => (
                              <p
                                key={id()}
                                className='text-base mb-4 last:mb-0 lg:text-2xl text-black'
                              >
                                {t}
                              </p>
                            ))
                            : i.text?.map(s => (
                            <div key={id()}>
                              <span
                                className='text-base last:mb-0 lg:text-2xl text-black'
                              >
                                {s.text}
                              </span>
                              <a
                                href={s.link}
                                className='px-7 text-blue-700 text-xl'
                                download
                              >
                                {t('misc.buttons.download')}
                              </a>
                            </div>
                            )))
                        }
                        {i.linkText &&
                          i.linkText.map((d) => (
                            <p
                              key={id()}
                              className='my-4 px-7 text-base lg:text-2xl text-black'
                              dangerouslySetInnerHTML={{ __html: d }}
                            ></p>
                          ))}
                        {i.link && (
                          <>
                            <a
                              href={i.link}
                              className='px-7 mt-0 mb-8 text-blue-700 text-xl'
                              download
                            >
                              {t('misc.buttons.download')}
                            </a>
                          </>
                        )}
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              ))}
            </dl>
          </div>
        </div>
      )}
    </>
  )
}
