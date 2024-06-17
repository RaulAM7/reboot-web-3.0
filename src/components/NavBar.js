'use client'

import { v4 as id } from 'uuid'

import { Fragment, useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Disclosure } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Button from '@/components/Button.js'
import NavBarDropdown from './NavBarDropdown'
import HiringButton from './HiringButton'

import { classNames } from '@/utils/'
// import { I18N } from '@/i18n'
// import SelectLanguage from './SelectLanguage'
// import useLanguage from '@/hooks/useLanguage'
import { I18NESP } from '@/i18n/ES'
import { I18NENG } from '@/i18n/EN'
import ToggleLanguage from './ToggleLanguage'

export default function NavBar ({ hidden, dark, fn, btnText }) {
  let lang
  if (typeof window !== 'undefined') {
    lang = localStorage?.getItem('lang') || 'Español'
  } else {
    lang = 'Español'
  }
  // const [selected, setSelected] = useState()
  const [language, setLanguage] = useState(lang)
  const I18N = language === 'Español' ? I18NESP : I18NENG
  // const { I18N } = useLanguage()
  const current = usePathname()

  let page
  const learnOptions = ['learn', 'cursos']
  const talentOptions = ['talent', 'kit-digital']
  const edtechOptions = ['edtech']

  if (typeof window !== 'undefined') {
    page = localStorage?.getItem('option')
    if (learnOptions.some(o => current?.slice(1).includes(o))) {
      page = 'learn'
      localStorage.option = page
    } else if (talentOptions.some(o => current?.slice(1).includes(o))) {
      page = 'talent'
      localStorage.option = page
    } else if (edtechOptions.some(o => current?.slice(1).includes(o))) {
      page = 'edtech'
      localStorage.option = page
    }
  } else {
    page = 'learn'
  }

  const navigation = I18N.navigation[page] || []
  const common = I18N.navigation.common

  const handleClick = (lang) => {
    setLanguage(lang)
    localStorage.setItem('lang', lang)
    window.location.reload()
  }

  const checkLang = (l) => {
    return l === language ? 'bg-primary' : 'border border-primary text-primary'
  }

  const checkLogo = () => {
    switch (page) {
      case 'learn':
        return '/landing_images/academy_title.svg'
      case 'talent':
        return '/landing_images/reboot_talent_title.svg'
      case 'edtech':
        return '/landing_images/edTech_title.svg'
    }
  }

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
                      src={checkLogo()}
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
                  {
                    page === 'learn' &&
                    <NavBarDropdown
                      item={I18N.navigation[page][0]}
                      current={current}
                      list={I18N.bootcamps.filter(
                        (item) => item.title !== `${I18N.misc.soon}`
                      )}
                    />
                  }
                  {navigation.map(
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
                  {common.map(
                    (item) =>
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
                  )}
                  {/* <SelectLanguage /> */}
                  <ToggleLanguage handleButton={handleClick} checkStyle={checkLang}/>
                  {/* <div className="self-start">
                    <button
                      className={`rounded px-2 mr-2 ${checkLang('Español')}`}
                      onClick={() => handleClick('Español')}
                    >
                      ES
                    </button>
                    <button
                      className={`rounded px-2 ${checkLang('English')}`}
                      onClick={() => handleClick('English')}>
                      EN
                    </button>
                  </div> */}
                </div>

                <div className='flex-shrink-0'>
                  {
                    page === 'learn'
                      ? <Link href='/applyForm'>
                          <Button narrow text={I18N.misc.buttons.register} />
                        </Link>
                      : page === 'talent'
                        ? <HiringButton text={I18N.misc.buttons.talent} narrow />
                        : <Link href='/contacto'>
                            <Button narrow text={I18N.edtech.heading.buttonText} />
                          </Link>
                  }
                </div>
              </div>
            </div>
          </div>

          <Disclosure.Panel className='md:hidden'>
            {/* <SelectLanguage /> */}
            <ToggleLanguage handleButton={handleClick} checkStyle={checkLang} />
            {/* <div className="self-start">
              <button
                className={`rounded px-2 mr-2 ${checkLang('Español')}`}
                onClick={() => handleClick('Español')}
              >
                ES
              </button>
              <button
                className={`rounded px-2 ${checkLang('English')}`}
                onClick={() => handleClick('English')}>
                EN
              </button>
            </div> */}
            <div className='space-y-1 px-2 pb-3 pt-2 bg-black sm:px-3'>
              {navigation.map((item) => (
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
              {common.map((item) => (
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
