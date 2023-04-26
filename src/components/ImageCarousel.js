'use client'
import { useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

export default function ImageCarousel ({ images }) {
  const numTestimonials = images.length
  const [index, setIndex] = useState(0)

  const nextItem = () => setIndex((index + 1) % numTestimonials)
  const prevItem = () => setIndex((index - 1 + numTestimonials) % numTestimonials)

  return (
    <>
      <div
        className='relative lg:w-[50%]
          h-[250px] md:h-[440px] lg:h-[430px]'
        style={{
          backgroundImage: `url(${images[index]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className='h-8 w-8 absolute top-4 right-14 z-10 border-2 border-white bg-white/80 rounded-full p-1' onClick={prevItem} >
          <ArrowLeftIcon />
        </div>
        <div className='h-8 w-8 absolute top-4 right-4 z-10 border-2 border-white bg-white/80 rounded-full p-1' onClick={nextItem} >
          <ArrowRightIcon />
        </div>
      </div>
    </>
  )
}
