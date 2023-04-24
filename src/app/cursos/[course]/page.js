'use client'

import { I18N } from '@/i18n'
import TopHeader from '@/components/TopHeader'
import CourseInfo from '@/sections/course_info'

export default function Curso ({ params }) {
  const [course] = I18N.bootcamps.courses.filter(c => c.url === params.course)

  return (
    <>
      {course &&
        <TopHeader
          {...I18N.curso.heading}
          titleWhite={ course.title }
          courseMode={ course.mode }/>
     }
      <CourseInfo tabs={I18N.curso.tabs} />
    </>
  )
}
