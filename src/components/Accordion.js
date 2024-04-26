'use client'
import { v4 as id } from 'uuid'
import { Disclosure } from '@headlessui/react'
import { MinusSmallIcon, PlusSmallIcon } from '@heroicons/react/24/outline'
import useLanguage from '@/hooks/useLanguage'

export default function Accordion ({ items }) {
  const { I18N } = useLanguage()
  return (
    <>
      {
        items &&
        <div className="bg-white">
            <div className="divide-y divide-gray-900/10">
              <dl className="divide-y divide-gray-900/10">
              {items.map((i) => (
                  <Disclosure as="div" key={ id() } >
                    {({ open }) => (
                      <>
                        <dt className={`px-8 flex items-center  hover:border-primary border-l-4 ${open ? 'border-primary' : 'border-transparent'}`}>
                          <Disclosure.Button className="flex w-full items-center justify-between text-left text-black ">
                            <span className="text-xl lg:text-3xl py-4 font-bold leading-7">
                              {i.title}
                            </span>
                            <span className="ml-6 flex items-center">
                              {open
                                ? (
                                <MinusSmallIcon className="h-6 w-6" aria-hidden="true" />
                                  )
                                : (
                                <PlusSmallIcon className="h-6 w-6" aria-hidden="true" />
                                  )}
                            </span>
                          </Disclosure.Button>
                        </dt>
                        <Disclosure.Panel as="dd" className={`py-3 border-l-4 ${open ? 'border-primary bg-gray-200' : 'border-transparent'}`}>
                          { i.text && i.text.map(t =>
                            <p key={id()} className="my-4 px-7 text-base lg:text-xl text-black">{ t }</p>
                          )}
                          {i.linkText && i.linkText.map(d =>
                            <p
                              key={id()}
                              className="my-4 px-7 text-base lg:text-xl text-black" dangerouslySetInnerHTML={{ __html: d }}
                            ></p>
                          )}
                          {
                            i.link &&
                            <>
                              <a
                                href={i.link}
                                className='px-7 mt-0 mb-8 text-blue-700 text-xl'
                                download
                              >
                              {I18N.misc.buttons.download}
                              </a>
                            </>
                          }
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>
              ))}
              </dl>
            </div>
        </div>
      }
    </>
  )
}
