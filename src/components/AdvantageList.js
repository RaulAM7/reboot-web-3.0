'use client'

import { useRef, useState } from 'react'
import { v4 as id } from 'uuid'

export default function AdvantageList ({ cards }) {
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
        className='md:hidden max-md:flex flex-row items-stretch overflow-x-auto gap-3 hideScrollBars pl-6'
      >
        {cards.map((card, idx) => (
          <div
            key={id()}
            className='bg-secondary rounded-[4px] text-white p-6 mb-6 min-w-[260px] min-h-[220px] font-bold noselect cursor-grab'
          >
            <span className='block text-black text-2xl md:text-3xl mb-3'>
              {card.title}
            </span>
            <span className='mt-3 grow text-2xl font-bold'>{card.text}</span>
          </div>
        ))}
      </div>

      {/* View for MD and LG  */}
      <div className='hidden lg:max-lg:mx-6 md:grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-x-5 lg:gap-y-5 mb-12 '>
        {cards.map((card, idx) => (
          <div
            key={id()}
            className='bg-secondary tracking-tight font-bold px-6 lg:px-9 py-6 lg:py-16 rounded-[4px] xl:min-h-[294px]'
          >
            <span className='block text-black text-2xl lg:text-3xl mb-2 '>
              {card.title}
            </span>
            <span className='mt-3 grow text-white text-2xl lg:text-3xl'>
              {card.text}
            </span>
          </div>
        ))}
      </div>
    </>
  )
}
