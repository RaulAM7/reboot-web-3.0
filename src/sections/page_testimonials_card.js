import { v4 as id } from 'uuid'

export default function TestimonialCard ({ testimonial }) {
  return (
    <div key={id()} className='md:hidden max-md:flex flex-col border-b py-6 gap-2.5'>
      <div className='md:basis-2/12 lg:basis-1/12 flex justify-center items-center'>
        <img
          className="mx-auto rounded-full w-20 h-20"
          src={testimonial.photo}
          alt={testimonial.name}
        />
      </div>

      <div className='md:basis-4/12 lg:basis-3/12 flex flex-col justify-center gap-1 px-4'>
        <h3 className='text-2xl md:text-3xl font-bold'>{testimonial.name}</h3>
        <p className='text-2xl md:text-3xl font-light'>{testimonial.position}</p>
      </div>

      <div className='md:basis-8/12 lg:basis-8/12 font-light text-base md:text-lg px-4'>
        <p>{testimonial.testimony}</p>
      </div>
    </div>
  )
}
