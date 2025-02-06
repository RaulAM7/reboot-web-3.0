'use client'

// import { I18N } from '@/i18n'
import TopHeader from '@/components/TopHeader'
import CourseInfo from '@/sections/course_info'
import CourseUpcoming from '@/sections/course_upcoming'
// import CourseLogos from '@/sections/course_logos'
import DownloadSyllabus from '@/sections/download_syllabus'
import CourseFAQ from '@/sections/course_faq'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CourseContent } from '@/sections/course_content'
import { CourseAdmission } from '@/sections/course_admission'

export default function Curso ({ params }) {
  const { t } = useTranslation('index')
  const [course] = t('bootcamps', { returnObjects: true })?.filter(
    (c) => c.url === params.course
  )
  const curso = t('curso', { returnObjects: true })
  const [downloadSyllabusVisible, setVisible] = useState(false)

  return (
    <>
      {course && (
        <TopHeader
          {...curso.heading}
          titleWhite={course.title}
          courseMode={course.mode}
          desc={course.des}
          imgSrcArr={course.imgSrcArr}
          imgSrc={course.imgSrc}
          setVisible={setVisible}
          background={course.background}
          courseFunded={course.fundedCourse}
        />
      )}
      <CourseInfo course={course} />
      <CourseUpcoming title={curso.upcoming.title} course={course} />
      {/* {course?.gratis && <CourseLogos logos={course.logos} />} */}
      <CourseContent course={course} />
      <CourseAdmission course={course} />
      <CourseFAQ title={curso.faq.title} course={course?.url} />
      {downloadSyllabusVisible && (
        <DownloadSyllabus
          courseName={course.title}
          courseEditions={course.editions}
          setVisible={setVisible}
        />
      )}
    </>
  )
}
