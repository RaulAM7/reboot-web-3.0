'use client'

import { useState, useEffect } from 'react'

import { Disclosure } from '@headlessui/react'
import { v4 as id } from 'uuid'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/Button.js'

import { I18N, classNames } from '@/i18n'
import { usePathname } from 'next/navigation'

export default function NavBar () {
  const [isLegal, setIsLegal] = useState(false)
  const current = usePathname()

  useEffect(() => {
    function checkLegal () {
      if (current.includes('/legal')) {
        setIsLegal(true)
      }
    }
    checkLegal()
  }, [current])

  return (
    <Disclosure as="nav" className="bg-transparent">
      {({ open }) => (
        <>
          <div className={isLegal ? 'bg-black max-width-full' : 'wrapper'}>
            <div className={`${isLegal ? 'wrapper' : ''} flex h-16 justify-between`}>
              <div className="flex">
                <div className="-ml-2 mr-2 flex items-center md:hidden">
                  {/* Mobile menu button */}
                  <Disclosure.Button className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                    <span className="sr-only">Open main menu</span>
                    {open
                      ? (
                      <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                        )
                      : (
                      <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                        )}
                  </Disclosure.Button>
                </div>
                {/* LOGO REBOOT */}
                <div className="flex flex-shrink-0 items-center">
                  <Link href="/">
                    <Image
                      className="block h-8 w-auto lg:hidden"
                      src="/logo_reboot.svg"
                      height="50"
                      alt="Reboot Academy Logo"
                      width="200"
                      priority
                    />
                    <Image
                      className="hidden h-8 w-auto lg:block"
                      src="/logo_reboot.svg"
                      width="200"
                      height="50"
                      priority
                      alt="Reboot Academy Logo"
                    />
                  </Link>
                </div>
              </div>

              <div className="flex items-center">
                 <div className="hidden md:ml-6 md:flex md:items-center md:space-x-4 md:mr-6">
                  {I18N.navigation.map((item) => (
                    <Link
                      key={id()}
                      href={item.href}
                      className={classNames(
                        item.href === current
                          ? 'text-white fo  nt-bold'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                        'rounded-md px-3 py-2 text-sm font-medium'
                      )}
                      aria-current={item.href === current ? 'page' : undefined}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="flex-shrink-0">
                  <Button text="Inscribete"/>
                </div>
                <div className="hidden md:ml-4 md:flex md:flex-shrink-0 md:items-center">

                </div>
              </div>
            </div>
          </div>

          <Disclosure.Panel className="md:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
              {I18N.navigation.map((item) => (
                <Disclosure.Button
                  key={id()}
                  as="Link"
                  href={item.href}
                  className={classNames(
                    item.href === current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                    'block rounded-md px-3 py-2 text-base font-medium'
                  )}
                  aria-current={item.href === current ? 'page' : undefined}
                >
                  {item.name}
                </Disclosure.Button>
              ))}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  )
}
