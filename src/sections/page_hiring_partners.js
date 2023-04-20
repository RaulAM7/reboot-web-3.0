'use client'

import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'

export default function PageHiringPartners () {
  const containerRef = useRef(null)
  const [isMouseDown, setIsMouseDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [autoScroll, setAutoScroll] = useState(true)

  useEffect(() => {
    let scrollAnimation
    const scrollStep = 1

    const handleScroll = () => {
      if (autoScroll) {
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
    <>
      <Heading text="Hiring Partners" />
      <div className="wrapper mb-6">
        <p className='mt-6 font-light text-xl'>En Reboot Academy, nos enfocamos en conectar a nuestros alumnos con oportunidades laborales en el campo de la tecnología. Para lograr esto, hemos establecido una red de Hiring Partners, empresas que buscan constantemente talento en el área de la tecnología.</p>

        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className='flex flex-row overflow-x-auto gap-10 hideScrollBars pl-6 my-9 content-stretch'>
          {I18N.hiringPartners.map(hp => (
            <div key={id()} className='p-16 md:p-20 h-20 noselect cursor-grab relative'>
              <Image
                alt={hp.name}
                src={hp.logo}
                style={{
                  objectFit: 'contain'
                }}
                className='grayscale hover:grayscale-0'
                fill
              />
            </div>
          ))}
        </div>

        <p className='my-3 font-light text-md'>Trabajamos en colaboración con nuestros Hiring Partners para adaptar nuestro plan de estudios a sus necesidades y proporcionar a nuestros alumnos las habilidades y el conocimiento necesarios para tener éxito en sus carreras. Además, ofrecemos apoyo y orientación para el crecimiento profesional.</p>

        <p className='mb-6 font-light text-md'>Nuestra red de Hiring Partners es una muestra de nuestro compromiso con el éxito de nuestros alumnos. Estamos dedicados a conectarlos con los mejores empleadores en el campo de la tecnología y ayudarles a alcanzar sus metas profesionales.</p>

        <Button text="Unete a nuestra red" />
      </div>
    </>
  )
}
