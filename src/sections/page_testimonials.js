'use client'

import { v4 as id } from 'uuid'
import { useState } from 'react'
import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import TestimonialCard from '@/sections/page_testimonials_card.js'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { useTranslation } from 'react-i18next'

export default function PageTestimonials () {
  const { t } = useTranslation('index')
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)

  const testimonials = t('testimonials', { returnObjects: true })

  const nextItem = () => setIndex((index + 1) % testimonials.length)
  const prevItem = () => setIndex((index - 1 + testimonials.length) % testimonials.length)

  const filteredTestimonials = expanded
    ? testimonials
    : testimonials.filter(testimonial => testimonial.home)

  return (
    <>
      <Heading text={t('misc.buttons.students')} />

      <div className='wrapper-no-padding'>
        {/* View for Mobile -- Carousel  */}
        <div className='md:hidden max-md:block relative'>
          <ArrowLeftIcon
            className='p-2 h-9 w-9 absolute top-4 right-12 z-10 border-1 rounded-full  bg-white/80 hover:bg-primary'
            onClick={prevItem}
          />
          <ArrowRightIcon
            className='p-2 h-9 w-9 absolute top-4 right-3 z-10 border-1 rounded-full  bg-white/80 hover:bg-primary'
            onClick={nextItem}
          />
          <TestimonialCard testimonial={testimonials[index]} />
        </div>

        {/* View for MD and LG  */}
        {filteredTestimonials.map((testimonial) => (
          <div
            key={id()}
            className='hidden md:flex border-b md:py-5 lg:py-6 gap-2.5'
          >
            <div className='md:basis-2/12 lg:basis-1/12 flex justify-center items-center pl-4'>
              <div
                className='mx-auto rounded-full w-20 h-20'
                style={{
                  backgroundImage: `url(${testimonial.photo})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
            </div>

            <div className='md:basis-4/12 lg:basis-4/12 flex flex-col justify-center gap-1'>
              <h3 className='text-2xl md:text-3xl font-bold'>
                {testimonial.name}
              </h3>
              <p className='text-2xl md:text-3xl font-light'>
                {testimonial.position}
              </p>
            </div>

            <div className='md:basis-8/12 lg:basis-7/12 font-light text-base md:text-lg text-justify '>
              <p className='text-base md:text-xl pr-4'>
                {testimonial.testimony}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className='hidden md:block text-center my-6'>
        <Button
          text={
            expanded
              ? `${t('misc.buttons.less')}`
              : `${t('misc.buttons.all')}`
          }
          className='mx-auto'
          handleClick={() => {
            setExpanded(!expanded)
          }}
        />
      </div>
    </>
  )
}
