'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import Icon from './Icon'

export default function ArrowCarousel ({ slides }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef(null)

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    )
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    )
  }

  const handleDotClick = (index) => {
    setCurrentIndex(index)
  }

  return (
    <div className='bg-creme'>
      <div className='max-w-[1900px] mx-auto flex flex-col items-center pb-8 lg:py-8 lg:pt-12 justify-center w-full'>
        <div
          ref={containerRef}
          className='flex flex-col lg:flex-row items-center w-full overflow-hidden bg-creme'
        >
          <div className='relative w-full lg:w-1/2 h-[300px] md:h-[400px] lg:h-[800px] overflow-hidden'>
            <Image
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              className='w-full h-full object-cover object-center'
              fill
            />
          </div>

          <div className='px-6 md:px-14 w-full mt-12 lg:mt-0 lg:w-1/2 flex flex-col gap-6 lg:gap-12 justify-center text-center '>
            {slides[currentIndex].logo
              ? (
              <Image
                src={slides[currentIndex].logo}
                alt={slides[currentIndex].title}
                className='mx-auto max-h-[95px] object-cover object-center'
                width={400}
                height={400}
              />
                )
              : (
              <h2 className='text-8xl font-bold'>
                {slides[currentIndex].title}
              </h2>
                )}
            <p className='lg:mt-4 text-xl md:text-3xl text-start leading-8'>
              {slides[currentIndex].description}
            </p>
          </div>
        </div>
        <div className='flex flex-row gap-6 mt-8 justify-between items-center'>
          <div onClick={handlePrev}>
            <Icon
              icon='arrowLeft'
              className='text-customGray w-6 h-6 md:w-8 md:h-8 font-extrabold cursor-pointer'
              strokeWidth={3}
            />
          </div>

          <div className='flex gap-2 '>
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-2 h-2 md:w-4 md:h-4 rounded-full transition ${
                  currentIndex === index
                    ? 'bg-primary'
                    : 'bg-customGray hover:bg-gray-500'
                }`}
              ></button>
            ))}
          </div>
          <div onClick={handleNext}>
            <Icon
              icon='arrowLeft'
              className='text-customGray w-6 h-6 md:w-8 md:h-8 font-extrabold cursor-pointer rotate-180'
              strokeWidth={3}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
