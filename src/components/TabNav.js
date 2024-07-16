import { v4 as id } from 'uuid'
import { useContext } from 'react'
import { CourseContext } from '@/sections/course_info'

export default function TabNav ({ tabs }) {
  const { currentTab, setCurrentTab } = useContext(CourseContext)

  return (
    <div className='flex justify-stretch select-none'>
      {tabs && tabs.map((tabName, idx) => (
        <div
          key={id()}
          className={
            `grow px-6 py-4 border-b border-black text-center text-2xl lg:text-2xl font-normal capitalize cursor-pointer ${
            currentTab === idx
              ? 'bg-black text-primary'
              : 'bg-creme text-black'
            }`
          }
          onClick={() => setCurrentTab(idx)}
        >
          { tabName }
        </div>
      ))}
    </div>
  )
}
