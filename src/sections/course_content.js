import Heading from '@/components/Heading'
import React from 'react'
import CourseInfoContenidos from './course/CourseInfoContenidos'

export const CourseContent = ({ course }) => {
  const tabs = Object.keys(course.info)

  return (
    <>
      <Heading text={tabs[1]} />
      <CourseInfoContenidos items={course.info.contenidos} />
    </>
  )
}
