'use client'

import { v4 as id } from 'uuid'
import { useState } from 'react'
import Heading from '@/components/Heading.js'
import TestimonialCard from '@/sections/page_testimonials_card.js'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { useTranslation } from 'react-i18next'
import { usePathname } from 'next/navigation'

export default function PageTestimonials () {
  const current = usePathname()
  const isTalent = current.includes('talent')
  const { t } = useTranslation('index')
  const [index, setIndex] = useState(0)
  const testimonials = t(
    isTalent ? 'talent.testimonials.list' : 'testimonials',
    { returnObjects: true }
  )
  console.log(testimonials)

  const nextItem = () => setIndex((index + 1) % testimonials.length)
  const prevItem = () => setIndex((index - 1 + testimonials.length) % testimonials.length)

  return (
    <>
      <Heading text={t(isTalent ? 'talent.testimonials.title' : 'misc.buttons.students')} />

      <div className=''>
        {/* View for Mobile -- Carousel  */}
        <div className='md:hidden max-md:block relative'>
          <ArrowLeftIcon
            className='p-2 h-9 w-9 absolute top-4 right-16 z-10 border-1 rounded-full  bg-white/80 hover:bg-primary'
            strokeWidth={3}
            onClick={prevItem}
          />
          <ArrowRightIcon
            className='p-2 h-9 w-9 absolute top-4 right-6 z-10 border-1 rounded-full  bg-white/80 hover:bg-primary'
            strokeWidth={3}
            onClick={nextItem}
          />
          <TestimonialCard testimonial={testimonials[index]} />
        </div>

        {/* View for MD and LG  */}
        {testimonials.map((testimonial, idx) => (
          <div
            key={id()}
            className='paddingBody hidden md:flex md:min-h-[190px]
              border-b border-black   md:py-5 lg:py-6 gap-2.5'
          >
            <div className='md:basis-2/12 lg:basis-1/12 flex justify-center items-center pl-4 '>
              <div
                className='mx-auto rounded-full w-20 h-20'
                style={{
                  backgroundImage: `url(${testimonial.photo})`,
                  backgroundSize: isTalent ? 'contain' : 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </div>

            <div className='md:basis-4/12 lg:basis-3/12 flex flex-col justify-center gap-1'>
              <h3 className='text-2xl lg:text-3xl font-bold'>
                {testimonial.name}
              </h3>
              <p className='text-2xl lg:text-3xl tracking-tighter'>
                {testimonial.position}
              </p>
            </div>

            <div className='md:basis-8/12 lg:basis-8/12 text-base leading-1 md:text-lg text-justify flex items-center'>
              <p className='text-lg lg:text-xl leading-[1.2] '>
                {testimonial.testimony}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
