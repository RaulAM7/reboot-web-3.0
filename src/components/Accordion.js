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
                        className={`paddingBody flex items-center p-2 hover:border-primary border-l-4 ${
                          open ? 'border-primary' : 'border-transparent'
                        }`}
                      >
                        <Disclosure.Button className='flex w-full items-center justify-between text-left text-black '>
                          <span className='text-xl py-7  lg:text-[40px] font-bold leading-7'>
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
                        className={` paddingBody border-l-4 ${
                          open
                            ? 'border-primary bg-whiteCreme py-14 '
                            : 'border-transparent'
                        }`}
                      >
                        {i.text &&
                          i.text.map((t) => (
                            <p
                              key={id()}
                              className='text-base mb-4 last:mb-0 lg:text-xl  text-black'
                            >
                              {t}
                            </p>
                          ))}
                        {i.linkText &&
                          i.linkText.map((d) => (
                            <p
                              key={id()}
                              className='my-4 px-7  text-base lg:text-xl text-black'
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
