import { useState } from 'react'
import { v4 as id } from 'uuid'

export default function CourseInfoDetails ({ items }) {
  const tabs = Object.keys(items)
  const [currentTab, setCurrentTab] = useState(0)
  const defaultStyles = 'noselect text-2xl p-3 capitalize'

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
        <p className='text-2xl font-light'>{ items[tabs[currentTab]].text }</p>
      </div>
    </div>
  )
}
