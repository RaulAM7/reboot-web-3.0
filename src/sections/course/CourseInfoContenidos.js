'use client'
import { useState } from 'react'
import { v4 as id } from 'uuid'

export default function CourseInfoContenidos ({ items = {} }) {
  const tabs = Object.keys(items)
  const [currentTab, setCurrentTab] = useState(0)
  const defaultStyles = 'noselect text-xl p-3 capitalize hover:bg-secondary cursor-pointer'
  const contenidos = items[tabs[currentTab]]

  return (
    <div className='paddingBody px-6 py-6 md:py-12 lg:py-20 bg-white sm:grid sm:grid-cols-12'>
      {/* TABS */}
      <div className='sm:hidden flex flex-wrap justify-center gap-2'>
        {
          tabs.map((tab, idx) => (
            <div
              key={id()}
              onClick={() => setCurrentTab(idx)}
              className={`
                ${defaultStyles}
                text-black lg:text-4xl h-fit w-fit
                ${
                  idx === currentTab
                    ? 'bg-secondary font-bold text-black'
                    : 'bg-creme font-thin'
                }`}
            >
              {tab}
            </div>
          ))
        }
{/*         <select
          onChange={(e) => setCurrentTab(e.target.selectedIndex)}
          className='bg-secondary w-full text-xl font-semibold'
          value={currentTab}
        >
          {tabs.map((tab, idx) => (
            <option key={id()} value={idx}>
              {tab.charAt(0).toUpperCase() + tab.slice(1).toLowerCase()}
            </option>
          ))}
        </select> */}
      </div>

      <div className='hidden sm:flex sm:flex-col gap-6 col-span-3 text-left text-2xl'>
        {tabs.map((tab, idx) => (
          <div
            key={id()}
            onClick={() => setCurrentTab(idx)}
            className={`
              ${defaultStyles}
              text-black lg:text-4xl
              ${
                idx === currentTab
                  ? 'bg-secondary font-bold text-white w-fit'
                  : 'bg-gray-200 font-thin w-fit'
              }`}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* CONTENT */}
      <div className='col-span-9 '>
        <p className='text-2xl font-light tracking-wide mt-6 md:mt-0 mb-8 md:mb-0'>{contenidos?.text}</p>
        {contenidos?.bloques.map((bloque, idx) => (
          <div className='mt-4 sm:mt-8' key={id()}>
            <div className='text-secondary text-xl md:text-3xl font-bold'>
              Block 0{idx + 1}
            </div>
            <div className='text-black text-xl md:text-3xl font-bold'>
              {bloque.title}
            </div>
            {bloque.content.map((parrafo) => (
              <div
                dangerouslySetInnerHTML={{ __html: parrafo }}
                key={id()}
                className=' text-xl md:text-2xl mt-3'
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
