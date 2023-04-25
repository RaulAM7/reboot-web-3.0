import { useState } from 'react'
import { v4 as id } from 'uuid'
import DOMPurify from 'dompurify'

export default function CourseInfoDetails ({ items }) {
  const tabs = Object.keys(items)
  const [currentTab, setCurrentTab] = useState(0)
  const defaultStyles = 'noselect text-2xl p-3 capitalize'
  const contenidos = items[tabs[currentTab]]

  return (
    <div className='bg-white grid grid-cols-6 py-6'>
      {/* TABS */}
      <div className='flex flex-col gap-3 col-span-1'>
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
      <div className='col-span-5 px-8'>
        <p className='text-2xl font-light'>{contenidos.text}</p>
        {contenidos.bloques.map((bloque, idx) =>
          <div className='mt-10' key={id()}>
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
