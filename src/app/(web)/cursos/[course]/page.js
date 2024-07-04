'use client'

// import { I18N } from '@/i18n'
import TopHeader from '@/components/TopHeader'
import CourseInfo from '@/sections/course_info'
import CourseUpcoming from '@/sections/course_upcoming'
import CourseLogos from '@/sections/course_logos'
import DownloadSyllabus from '@/sections/download_syllabus'
import CourseFAQ from '@/sections/course_faq'
import { useState } from 'react'
import useLanguage from '@/hooks/useLanguage'

export default function Curso ({ params }) {
  const { I18N } = useLanguage()
  const [course] = I18N.bootcamps.filter((c) => c.url === params.course)
  const [downloadSyllabusVisible, setVisible] = useState(false)
  return (
    <>
      {course && (
        <TopHeader
          {...I18N.curso.heading}
          titleWhite={ course.title }
          courseMode={course.mode}
          imgSrcArr={course.imgSrcArr}
          imgSrc={course.imgSrc}
          setVisible={setVisible}
        />
      )}
      <CourseInfo course={course} />
      <CourseUpcoming title={I18N.curso.upcoming.title} course={course} />
      { course.gratis && <CourseLogos logos={course.logos} /> }
      <CourseFAQ title={I18N.curso.faq.title} course={course.url} />

      {downloadSyllabusVisible &&
        <DownloadSyllabus
          courseName={course.title}
          courseEditions={course.editions}
          setVisible={setVisible}
        />
      }
    </>
  )
}
