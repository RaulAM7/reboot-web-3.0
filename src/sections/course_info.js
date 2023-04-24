import { createContext, useState } from 'react'

import TabNav from '@/components/TabNav'
import SectionInfo from '@/components/SectionInfo'

export const CourseContext = createContext(null)

export default function CourseInfo ({ course }) {
  const [currentTab, setCurrentTab] = useState(0)
  const tabs = Object.keys(course.info)

  return (
    <CourseContext.Provider value={{ currentTab, setCurrentTab }}>
      <div className='w-full bg-white'>
        <div className='lg:mx-auto lg:max-w-7xl mb-6 bg-white'>
          <TabNav tabs={tabs} />

          <div className='mx-6'>
            <SectionInfo name={tabs[currentTab] } info={ course.info[tabs[currentTab]] } />
          </div>
        </div>
      </div>
    </CourseContext.Provider>
  )
}
