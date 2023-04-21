import Heading from '@/components/Heading'
import BootcampCard from '@/components/BootcampCard'

export default function CursosBootcamps () {
  return (
    <>
      <Heading text='Nuestros Bootcamps' />
      <div className='bg-white w-full'>
        <div className='wrapper flex flex-wrap justify-start p-6'>
          <BootcampCard
            title="Desarrollo web full-stack"
            dates="Mayo 2023 - Septiembre 2023"
            type="Full-time"
            location="Presencial"
            duration="26 semanas" />
        </div>
      </div>
    </>
  )
}
