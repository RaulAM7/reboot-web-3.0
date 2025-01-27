import { createContext, useState } from 'react'

import SectionInfo from '@/components/SectionInfo'
import { v4 as id } from 'uuid'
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
      <div className='hidden md:block'>
        <CourseContext.Provider value={{ currentTab, setCurrentTab }}>
         {/*  <div className='w-full wrapper bg-white'>
            <div className='lg:mx-auto mb-6 bg-white'>
              <TabNav tabs={tabs} />

              <div className='mx-6'>
                <SectionInfo name={tabs[currentTab]} info={course.info[tabs[currentTab]]} />
              </div>
            </div>
          </div> */}
          <Heading text={tabs[tabIndex]} />
          <SectionInfo name={tabs[tabIndex]} info={course.info[tabs[tabIndex]]} />
        </CourseContext.Provider>
      </div>

      {/* Mobile only */}
      <div className='md:hidden'>
          <div className='mb-6 bg-white'>
            {tabs.filter((c) => c === 'detalles').map(tab =>
              <div key={id()}>
                <Heading text={tab} />
                <div className='wrapper'>
                <SectionInfo
                  name={tab}
                  info={course.info[tab]} />

                </div>
              </div>
            )}

          </div>
      </div>

    </>
  )
}
