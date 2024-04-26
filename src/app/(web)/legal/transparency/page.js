'use client'
import { v4 as id } from 'uuid'
import { useState } from 'react'
import NavBar from '@/components/NavBar'
import Accordion from '@/components/Accordion'
import Heading from '@/components/Heading'
import SearchBar from '@/components/SearchBar'

// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'

function Transparency () {
  const { I18N } = useLanguage()
  const transparency = I18N.legal.transparency
  const logo = transparency.logo

  const [search, setSearch] = useState({})
  const [searchValue, setSearchValue] = useState('')

  const isSearch = () => {
    if (Object.keys(search).length === 0 && !searchValue) {
      return transparency.sections
    } else if (Object.keys(search).length !== 0) {
      return search
    } else {
      return []
    }
  }

  const displayHeaders = () => {
    return isSearch().map(section => {
      return (
        <>
          <Heading
            key={id()}
            text={ section.title }
          />
          <Accordion items={section.subSections} />
          {
            section.link &&
            <a
              href={section.link}
              className='pl-9 mt-0 mb-8 text-blue-700 text-xl'
              download
            >
                {I18N.misc.buttons.download }
            </a>
          }
          {
            section.updated &&
            <p className='pl-9 my-8 text-gray-500'>
                {I18N.misc.buttons.date } { section.updated }
            </p>
          }
        </>
      )
    })
  }

  const handleChange = (e) => {
    const searchValue = e.target.value.toLowerCase()

    const result = transparency?.sections.filter(section => {
      const titleMatch = section.title?.toLowerCase().includes(searchValue)

      const subSectionMatch = section.subSections.some(subSection =>
        subSection.title.toLowerCase().includes(searchValue)
      )

      return titleMatch || subSectionMatch
    })

    setSearch(result)
    setSearchValue(e.target.value)
  }

  return (
    <>
      <NavBar dark />

      <div className="wrapper legal-text mt-16 mb-16">
        <header className="flex flex-col md:flex-row w-full h-1/6 justify-between">
          <h1 className="font-extrabold sm:text-[80px]/[65px] text-[60px]/[45px]" >
            {transparency.title}
          </h1>
          <img
            className='w-2/5 md:w-1/6 h-auto mt-4 md:mt-0'
            src={logo.img}
            alt={logo.alt}
            style={{ objectFit: 'contain' }}
          />
        </header>
        <section className="w-3/4 mb-4">
          <p className="mt-4 ml-2"
            dangerouslySetInnerHTML={{ __html: transparency.introduction }}
          >
          </p>
        </section>
        <p className='pl-2 my-8 text-gray-500'>
          Fecha de última actualización: {transparency.updated}
        </p>
        <SearchBar searchValue={handleChange}/>
        { transparency?.sections && displayHeaders() }
      </div>
    </>
  )
}

export default Transparency
