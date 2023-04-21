import Badge from './Badge'
import Button from './Button'

export default function BootcampCard ({ title, dates, type, location, duration }) {
  return (
    <div className='p-4 w-full lg:w-1/2'>
      <div className='text-black text-4xl font-extrabold'>{ title }</div>
      <div className='my-8 text-2xl'><span className='font-bold'>Fecha:</span>  {dates}</div>
      <div>
        text
      </div>
      <div className='mt-8'>
        <Badge text='JavaScript' />
      </div>
      <div className='mt-8 flex flex-wrap sm:justify-between height-[40px] text-xl'>
        <div className='text-secondary base leading-[40px]'>
          { type } / { location } / { duration }
        </div>
        <div className='mt-4 sm:mt-0'>
          <Button secondary text="Más Info" />
        </div>
      </div>
    </div>
  )
}
