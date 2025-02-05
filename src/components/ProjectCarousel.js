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
    <div className='bg-white'>
      <div
        className='
      max-w-[1900px] mx-auto w-full
      flex flex-col items-center justify-center
      pb-8 lg:py-8 pt-8 lg:pt-12 '
      >
        <div
          ref={containerRef}
          className='flex flex-col lg:flex-row items-center w-full overflow-hidden bg-creme'
        >
          <div
            className='
            relative w-full overflow-hidden
            h-1/2 lg:w-1/2 min-h-[360px] sm:h-[400px] lg:h-[800px] '
          >
            <Image
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              className='w-full h-full object-cover object-center'
              fill
              sizes='(max-width: 1024px) 100vw, (max-width: 1536px) 50vw, 800px'
            />
          </div>

          <div
            className='
            flex flex-col gap-6 lg:gap-12 justify-center text-center
            min-h-[360px] w-full
            px-6 md:px-14 py-10 lg:py-0 lg:mt-12 lg:w-1/2 '
          >
            {slides[currentIndex].logo
              ? (
              <img
                src={slides[currentIndex].logo}
                alt={slides[currentIndex].title}
                className='mx-auto w-auto h-14 md:h-auto object-cover object-center'
              />
                )
              : (
              <h2 className='text-8xl font-bold'>
                {slides[currentIndex].title}
              </h2>
                )}
            <p className='lg:mt-4 text-xl leading-[1.2] md:text-3xl text-start md:leading-8'>
              {slides[currentIndex].description}
            </p>
          </div>
        </div>
        <div className='flex flex-row gap-8 md:gap-12 mt-6 md:mt-10 md:mb-4 justify-between items-center'>
          <div onClick={handlePrev}>
            <Icon
              icon='arrowLeft'
              className='text-customGray w-4 h-4 md:w-8 md:h-8 font-extrabold cursor-pointer'
              strokeWidth={3}
            />
          </div>

          <div className='flex gap-2 md:gap-6 '>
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
              className='text-customGray w-4 h-4  md:w-8 md:h-8 font-extrabold cursor-pointer rotate-180'
              strokeWidth={3}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
