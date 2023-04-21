import { v4 as id } from 'uuid'
import { I18N } from '@/i18n'

import Heading from '@/components/Heading'
import BootcampCard from '@/components/BootcampCard'
import BootcampInfoCard from '@/components/BootcampInfoCard'

export default function CursosBootcamps () {
  const { courses } = I18N.bootcamps

  function showCourses () {
    console.log(courses)
    return courses.map((c, idx) => (
      <>
        <BootcampCard key={id()}
          title={c.title}
          editions={c.editions}
          mode={c.mode}
          duration={c.duration}
          gratis={c.gratis}
        />
      </>
    ))
  }

  return (
    <>
      <Heading text={ I18N.bootcamps.title } />
      <div className='bg-white w-full'>
        <div className='wrapper flex flex-wrap sm-max:gap-10 justify-start px-6 lg:p-0'>
          { showCourses() }
          { (courses.length % 2 === 1) && <BootcampInfoCard /> }
        </div>
      </div>
    </>
  )
}
