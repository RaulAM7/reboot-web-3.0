import { createContext, useState } from 'react'

import TabNav from '@/components/TabNav'
import SectionInfo from '@/components/SectionInfo'
import { v4 as id } from 'uuid'
import Heading from '@/components/Heading'
export const CourseContext = createContext(null)

export default function CourseInfo ({ course }) {
  const [currentTab, setCurrentTab] = useState(0)
  const tabs = Object.keys(course.info)

  return (
    <>
      {/* Tablet & Desktop */}
      <div className='hidden md:block'>
        <CourseContext.Provider value={{ currentTab, setCurrentTab }}>
          <div className='w-full bg-white'>
            <div className='lg:mx-auto lg:max-w-7xl mb-6 bg-white'>
              <TabNav tabs={tabs} />

              <div className='mx-6'>
                <SectionInfo name={tabs[currentTab]} info={course.info[tabs[currentTab]]} />
              </div>
            </div>
          </div>
        </CourseContext.Provider>
      </div>

      {/* Mobile only */}
      <div className='block md:hidden'>
          <div className='lg:mx-auto lg:max-w-7xl mb-6 bg-white'>
            {tabs.map(tab =>
              <div div key={id()}>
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
