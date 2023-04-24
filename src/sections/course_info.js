import { createContext, useState } from 'react'

import TabNav from '@/components/TabNav'
import SectionInfo from '@/components/SectionInfo'

export const CourseContext = createContext(null)

export default function CourseInfo ({ tabs }) {
  const [section, setSection] = useState(0)

  return (
    <CourseContext.Provider value={{ section, setSection }}>
      <div className='w-full bg-white'>
        <div className='lg:mx-auto lg:max-w-7xl mb-6'>
          <TabNav items={tabs} />
          <SectionInfo section={ tabs[section] } />
        </div>
      </div>
    </CourseContext.Provider>
  )
}
