'use client'

import { useRef, useState } from 'react'
import { v4 as id } from 'uuid'

export default function CardList ({ cards }) {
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
    <div className="wrapper">
      <h2 className='text-3xl text-center font-extrabold my-12'>¿Por qué Reboot?</h2>

      {/* View for Mobile -- Carousel  */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className='md:hidden max-md:flex flex-row items-stretch overflow-x-auto gap-3 hideScrollBars pl-6'>
        { cards.map((card, idx) => (
          <div key={id()} className='bg-black text-white p-6 mb-6 min-w-[250px] noselect cursor-grab'>
            <span className='block text-secondary font-black text-3xl mb-3'>{idx + 1}</span>
            <span className='font-semibold'>{card.title}</span>
            {card.text && <p className='mt-3 grow'>{card.text}</p> }
          </div>
        ))}
      </div>

      {/* View for MD and LG  */}
      <div className='hidden max-lg:mx-6 md:grid grid-cols-3 gap-x-4 gap-y-4 mb-12'>
        { cards.map((card, idx) => (
          <div key={id()} className='bg-black text-white p-6'>
            <span className='block text-secondary font-black text-3xl mb-3'>{idx + 1}</span>
            <span className='font-semibold lg:text-xl'>{card.title}</span>
            {card.text && <p className='mt-3 grow'>{card.text}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
