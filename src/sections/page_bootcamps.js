import { v4 as id } from 'uuid'
import Link from 'next/link'
import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
// import { I18N } from '@/i18n'
import React from 'react'
import { useTranslation } from 'react-i18next'

export default function PageBootcamps () {
  const { t } = useTranslation('')

  const bootcamps = t('bootcamps', { returnObjects: true })

  return (
    <>
      <Heading text={t('home.bootcamps.title')} />

      <div className='my-0 bg-creme'>
        {bootcamps &&
          bootcamps.map((bootcamp, index, array) => (
            <React.Fragment key={id()}>
              {/* TABLET & DESKTOP */}
              <div
                key={id()}
                className={
                  'max-sm:hidden py-12 paddingBody bg-creme border-b border-b-black'
                }
              >
                <div className=''>
                  <div className='flex justify-between '>
                    <h3 className='text-4xl md:text-5xl lg:w-[70%] xl:w-[90%] lg:text-6xl font-extrabold '>
                      {bootcamp.title}
                    </h3>
                    <Link
                      href={
                        bootcamp.url === 'soon'
                          ? '/contacto'
                          : `/cursos/${bootcamp.url}`
                      }
                    >
                      <Button
                        text={t('home.bootcamps.masInfo')}
                        secondary
                        className='px-7'
                      ></Button>
                    </Link>
                  </div>
                  <div className='flex justify-between mt-8 '>
                    <p>
                      <span className='text-xl md:text-2xl lg:text-3xl font-semibold'>
                        {t('home.bootcamps.ediciones')}:{' '}
                      </span>
                      {bootcamp.editions.map((edition, idx, arr) => (
                        <React.Fragment key={id()}>
                          <span
                            key={id()}
                            className='text-xl md:text-2xl lg:text-3xl font-light'
                          >
                            {edition.title}
                          </span>
                          {idx !== arr.length - 1 && ' - '}
                        </React.Fragment>
                      ))}
                    </p>
                    <p className='text-secondary text-xl md:text-2xl lg:text-3xl font-semibold'>
                      {`${bootcamp.mode} / ${bootcamp.duration}`}
                    </p>
                  </div>
                </div>
              </div>

              {/* MOBILE */}
              <div
                key={id()}
                className='bg-creme sm:hidden hover-block py-6 pr-2 border-b border-black'
              >
                <div className='md:pr-6'>
                  <div className='flex flex-col justify-between pl-6'>
                    <h3 className='text-3xl font-extrabold '>
                      {bootcamp.title}
                    </h3>
                    <p className='pt-3'>
                      <span className='text-xl font-extrabold'>
                        {t('home.bootcamps.ediciones')}:{' '}
                      </span>
                      {bootcamp.editions.map((edition, idx, arr) => (
                        <React.Fragment key={id()}>
                          <span key={id()} className='font-light text-2xl'>
                            {edition.title}
                          </span>
                          {idx !== arr.length - 1 && ' - '}
                        </React.Fragment>
                      ))}
                    </p>
                    <p className='text-secondary font-extrabold text-xl pt-2'>
                      {`${bootcamp.mode} / ${bootcamp.duration}`}
                    </p>
                    <p>
                      <Link href={`/cursos/${bootcamp.url}`}>
                        <Button
                          text={t('home.bootcamps.masInfo')}
                          secondary
                          narrow
                          className='mt-6'
                        ></Button>
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </React.Fragment>
          ))}
      </div>
    </>
  )
};
