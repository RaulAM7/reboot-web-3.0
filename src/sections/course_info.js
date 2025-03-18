import { createContext, useState } from 'react'

import SectionInfo from '@/components/SectionInfo'
import Heading from '@/components/Heading'
import { findKeyIndex } from '@/utils'
export const CourseContext = createContext(null)

export default function CourseInfo ({ course }) {
  const [currentTab, setCurrentTab] = useState(0)
  const tabIndex = findKeyIndex(Object.keys(course.info), 'detalles')
  const tabs = Object.keys(course.info)

  return (
    <>
      {/* Tablet & Desktop */}
      <div >
        <CourseContext.Provider value={{ currentTab, setCurrentTab }}>
          <Heading text={tabs[tabIndex]} />
          <SectionInfo name={tabs[tabIndex]} info={course.info[tabs[tabIndex]]} />
        </CourseContext.Provider>
      </div>
    </>
  )
}
