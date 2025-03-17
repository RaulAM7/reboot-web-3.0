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

  const talentOrAcademy = t('talentOrAcademy', { returnObjects: true })
    .filter(option =>
      current !== '/talent'
        ? option.href === '/talent'
        : option.href === '/')

  const optionsNav = t('navigation', { returnObjects: true })

  const bootcamps = t('bootcamps', { returnObjects: true })
  const handleClick = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('i18nextLng', lang)
    setI18NLanguage(lang)
  }

  const checkLang = (l) => {
    return l === currentLang
      ? 'bg-primary border border-transparent'
      : 'border border-primary text-primary cursor-pointer'
  }

  return (
    <Disclosure
      as='nav'
      className={`relative mx-auto max-w-[1900px] top-0 bg-transparent flex items-center min-h-[110px] md:border-b-[0.4px] md:border-b-white/40 ${
        hidden ? 'hidden' : ''
      }`}
    >
      {({ open }) => (
        <>
          <div
            className={
              dark
                ? 'bg-black max-width-full px-6 md:px-12 lg:px-16'
                : 'w-full px-6 md:px-12 lg:px-16'
            }
          >
            <div
              className={`${
                dark ? 'bg-black max-width-full' : ''
              } flex h-16 justify-between md:flex-wrap 2xl:flex-nowrap`}
            >
              <div className='flex justify-between w-full 3xl:w-fit '>
                {/* LOGO REBOOT */}
                <div className='flex items-center mr-3'>
                  <Link href={current !== '/talent' ? '/' : '/talent'}>
                    <Image
                      className={`block h-7 w-auto ${
                        current === '/talent' ? 'cursor-default' : ''
                      }`}
                      src={
                        white
                          ? '/logos/RB_logoBLACK.svg'
                          : checkLogo(current.split('/')[1])
                      }
                      height='50'
                      width='250'
                      priority
                      alt='Reboot Academy Logo'
                    />
                  </Link>
                </div>

                {/* Mobile menu button */}
                <div className='flex items-center xl:hidden'>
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
                        className='block h-10 w-10 '
                        aria-hidden='true'
                      />
                        )
                      : (
                      <Bars3Icon
                        className='block h-10 w-10'
                        aria-hidden='true'
                      />
                        )}
                  </Disclosure.Button>
                </div>
              </div>

              <div className='flex items-center md:justify-between 2xl:justify-end w-fit xl:w-full '>
                <div className='hidden xl:flex items-center min-w-fit gap-4'>
                  {talentOrAcademy.map((o) => (
                    <Link
                      key={id()}
                      href={o.href}
                      className={classNames(
                        o.href === current
                          ? 'text-primary font-bold border-b-[1px] border-primary'
                          : `${
                              white
                                ? 'text-black hover:text-primary'
                                : 'text-gray-400 hover:text-primary'
                            }`,
                        'lg:px-1 py-2 text-lg lg:text-2xl font-medium min-w-fit'
                      )}
                      aria-current={o.href === current ? 'page' : undefined}
                    >
                      {o.name}
                    </Link>
                  ))}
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
                                      ? 'text-black hover:text-primary'
                                      : 'text-gray-400 hover:text-primary'
                                  }`,
                              'lg:px-1 py-2 text-lg lg:text-2xl font-medium'
                            )}
                            aria-current={
                              item.href === current ? 'page' : undefined
                            }
                          >
                            {item.name}
                          </Link>
                        )
                    )}
                </div>
                <div className='flex w-fit items-center'>
                  <ToggleLanguage
                    handleButton={handleClick}
                    checkStyle={checkLang}
                    extraStyles='hidden xl:flex'
                  />

                  <div className='hidden xl:flex flex-col lg:flex-row gap-2 '>
                    {current === '/talent' || current === '/asesor-digital'
                      ? (
                      <HiringButton
                        narrow
                        text={t('misc.buttons.talent')}
                        consulting={current === '/asesor-digital'}
                      />
                        )
                      : (
                      <>
                        <Link href='/applyForm'>
                          <Button
                            narrow
                            text={t('misc.buttons.register')}
                            className={'w-full'}
                          />
                        </Link>
                      </>
                        )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Disclosure.Panel
            className='flex flex-col items-center
           absolute w-full top-[110px] z-10 border-b-[0.4px] border-b-[#FFFFFF] xl:hidden bg-black py-8'
          >
            <div
              className='space-y-1 w-full flex flex-col items-center
             px-2 pb-3 pt-2 bg-black sm:px-3'
            >
              {talentOrAcademy.map((item) => (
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
            </div>
            {/* <SelectLanguage /> */}
            <ToggleLanguage
              handleButton={handleClick}
              checkStyle={checkLang}
              extraStyles='flex mt-3 mb-5'
            />
            <div className='flex flex-row justify-center w-full px-10 xl:hidden gap-6 mt-4'>
              {current === '/talent' || current === '/asesor-digital'
                ? (
                <HiringButton
                  text={t('misc.buttons.talent')}
                  narrow
                  consulting={current === '/asesor-digital'}
                />
                  )
                : (
                <>
                  <Link href='/applyForm'>
                    <Button
                      text={t('misc.buttons.register')}
                      narrow
                      className={'w-full px-8'}
                    />
                  </Link>
                </>
                  )}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  )
}
