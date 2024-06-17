import CourseInfoDetails from '@/sections/course/CourseInfoDetail.js'
import CourseInfoContenidos from '@/sections/course/CourseInfoContenidos.js'
import CourseInfoProfesores from '@/sections/course/CourseInfoProfesores.js'
import CourseInfoSalidas from '@/sections/course/CourseInfoSalidas.js'
import CourseInfoAdmissions from '@/sections/course/CourseInfoAdmissions.js'
import CourseInfoRequisitos from '@/sections/course/CourseInfoRequisitos'
// import CourseInfoFinanciacion from '@/sections/course/CourseInfoFinanciacion'

export default function SectionInfo ({ name, info }) {
  return (
    info && (
      <div className='w-full bg-white'>
        {['detalles', 'details'].includes(name) && (
          <CourseInfoDetails items={info.items} />
        )}
        {['contenidos', 'contents'].includes(name) && (
          <CourseInfoContenidos items={info} />
        )}
        {['docentes', 'teachers'].includes(name) && (
          <CourseInfoProfesores item={info} />
        )}
        {['salidas', 'careers'].includes(name) && (
          <CourseInfoSalidas items={info} />
        )}
        {['requisitos', 'requirements'].includes(name) && (
          <CourseInfoRequisitos items={info} />
        )}
        {['admision', 'admission'].includes(name) && (
          <CourseInfoAdmissions items={info} />
        )}
        {/* {name === 'financiacion' && <CourseInfoFinanciacion items={info} />} */}
      </div>
    )
  )
}
