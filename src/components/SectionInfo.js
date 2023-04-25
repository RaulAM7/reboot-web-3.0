import CourseInfoDetails from '@/sections/course/CourseInfoDetail.js'
import CourseInfoContenidos from '@/sections/course/CourseInfoContenidos.js'

export default function SectionInfo ({ name, info }) {
  return (
    <div className="w-full bg-white">
      {name === 'detalles' && <CourseInfoDetails items={ info.items } /> }
      {name === 'contenidos' && <CourseInfoContenidos items={ info } /> }
    </div>
  )
}
