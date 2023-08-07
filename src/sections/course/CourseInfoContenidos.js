'use client'
import { useState } from 'react'
import { v4 as id } from 'uuid'

export default function CourseInfoDetails ({ items }) {
  const tabs = Object.keys(items)
  const [currentTab, setCurrentTab] = useState(0)
  const defaultStyles = 'noselect text-2xl p-3 capitalize hover:bg-primary'
  const contenidos = items[tabs[currentTab]]

  return (
    <div className='bg-white sm:grid sm:grid-cols-12 py-6'>
      {/* TABS */}
      <div className='sm:hidden mb-6'>
        <select
          onChange={(e) => setCurrentTab(e.target.selectedIndex)}
          className='bg-primary w-full text-2xl font-semibold'
          value={currentTab}
        >
          {tabs.map((tab, idx) =>
            <option
              key={id()}
              value={idx}
            >
              { tab.charAt(0).toUpperCase() + tab.slice(1).toLowerCase() }
            </option>
          )}
        </select>
      </div>

      <div className='hidden sm:flex sm:flex-col gap-3 col-span-3 text-right text-4xl'>
        {tabs.map((tab, idx) =>
          <div
            key={id()}
            onClick={() => setCurrentTab(idx)}
            className={`
              ${defaultStyles}
              ${idx === currentTab
              ? 'bg-primary font-bold'
              : 'bg-gray-200 font-thin'}`
            }
          >
            {tab}
            <span className='font-thin opacity-20 ml-3'> /{idx + 1}</span>
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className='col-span-8 sm:px-9'>
        <p className='text-2xl sm:text-4xl font-light'>{contenidos.text}</p>
        {contenidos.bloques.map((bloque, idx) =>
          <div className='mt-4 sm:mt-8' key={id()}>
            <div className='text-primary text-xl md:text-3xl font-medium'>Block 0{ idx + 1 }</div>
            <div className='text-black text-xl md:text-3xl font-semibold'>{bloque.title}</div>
            {bloque.content.map(parrafo =>
              <div
                dangerouslySetInnerHTML={{ __html: parrafo }}
                key={id()}
                className='font-light text-base md:text-xl mt-3' />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
