import { useState } from 'react'
import { v4 as id } from 'uuid'
import DOMPurify from 'dompurify'

export default function CourseInfoDetails ({ items }) {
  const tabs = Object.keys(items)
  const [currentTab, setCurrentTab] = useState(0)
  const defaultStyles = 'noselect text-2xl p-3 capitalize'
  const contenidos = items[tabs[currentTab]]

  return (
    <div className='bg-white sm:grid sm:grid-cols-6 py-6'>
      {/* TABS */}
      <div className='sm:hidden mb-6'>
        <select
          onChange={(e) => setCurrentTab(e.target.value)}
          className='bg-primary w-full text-xl font-semibold'>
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

      <div className='hidden sm:flex sm:flex-col gap-3 col-span-1'>
        {tabs.map((tab, idx) =>
          <div
            key={id()}
            onClick={() => setCurrentTab(idx)}
            className={`
              ${defaultStyles}
              ${idx === currentTab
              ? 'bg-primary font-medium'
              : 'bg-gray-200 font-thin'}`
            }
          >
            { tab }
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className='col-span-5 sm:px-8'>
        <p className='text-lg sm:text-2xl font-light'>{contenidos.text}</p>
        {contenidos.bloques.map((bloque, idx) =>
          <div className='mt-4 sm:mt-8' key={id()}>
            <div className='text-primary text-xl font-medium'>Block 0{ idx + 1 }</div>
            <div className='text-black text-xl font-semibold'>{bloque.title}</div>
            {bloque.content.map(parrafo =>
              <p
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(parrafo) }}
                key={id()}
                className='font-light mt-3' />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
