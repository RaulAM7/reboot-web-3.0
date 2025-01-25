'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'

export default function ImageCarousel ({ images }) {
  console.log('images', images)
  const numTestimonials = images?.length
  const [index, setIndex] = useState(0)
  const [resetInterval, setResetInterval] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const intervalRef = useRef(null)

  const nextItem = () => {
    setIndex((index + 1) % numTestimonials)
    setResetInterval(true)
  }
  const prevItem = () => {
    setIndex((index - 1 + numTestimonials) % numTestimonials)
    setResetInterval(true)
  }

  useEffect(() => {
    if (resetInterval) {
      clearInterval(intervalRef.current)
      intervalRef.current = setInterval(() => {
        setIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
      }, 5000)
      setResetInterval(false)
    }
  }, [resetInterval, images])

  useEffect(() => {
    if (images.length > 1) {
      intervalRef.current = setInterval(() => {
        setIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
      }, 5000)

      return () => {
        clearInterval(intervalRef.current)
      }
    }
  }, [images])

  return (
    <>
      <div
        className={`
          relative h-[240px] md:h-[340px] lg:h-[500px] 
          image-container ${loaded ? 'loaded' : ''}
        `}
        // style={{
        //   backgroundImage: `url(${images[index]})`,
        //   backgroundSize: 'cover',
        //   backgroundPosition: 'center'
        // }}
      >
        <Image
          src={`/${images[index]}`}
          alt={images[index]}
          quality={50}
          className={`
            ${images[index].includes('retiro')
              ? 'object-contain'
            : images[index].includes('elder')
              ? 'object-cover'
              : 'object-cover'}
             z-[0]
          `}
          fill
          onLoadingComplete={() => setLoaded(true)}
        />
        <div
          className="h-8 w-8 absolute top-4 right-14 z-10 border-2 border-white bg-white/80 rounded-full p-1 hover:bg-primary"
          onClick={prevItem}>
          <ArrowLeftIcon />
        </div>
        <div
          className="h-8 w-8 absolute top-4 right-4 z-10 border-2 border-white bg-white/80 rounded-full p-1 hover:bg-primary"
          onClick={nextItem}>
          <ArrowRightIcon />
        </div>
      </div>
    </>
  )
}
