import CourseInfoDetails from '@/sections/course/CourseInfoDetail.js'

export default function SectionInfo ({ name, info }) {
  return (
    <div className="w-full bg-white">
      {name === 'detalles' && <CourseInfoDetails items={ info.items } /> }
    </div>
  )
}
