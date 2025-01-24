import Heading from '@/components/Heading'
import React from 'react'
import CourseInfoAdmissions from './course/CourseInfoAdmissions'
import { findKeyIndex } from '@/utils'

export const CourseAdmission = ({ course }) => {
  const tabIndex = findKeyIndex(Object.keys(course.info), 'admision')
  const tabs = Object.keys(course.info)
  return (
    <>
      <Heading text={tabs[tabIndex]} />
      <CourseInfoAdmissions items={course.info[tabs[tabIndex]]} />
    </>
  )
}
