'use client'

import { v4 as id } from 'uuid'
import { useEffect, useState, useRef } from 'react'
import Image from 'next/image'

export default function AnimatedCarousel ({ items }) {
  const containerRef = useRef(null)
  const [isMouseDown, setIsMouseDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [autoScroll, setAutoScroll] = useState(true)

  useEffect(() => {
    let scrollAnimation
    const scrollStep = 1

    const handleScroll = () => {
      if (autoScroll && containerRef && containerRef.current) {
        containerRef.current.scrollLeft += scrollStep

        if (containerRef.current.scrollLeft + containerRef.current.clientWidth >= containerRef.current.scrollWidth) {
          containerRef.current.scrollLeft = 0
        }
      }
      scrollAnimation = requestAnimationFrame(handleScroll)
    }

    scrollAnimation = requestAnimationFrame(handleScroll)

    return () => cancelAnimationFrame(scrollAnimation)
  }, [autoScroll])

  const handleMouseDown = (e) => {
    setIsMouseDown(true)
    setAutoScroll(false)
    containerRef.current.style.cursor = 'grabbing'
    setStartX(e.pageX - containerRef.current.offsetLeft)
    setScrollLeft(containerRef.current.scrollLeft)
  }

  const handleMouseLeave = () => {
    setIsMouseDown(false)
    setAutoScroll(true)
    containerRef.current.style.cursor = 'grab'
  }

  const handleMouseUp = () => {
    setIsMouseDown(false)
    setAutoScroll(true)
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
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      className='flex flex-row overflow-x-auto gap-10 hideScrollBars pl-6 my-9 content-stretch'>
      {items && items.map(i => (
        <div key={id()} className='p-16 md:p-20 h-20 noselect cursor-grab relative'>
          <Image
            alt={i.name}
            src={i.logo}
            style={{
              objectFit: 'contain'
            }}
            className='grayscale hover:grayscale-0'
            fill
          />
        </div>
      ))}
    </div>
  )
}
