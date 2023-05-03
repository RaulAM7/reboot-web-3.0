import { v4 as id } from 'uuid'
import { I18N } from '@/i18n'

import Heading from '@/components/Heading'
import BootcampCard from '@/components/BootcampCard'
import BootcampInfoCard from '@/components/BootcampInfoCard'

export default function CursosBootcamps () {
  const courses = I18N.bootcamps

  return (
    <>
      <Heading text="Nuestros Bootcamps" />

      <div className='bg-white w-full'>
        <div className='wrapper flex flex-wrap sm-max:gap-10 justify-start px-6 lg:p-0'>
          {courses.map((course, idx, arr) => (
            <BootcampCard key={id()} {...course} last={ idx === arr.length - 1} />
          ))}

          {(courses.length % 2 === 1) && <BootcampInfoCard />}
        </div>
      </div>
    </>
  )
}
