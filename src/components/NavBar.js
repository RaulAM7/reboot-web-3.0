'use client'

import { v4 as id } from 'uuid'

import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Disclosure } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Button from '@/components/Button.js'
import NavBarDropdown from './NavBarDropdown'
import HiringButton from './HiringButton'

import { classNames, checkLogo } from '@/utils/'
import ToggleLanguage from './ToggleLanguage'
import useLanguage from '@/hooks/useLanguage'
import { useTranslation } from 'react-i18next'

export default function NavBar ({ hidden, dark, white, fn, btnText }) {
  const { t, i18n } = useTranslation('index')
  const { setLanguage: setI18NLanguage, currentLang } = useLanguage()

  const current = usePathname()
  const optionsNav = t('navigation', { returnObjects: true })

  const bootcamps = t('bootcamps', { returnObjects: true })
  const handleClick = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('lang', lang)
    setI18NLanguage(lang)
  }

  const checkLang = (l) => {
    return l === currentLang
      ? 'bg-primary border border-transparent cursor-none'
      : 'border border-primary text-primary cursor-pointer'
  }

  return (
    <Disclosure
      as='nav'
      className={`relative top-0 bg-transparent flex items-center min-h-[110px] md:border-b-[0.4px] md:border-b-[#FFFFFF] ${
        hidden ? 'hidden' : ''
      }`}
    >
      {({ open }) => (
        <>
          <div
            className={
              dark ? 'bg-black max-width-full' : 'w-full px-8 lg:paddingBody'
            }
          >
            <div
              className={`${
                dark ? 'bg-black max-width-full' : ''
              } flex h-16 justify-between`}
            >
              <div className='flex'>
                {/* Mobile menu button */}
                <div className='-ml-2 mr-2 flex items-center md:hidden'>
                  <Disclosure.Button
                    className={`inline-flex items-center justify-center rounded-md p-2 ${
                      white
                        ? 'text-black hover:bg-gray-700 hover:text-white'
                        : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                    } focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white`}
                  >
                    <span className='sr-only'>Open main menu</span>
                    {open
                      ? (
                      <XMarkIcon
                        className='block h-6 w-6 '
                        aria-hidden='true'
                      />
                        )
                      : (
                      <Bars3Icon className='block h-6 w-6' aria-hidden='true' />
                        )}
                  </Disclosure.Button>
                </div>

                {/* LOGO REBOOT */}
                <div className='flex items-center ml-4 md:ml-0'>
                  <Link href='/'>
                    <Image
                      className='block h-7 md:h-7 lg:w-auto'
                      src={
                        white
                          ? '/logos/RB_logoBLACK.svg'
                          : checkLogo(current.split('/')[1])
                      }
                      height='50'
                      width='200'
                      priority
                      alt='Reboot Academy Logo'
                    />
                  </Link>
                </div>
              </div>

              <div className='flex items-center'>
                <div className='hidden md:flex items-center md:space-x-4'>
                  <NavBarDropdown
                    item={optionsNav && optionsNav[0]}
                    current={current}
                    white={white}
                    list={
                      Array.isArray(bootcamps) &&
                      bootcamps?.filter(
                        (item) => item.title !== `${t('misc:soon')}`
                      )
                    }
                  />
                  {Array.isArray(optionsNav) &&
                    optionsNav.map(
                      (item) =>
                        item.name !== 'Bootcamps' && (
                          <Link
                            key={id()}
                            href={item.href}
                            className={classNames(
                              item.href === current
                                ? 'text-primary font-bold border-b-[1px] border-primary'
                                : `${
                                    white
                                      ? 'text-black hover:bg-gray-300'
                                      : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                  }`,
                              'px-3 py-2 text-xl md:text-2xl font-medium'
                            )}
                            aria-current={
                              item.href === current ? 'page' : undefined
                            }
                          >
                            {item.name}
                          </Link>
                        )
                    )}
                  {/*  {common.map((item) => (
                    <Link
                      key={id()}
                      href={item.href}
                      className={classNames(
                        item.href === current
                          ? 'text-primary font-bold border-b-[1px] border-primary'
                          : 'text-gray-300 hover:border-cyan-800 hover:border-b-[1px] hover:text-white',
                        'px-3 py-2 text-lg md:text-xl font-medium'
                      )}
                      aria-current={item.href === current ? 'page' : undefined}
                    >
                      {item.name}
                    </Link>
                  ))} */}
                  {/* <SelectLanguage /> */}
                </div>
                <ToggleLanguage
                  handleButton={handleClick}
                  checkStyle={checkLang}
                  extraStyles='hidden md:flex mr-6'
                />

                <div className='flex flex-col lg:flex-row gap-2'>
                  {current === '/talent'
                    ? (
                    <HiringButton text={t('misc.buttons.talent')} narrow />
                      )
                    : (
                    <>
                      {current !== '/contacto' && (
                        <Link href='/talent'>
                          <Button
                            narrow
                            text={t('misc.buttons.hiring')}
                            className={'lg:h-[40px] w-full sm:line-clamp-1 '}
                          />
                        </Link>
                      )}
                      <Link href='/applyForm'>
                        <Button
                          narrow
                          text={t('misc.buttons.register')}
                          className={'h-[40px] w-full'}
                        />
                      </Link>
                    </>
                      )}
                </div>
              </div>
            </div>
          </div>

          <Disclosure.Panel className='absolute w-full top-[110px] z-10 border-b-[0.4px] border-b-[#FFFFFF] md:hidden '>
            {/* <SelectLanguage /> */}
            <ToggleLanguage
              handleButton={handleClick}
              checkStyle={checkLang}
              extraStyles='flex mb-6'
            />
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
              {Array.isArray(optionsNav) &&
                optionsNav.map((item) => (
                  <Link
                    href={item.href}
                    key={id()}
                    className={classNames(
                      item.href === current
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-300 hover:text-primary',
                      'block rounded-md px-3 py-2 text-xl font-medium'
                    )}
                    aria-current={item.href === current ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                ))}
              {/* {common.map((item) => (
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
              ))} */}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  )
}
