import CourseInfoDetails from '@/sections/course/CourseInfoDetail.js'
import CourseInfoContenidos from '@/sections/course/CourseInfoContenidos.js'
import CourseInfoSalidas from '@/sections/course/CourseInfoSalidas.js'
import CourseInfoAdmissions from '@/sections/course/CourseInfoAdmissions.js'
import CourseInfoProfesores from '@/sections/course/CourseInfoProfesores.js'

export default function SectionInfo ({ name, info }) {
  return (
    <div className="w-full bg-white">
      {name === 'detalles' && <CourseInfoDetails items={ info.items } /> }
      {name === 'contenidos' && <CourseInfoContenidos items={ info } /> }
      {name === 'salidas' && <CourseInfoSalidas items={ info } /> }
      {name === 'admision' && <CourseInfoAdmissions items={ info } /> }
      {name === 'profesores' && <CourseInfoProfesores items={ info } />}
    </div>
  )
}
