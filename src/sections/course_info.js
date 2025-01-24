import { createContext, useState } from 'react'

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
         {/*  <div className='w-full wrapper bg-white'>
            <div className='lg:mx-auto mb-6 bg-white'>
              <TabNav tabs={tabs} />

              <div className='mx-6'>
                <SectionInfo name={tabs[currentTab]} info={course.info[tabs[currentTab]]} />
              </div>
            </div>
          </div> */}
          <Heading text={tabs[0]} />
          <SectionInfo name={tabs[0]} info={course.info[tabs[0]]} />
        </CourseContext.Provider>
      </div>

      {/* Mobile only */}
      <div className='block md:hidden'>
          <div className='mb-6 bg-white'>
            {tabs.map(tab =>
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
