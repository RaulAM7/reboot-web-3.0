import Link from 'next/link'
import Badge from './Badge'
import Button from './Button'

export default function BootcampCard ({ title, editions, mode, duration, gratis, url }) {
  function showEditions () {
    return editions
      ? (editions.length > 1
          ? `${editions[0]} - ${editions[1]}`
          : editions[0])
      : 'Pendientes de confirmar'
  }

  return (
    <div className='p-8 w-full flex flex-col items-stretch lg:w-1/2 border-b lg:even:border-l bootcampCard'>
      <h2 className='text-black  text-4xl font-extrabold lg:h-16'>{ title }</h2>
      <h3 className='my-8 text-2xl'>
        <span className='font-bold'>Fecha: </span>
        { showEditions() }
        { gratis && <span className='text-primary'> &nbsp; GRATIS</span>}
      </h3>
      <h3 className='grow'>
        { 'lorem '.repeat(Math.floor(Math.random() * 200))}
      </h3>
      <h3 className='mt-8'>
        <Badge text='JavaScript' />
      </h3>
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
