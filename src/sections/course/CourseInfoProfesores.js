import { v4 as id } from 'uuid'
import { useEffect, useRef, useState } from 'react'

import TeacherCard from '@/components/TeacherCard'

import { I18N } from '@/i18n'

export default function CourseInfoProfesores ({ items }) {
  const containerRef = useRef(null)
  const [isMouseDown, setIsMouseDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [courseTeachers, setCourseTeachers] = useState([])

  const handleMouseDown = (e) => {
    setIsMouseDown(true)
    containerRef.current.style.cursor = 'grabbing'
    setStartX(e.pageX - containerRef.current.offsetLeft)
    setScrollLeft(containerRef.current.scrollLeft)
  }

  const handleMouseLeave = () => {
    setIsMouseDown(false)
    containerRef.current.style.cursor = 'grab'
  }

  const handleMouseUp = () => {
    setIsMouseDown(false)
    containerRef.current.style.cursor = 'grab'
  }

  const handleMouseMove = (e) => {
    if (!isMouseDown) return
    e.preventDefault()
    const x = e.pageX - containerRef.current.offsetLeft
    const scrollX = (x - startX) * 2
    containerRef.current.scrollLeft = scrollLeft - scrollX
  }

  useEffect(() => {
    const { members } = I18N.team
    setCourseTeachers(members.filter(m => items.includes(m.name)))
  }, [items])

  return (
    <div className='py-6'>
      {/* View for Mobile -- Carousel  */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className='md:hidden max-md:flex flex-row overflow-x-auto gap-3 hideScrollBars pl-6'>
        { courseTeachers.map(t => (
          <TeacherCard key={id} name={t.name} info={t.summary} photoUrl={t.img} />
        ))}
      </div>

      <div className='hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4 mb-12'>
        {courseTeachers.map(t => (
          <TeacherCard key={id} name={t.name} info={t.summary} photoUrl={t.img} />
        ))}
      </div>
    </div>
  )
}
