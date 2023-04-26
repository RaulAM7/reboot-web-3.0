/* eslint-disable indent */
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
  const current = usePathname()
  const [isLegal, setIsLegal] = useState(false)

  useEffect(() => {
    function navBackground () {
      if (current.startsWith('/legal')) {
        setIsLegal(true)
      }
    }
    navBackground()
  }, [current])

  useEffect(() => {
    function checkLegal () {
      if (current.includes('/legal')) {
        setIsLegal(true)
      }
    }
    checkLegal()
  }, [current])

  const checkForm = () => {
    return current.includes('/applyForm')
  }

  return (
    <Disclosure as="nav" className={`bg-transparent none ${checkForm() ? 'hidden' : ''}`}>
      {({ open }) => (
        <>
          <div className={isLegal ? 'bg-black max-width-full' : 'wrapper'}>
            <div className={`${isLegal ? 'wrapper' : ''} flex h-16 justify-between`}>
              <div className="flex">
                {/* Mobile menu button */}
                <div className="-ml-2 mr-2 flex items-center md:hidden">
                  <Disclosure.Button className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                    <span className="sr-only">Open main menu</span>
                    {open
                      ? <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                      : <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                    }
                  </Disclosure.Button>
                </div>

                {/* LOGO REBOOT */}
                <div className="flex flex-shrink-0 items-center">
                  <Link href="/">
                    <Image
                      className="block h-8 w-auto"
                      src="/logo_reboot.svg"
                      height="50"
                      width="200"
                      priority
                      alt="Reboot Academy Logo"
                    />
                  </Link>
                </div>
              </div>

              <div className="flex items-center">
                <div className="hidden md:flex ml-6  items-center space-x-4 mr-6">
                  {I18N.navigation.map((item) => (
                    <Link
                      key={id()}
                      href={item.href}
                      className={classNames(
                        item.href === current
                          ? 'text-primary font-bold border-b-[1px] border-primary'
                          : 'text-gray-300 hover:border-cyan-800 hover:border-b-[1px] hover:text-white',
                        'px-3 py-2 text-sm font-medium'
                      )}
                      aria-current={item.href === current ? 'page' : undefined}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <div className="flex-shrink-0">
                  <Link href="/applyForm">
                    <Button text="Inscribete" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Disclosure.Panel className="md:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
              {I18N.navigation.map((item) => (
                <Link
                  href={item.href}
                  key={id()}
                  className={classNames(
                    item.href === current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                    'block rounded-md px-3 py-2 text-base font-medium'
                  )}
                  aria-current={item.href === current ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  )
}
