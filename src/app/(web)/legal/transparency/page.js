'use client'
import NavBar from '@/components/NavBar'

import { I18N } from '@/i18n'

function Cookies () {
  const transparency = I18N.legal.transparency
  const logo = transparency.logo

  const displaySubSections = (arr) => {
    return arr.map((section, idx) => {
      return (
        <section key={idx} className="ml-4">
          <p className="font-semibold">
            {section.title}
          </p>
          <p>
            {section.text}
          </p>
        </section>
      )
    })
  }

  const displaySections = () => {
    return transparency.sections.map((section, idx) => {
      return (
        <section key={idx} className="w-full">
          <header className='bg-black text-white'>
            <p className="mt-4 ml-2 font-bold">
              {section.title}
            </p>
          </header>
          {
            section.subSections
              ? displaySubSections(section.subSections)
              : <section className="ml-4">
                  <p>
                    {section.text}
                  </p>
                </section>
          }
        </section>
      )
    })
  }
  return (
    <>
      <NavBar dark />

      <div className="wrapper legal-text mt-16 mb-16">
        <header className="flex flex-col md:flex-row w-full h-1/6 justify-between">
          <h1 className="font-extrabold sm:text-[80px]/[65px] text-[60px]/[45px]" >{ transparency.title }</h1>
          <img
            className='w-2/5 md:w-1/6 h-auto mt-4 md:mt-0'
            src={logo.img}
            alt={logo.alt}
            style={{ objectFit: 'contain' }}
          />
        </header>
        <section className="w-3/4">
          <p className="mt-4 ml-2">
            { transparency.introduction }
          </p>
        </section>
        { displaySections() }
      </div>
    </>
  )
}

export default Cookies
