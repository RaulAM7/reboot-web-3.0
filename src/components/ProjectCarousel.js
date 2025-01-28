'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import HiringButton from './HiringButton'
import { useTranslation } from 'react-i18next'
import Icon from './Icon'

export default function ArrowCarousel ({ slides }) {
  const { t } = useTranslation()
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
    <div className="bg-creme">
      <div className='hidden paddingBody md:flex flex-col items-center py-8 pt-12 justify-center w-full'>
        <div
          ref={containerRef}
          className='flex flex-col md:flex-row items-center gap-6 w-full overflow-hidden bg-creme'
        >
          <div className='relative w-full md:w-1/2 h-[400px] overflow-hidden'>
            <Image
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>

          {/* Texto */}
          <div className='paddingBodyw-full md:w-1/2 flex flex-col gap-6 justify-center text-center '>
            <h2 className='text-8xl font-bold'>{slides[currentIndex].title}</h2>
            <p className='mt-4 text-2xl leading-8'>
              {slides[currentIndex].description}
            </p>
            <HiringButton
              text={t('misc.buttons.hiring')}
              className={'max-w-[300px] self-center'}
              narrow
            />
          </div>
        </div>
        <div className='flex flex-row gap-6 mt-8 justify-between items-center'>
          <div onClick={handlePrev}>
            <Icon
              icon='arrowLeft'
              className='text-customGray w-5 h-5 font-extrabold cursor-pointer'
              strokeWidth={3}
            />
          </div>

          <div className='flex gap-2 '>
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-3 h-3 rounded-full transition ${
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
              className='text-customGray w-5 h-5 font-extrabold cursor-pointer rotate-180'
              strokeWidth={3}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
