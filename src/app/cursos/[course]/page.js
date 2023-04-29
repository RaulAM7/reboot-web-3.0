'use client'

import { I18N } from '@/i18n'
import TopHeader from '@/components/TopHeader'
import CourseInfo from '@/sections/course_info'
import CourseUpcoming from '@/sections/course_upcoming'
import CourseLogos from '@/sections/course_logos'
import CourseFAQ from '@/sections/course_faq'

export default function Curso ({ params }) {
  const [course] = I18N.bootcamps.filter((c) => c.url === params.course)

  return (
    <>
      {course && (
        <TopHeader
          {...I18N.curso.heading}
          titleWhite={ course.title }
          courseMode={course.mode}
          imgSrcArr={course.imgSrcArr}
          imgSrc={course.imgSrc}
        />
      )}
      <CourseInfo course={course} />
      <CourseUpcoming title={I18N.curso.upcoming.title} course={course} />
      { course.gratis && <CourseLogos /> }
      <CourseFAQ title={I18N.curso.faq.title} />
    </>
  )
}
