import { v4 as id } from 'uuid'
import Link from 'next/link'
import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import React from 'react'

export default function PageBootcamps ({ title, masInfo, ediciones }) {
  const { I18N } = useLanguage()

  return (
    <>
      <Heading text={title} />

      <div className='my-0 wrapper-no-padding'>
        {I18N.bootcamps.map((bootcamp, index, array) => (
          <React.Fragment key={id()}>
            {/* TABLET & DESKTOP */}
            <div key={id()}
              className={`max-sm:hidden hover-block py-6 pr-2
              ${array.length - 1 === index ? '' : 'border-b'}  `}
            >
              <div className='md:pr-6'>
                <div className='flex justify-between '>
                  <h3 className='text-4xl md:text-6xl font-extrabold pl-6'>{bootcamp.title}</h3>
                  <Link href={ bootcamp.url === 'soon' ? '/contacto' : `/cursos/${bootcamp.url}`} >
                    <Button text={masInfo} secondary className='px-6'></Button>
                  </Link>
                </div>
                <div className='flex justify-between mt-8 pl-6'>
                  <p>
                    <span className='text-xl md:text-3xl font-semibold'>{ediciones}: </span>
                    {bootcamp.editions
                      .map((edition, idx, arr) => (
                        <React.Fragment key={id()}>
                          <span key={id()} className='text-xl md:text-3xl font-light'>{edition.title}</span>
                          {idx !== arr.length - 1 && ' - '}
                        </React.Fragment>
                      ))
                    }
                  </p>
                  <p className='text-secondary text-xl md:text-3xl font-semibold'>
                    {`${bootcamp.mode} / ${bootcamp.duration}`}
                  </p>
                </div>
              </div>
            </div>

            {/* MOBILE */}
            <div key={id()}
              className={`sm:hidden hover-block py-6 pr-2
              ${array.length - 1 === index ? '' : 'border-b'}  `}
            >
              <div className='md:pr-6'>
                <div className='flex flex-col justify-between pl-6'>
                  <h3 className='text-2xl font-semibold '>{bootcamp.title}</h3>
                  <p className='pt-3'>
                    <span className='font-semibold'>{ediciones}: </span>
                    {bootcamp.editions
                      .map((edition, idx, arr) => (
                        <React.Fragment key={id()}>
                          <span key={id()} className='font-light'>{edition.title}</span>
                          {idx !== arr.length - 1 && ' - '}
                        </React.Fragment>
                      ))
                    }
                  </p>
                  <p className='text-secondary text-sm pt-2'>
                    {`${bootcamp.mode} / ${bootcamp.duration}`}
                  </p>
                  <p>
                    <Link href={`/cursos/${bootcamp.url}`} >
                      <Button text={masInfo} secondary className='px-6 mt-6'></Button>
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
