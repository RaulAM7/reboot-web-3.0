import Button from './Button'

export default function BootcampInfoCard () {
  return (
    <div className='hidden lg:flex flex-col p-8 w-full lg:w-1/2 bg-primary'>
      <div className='text-black text-3xl md:text-5xl font-extrabold'>
        Te ayudamos a escoger el bootcamp que más te representa.
      </div>
      <div className='my-4 grow text-base md:text-xl font-normal'>
        ¿Estás listo/a para dar un paso importante en tu carrera profesional? Descubre nuestros bootcamps y elige el que se adapte mejor a tus metas y aspiraciones. Desde desarrollo web hasta tecnologías móviles, te ofrecemos una oportunidad única para aprender las habilidades más demandadas del sector. ¡Explora nuestras ediciones y encuentra el bootcamp que te impulsará hacia el éxito!
      </div>
      <div className='mt-8 text-xl'>
        <div>
          <Button black text="Escoge tu bootcamp" />
        </div>
      </div>
    </div>
  )
}
