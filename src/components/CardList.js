'use client'

import { useRef, useState } from 'react'
import { v4 as id } from 'uuid'

export default function CardList ({ cards, primaryColor = false }) {
  const containerRef = useRef(null)
  const [isMouseDown, setIsMouseDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const handleMouseDown = (e) => {
    setIsMouseDown(true)
    containerRef.current.style.cursor = 'grabbing'
    setStartX(e.pageX - containerRef.current.offsetLeft)
    setScrollLeft(containerRef.current.scrollLeft)
  }

  const handleMouseLeave = () => {
    setIsMouseDown(false)
    containerRef.current.style.cursor = 'grab'
  }

  const handleMouseUp = () => {
    setIsMouseDown(false)
    containerRef.current.style.cursor = 'grab'
  }

  const handleMouseMove = (e) => {
    if (!isMouseDown) return
    e.preventDefault()
    const x = e.pageX - containerRef.current.offsetLeft
    const scrollX = (x - startX) * 2
    containerRef.current.scrollLeft = scrollLeft - scrollX
  }

  return (
    <>
      {/* View for Mobile -- Carousel  */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className='md:hidden max-md:flex flex-row items-stretch overflow-x-auto gap-6 hideScrollBars px-6 mb-12'
      >
        {cards?.map((card, idx) => (
          <div
            key={id()}
            className='bg-secondary text-white rounded-[4px] py-8 px-6 min-w-[280px] min-h-[280px] noselect cursor-grab'
          >
            {/* <span className="block text-secondary font-extrabold text-5xl leading-1 mb-3">
              {idx + 1}
            </span> */}
            <p className='font-extrabold text-black text-xl mb-6'>{card.title}</p>
            <p className='font-extrabold text-xl'>{card.text}</p>
          </div>
        ))}
      </div>

      {/* View for MD and LG  */}
      <div className='hidden paddingBody md:grid grid-cols-3 gap-x-2 lg:gap-x-4 gap-y-2 lg:gap-y-4 '>
        {cards?.map((card, idx) => (
          <div key={id()} className='flex flex-col justify-start bg-secondary text-white p-8 rounded-[4px]'>
            {/* <span className='  text-secondary font-black text-6xl mb-3'>
              {idx + 1}
            </span> */}
            <span className='font-extrabold text-xl lg:text-3xl text-black'>
              {card.title}
            </span>
            <p className='font-extrabold mt-2 text-xl lg:text-3xl leading-[1.1]'>
              {card.text}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}
