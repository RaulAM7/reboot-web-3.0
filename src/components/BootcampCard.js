import Badge from './Badge'

export default function BootcampCard ({ title, dates }) {
  return (
    <div className='p-4'>
      <div className='text-black text-4xl font-extrabold'>{ title }</div>
      <div className='my-8 text-2xl'><span className='font-bold'>Fecha:</span>  {dates}</div>
      <div>
        text
      </div>
      <div className='mt-8'>
        <Badge text='JavaScript' />
      </div>
    </div>
  )
}
