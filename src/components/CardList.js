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
        className="md:hidden max-md:flex flex-row items-stretch overflow-x-auto gap-6 hideScrollBars px-6 mb-12"
      >
        {cards?.map((card, idx) => (
          <div
            key={id()}
            className="bg-black text-white rounded-[4px] p-6  min-w-[260px] min-h-[250px] noselect cursor-grab"
          >
            <span className="block text-secondary font-extrabold text-5xl leading-1 mb-3">
              {idx + 1}
            </span>
            <span className="font-extrabold text-3xl">
              {card.title}
            </span>
          </div>
        ))}
      </div>

      {/* View for MD and LG  */}
      <div className="hidden paddingBody md:grid grid-cols-3 gap-x-4 gap-y-4 mb-12 ">
        {cards?.map((card, idx) => (
          <div
            key={id()}
            className={`bg-black p-8 rounded-[4px] ${
              primaryColor ? 'bg-primary' : 'bg-black text-white'
            }`}
          >
            <span
              className={`block text-secondary font-black text-6xl mb-3 ${
                primaryColor ? 'text-white ' : 'text-secondary'
              }`}
            >
              {idx + 1}
            </span>
            <span className="font-semibold text-3xl">{card.title}</span>
            {primaryColor && (
              <p className="mt-2 text-xl leading-[1.1]">{card.text}</p>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
