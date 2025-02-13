import Image from 'next/image'
import { v4 as id } from 'uuid'

export default function TestimonialCard ({ testimonial }) {
  return (
    <div
      key={id()}
      className='paddingBody px-6 md:hidden max-md:flex flex-col border-b py-6 gap-2.5'
    >
      <div className='md:basis-2/12 lg:basis-1/12 flex justify-start items-center'>
        {/* <img
          className="rounded-full w-20 h-20"
          src={testimonial.photo}
          alt={testimonial.name}
        /> */}
        <Image
          className='rounded-full'
          src={testimonial.photo}
          alt={testimonial.name}
          width={80} // Tamaño fijo optimizado
          height={80} // Tamaño fijo optimizado
          quality={80} // Reduce el peso de la imagen sin perder calidad
          priority={false} // Lazy loading por defecto (opcional: `true` si la imagen es importante)
        />
      </div>

      <div className='md:basis-4/12 lg:basis-3/12 flex flex-col justify-center'>
        <h3 className='text-2xl md:text-3xl font-bold'>{testimonial.name}</h3>
        <p className='text-2xl md:text-3xl font-light'>
          {testimonial.position}
        </p>
      </div>

      <div className='md:basis-8/12 lg:basis-8/12 font-light text-base leading-4 md:text-lg'>
        <p>{testimonial.testimony}</p>
      </div>
    </div>
  )
}
