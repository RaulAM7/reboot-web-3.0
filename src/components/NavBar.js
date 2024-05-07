'use client'

import { v4 as id } from 'uuid'

import { Fragment } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Disclosure } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Button from '@/components/Button.js'
import NavBarDropdown from './NavBarDropdown'

import { classNames } from '@/utils/'
// import { I18N } from '@/i18n'
import SelectLanguage from './SelectLanguage'
import useLanguage from '@/hooks/useLanguage'

export default function NavBar ({ hidden, dark }) {
  const { I18N } = useLanguage()
  const current = usePathname()

  return (
    <Disclosure
      as='nav'
      className={`bg-transparent none ${hidden ? 'hidden' : ''}`}
    >
      {({ open }) => (
        <>
          <div className={dark ? 'bg-black max-width-full' : 'wrapper'}>
            <div
              className={`${dark ? 'wrapper' : ''} flex h-16 justify-between`}
            >
              <div className='flex'>
                {/* Mobile menu button */}
                <div className='-ml-2 mr-2 flex items-center md:hidden'>
                  <Disclosure.Button className='inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white'>
                    <span className='sr-only'>Open main menu</span>
                    {open
                      ? <XMarkIcon className='block h-6 w-6' aria-hidden='true' />
                      : <Bars3Icon className='block h-6 w-6' aria-hidden='true' />
                    }
                  </Disclosure.Button>
                </div>

                {/* LOGO REBOOT */}
                <div className='flex  items-center'>
                  <Link href='/'>
                    <Image
                      className='block h-6 md:h-8 lg:w-auto'
                      src='/logo_reboot2.svg'
                      height='50'
                      width='200'
                      priority
                      alt='Reboot Academy Logo'
                    />
                  </Link>
                </div>
              </div>

              <div className='flex items-center'>
                <div className='hidden md:flex ml-6  items-center space-x-4 mr-6'>
                  <NavBarDropdown
                    item={I18N.navigation[0]}
                    current={current}
                    list={I18N.bootcamps.filter(
                      (item) => item.title !== `${I18N.misc.soon}`
                    )}
                  />
                  {I18N.navigation.map(
                    (item) =>
                      item.name !== 'Bootcamps' && (
                        <Link
                          key={id()}
                          href={item.href}
                          className={classNames(
                            item.href === current
                              ? 'text-primary font-bold border-b-[1px] border-primary'
                              : 'text-gray-300 hover:border-cyan-800 hover:border-b-[1px] hover:text-white',
                            'px-3 py-2 text-lg md:text-xl font-medium'
                          )}
                          aria-current={
                            item.href === current ? 'page' : undefined
                          }
                        >
                          {item.name}
                        </Link>
                      )
                  )}
                  <SelectLanguage />
                </div>

                <div className='flex-shrink-0'>
                  <Link href='/applyForm'>
                    <Button narrow text={I18N.misc.buttons.register} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Disclosure.Panel className='md:hidden'>
            <SelectLanguage />
            <div className='space-y-1 px-2 pb-3 pt-2 bg-black sm:px-3'>
              {I18N.navigation.map((item) => (
                <Link
                  href={item.href}
                  key={id()}
                  className={classNames(
                    item.href === current
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white',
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
