import Heading from '@/components/Heading'
import React from 'react'
import CourseInfoContenidos from './course/CourseInfoContenidos'
import { findKeyIndex } from '@/utils'

export const CourseContent = ({ course }) => {
  const tabIndex = findKeyIndex(Object.keys(course.info), 'contenidos')
  const tabs = Object.keys(course.info)

  return (
    <>
      <Heading text={tabs[tabIndex]} />
      <CourseInfoContenidos items={course.info[tabs[tabIndex]]} />
    </>
  )
}
