import { v4 as id } from 'uuid'
import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import { I18N } from '@/i18n'

export default function PageTestimonials () {
  return (
    <>
      <Heading text="Nuestros Alumnos" />

      <div className="wrapper">
        {I18N.testimonials.map(testimonial => (
          <div key={id()} className='flex border-b py-6 gap-2.5 justify-'>
            <div className='w-80 flex justify-center items-center'>
              <img
                className="mx-auto rounded-full w-20 h-20"
                src={ testimonial.photo }
              />
            </div>

            <div className='basis-2/3 flex flex-col justify-center gap-1'>
              <h3 className='font-bold'>{testimonial.name}</h3>
              <p className='font-light'>{testimonial.position}</p>
            </div>

            <div className='font-light text-sm'>
              <p>{testimonial.testimony}</p>
            </div>
          </div>
        ))}
      </div>

      <Button text="Ver todos" className='w-full justify-center'/>
    </>
  )
}
