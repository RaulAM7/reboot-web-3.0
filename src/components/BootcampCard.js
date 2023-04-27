import { v4 as id } from 'uuid'

import Link from 'next/link'
import Badge from './Badge'
import Button from './Button'

export default function BootcampCard ({ title, editions, description, skills, mode, duration, gratis, url }) {
  // function showEditions () {
  //   return editions
  //     ? (editions.length > 1
  //         ? `${editions[0]} - ${editions[1]}`
  //         : editions[0])
  //     : 'Pendientes de confirmar'
  // }

  return (
    <div className='p-8 w-full flex flex-col items-stretch lg:w-1/2 border-b lg:even:border-l bootcampCard'>
      <h2 className='text-black  text-4xl lg:text-3xl font-extrabold'>{ title }</h2>
      <h3 className='my-4 text-xl'>
        <span className='font-bold'>Próxima Edición: </span>
        { editions[0] }
        { gratis && <span className='text-primary'> &nbsp; GRATIS</span>}
      </h3>
      <h3 className='grow font-thin text-lg mt-4'>
        { description }
      </h3>
      <div className='mt-8 flex flex-wrap gap-2'>
        {skills && skills.map(s => <Badge key={id()} text={ s } />)}
      </div>
      <div className='mt-8 flex flex-wrap sm:justify-between'>
        <div className='text-secondary max-sm:w-full flex items-center'>
          { mode } / { duration }
        </div>
        <div className='mt-4 sm:mt-0'>
          <Link href={`/cursos/${url}`}>
            <Button secondary text="Más Info" />
          </Link>
        </div>
      </div>
    </div>
  )
}
