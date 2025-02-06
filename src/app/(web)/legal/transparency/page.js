'use client'
import { v4 as id } from 'uuid'
import { useState } from 'react'
import NavBar from '@/components/NavBar'
import Accordion from '@/components/Accordion'
import Heading from '@/components/Heading'
import SearchBar from '@/components/SearchBar'
import { useTranslation } from 'react-i18next'

function Transparency () {
  const { t } = useTranslation()
  const transparency = t('legal.transparency', { returnObjects: true })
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
          <Heading key={id()} text={section.title} />
          <Accordion items={section.subSections} />
          {section.link && (
            <a
              href={section.link}
              className='paddingBody px-6 mt-8 text-blue-700 text-xl'
              download
            >
              {t('misc.buttons.download')}
            </a>
          )}
          {section.updated && (
            <p className='paddingBody px-6 my-8 text-gray-500'>
              {t('misc.buttons.date')} {section.updated}
            </p>
          )}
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
      <NavBar white />

      <div className='pt-6 md:pt-20 text-xl leading-[1]'>
        <header className='paddingBody px-6 flex flex-col md:flex-row w-full h-1/6 justify-between'>
          <h1 className='font-extrabold sm:text-[80px]/[65px] text-5xl mb-7'>
            {transparency.title}
          </h1>
          <img
            className='w-2/5 md:w-1/6 h-auto mt-4 md:mt-0'
            src={logo.img}
            alt={logo.alt}
            style={{ objectFit: 'contain' }}
          />
        </header>
        <section className='paddingBody px-6 my-8'>
          <p
            dangerouslySetInnerHTML={{ __html: transparency.introduction }}
          ></p>
          <p className=' my-8 text-gray-500'>
            Fecha de última actualización: {transparency.updated}
          </p>
          <SearchBar searchValue={handleChange} />
        </section>
        {transparency?.sections && displayHeaders()}
      </div>
    </>
  )
}

export default Transparency
