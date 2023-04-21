'use client'
import { v4 as id } from 'uuid'
import { Disclosure } from '@headlessui/react'
import { MinusSmallIcon, PlusSmallIcon } from '@heroicons/react/24/outline'

export default function Accordion ({ items }) {
  return (
    <div className="bg-white">
        <div className="divide-y divide-gray-900/10">
          <dl className="divide-y divide-gray-900/10">
            {items.map((i) => (
              <Disclosure as="div" key={ id() } >
                {({ open }) => (
                  <>
                    <dt className='h-20 px-8 flex items-center bg-creme'>
                      <Disclosure.Button className="flex w-full items-start justify-between text-left text-black">
                        <span className="text-xl lg:text-2xl font-bold leading-7">{i.title}</span>
                        <span className="ml-6 flex h-7 items-center">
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
                    <Disclosure.Panel as="dd" className="mt-2 p-10">
                      { i && i.text.map(t =>
                        <p key={ id() } className="my-4 text-base lg:text-xl leading-4 text-black">{ t }</p>
                      )}
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            ))}
          </dl>
        </div>
    </div>
  )
}
