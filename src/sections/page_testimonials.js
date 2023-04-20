'use client'

import { v4 as id } from 'uuid'
import { useState } from 'react'
import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import TestimonialCard from '@/sections/page_testimonials_card.js'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

export default function PageTestimonials () {
  const numTestimonials = I18N.testimonials.length
  const [index, setIndex] = useState(0)

  const nextItem = () => setIndex((index + 1) % numTestimonials)
  const prevItem = () => setIndex((index - 1 + numTestimonials) % numTestimonials)

  return (
    <>
      <Heading text="Nuestros Alumnos" />

      <div className="wrapper">
        {/* View for Mobile -- Carousel  */}
        <div className='md:hidden max-md:block relative'>
          <ArrowLeftIcon className='h-6 w-6 absolute top-4 right-12 z-10' onClick={prevItem} />
          <ArrowRightIcon className='h-6 w-6 absolute top-4 right-4 z-10' onClick={nextItem} />
          <TestimonialCard testimonial={I18N.testimonials[index]} />
        </div>

        {/* View for MD and LG  */}
        {I18N.testimonials.map(testimonial => (
          <div key={id()} className='hidden md:flex border-b md:py-5 lg:py-6 gap-2.5'>
            <div className='md:basis-2/12 lg:basis-1/12 flex justify-center items-center'>
              <img
                className="mx-auto rounded-full w-20 h-20"
                src={testimonial.photo}
                alt={testimonial.name}
              />
            </div>

            <div className='md:basis-4/12 lg:basis-3/12 flex flex-col justify-center gap-1'>
              <h3 className='font-bold'>{testimonial.name}</h3>
              <p className='font-light'>{testimonial.position}</p>
            </div>

            <div className='md:basis-8/12 lg:basis-8/12 font-light text-sm'>
              <p>{testimonial.testimony}</p>
            </div>
          </div>
        ))}
      </div>

      <Button text="Ver todos" className='w-full justify-center'/>
    </>
  )
}
