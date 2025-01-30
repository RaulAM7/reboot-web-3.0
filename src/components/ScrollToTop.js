'use client'
import { ArrowUpIcon } from '@heroicons/react/24/outline'
import { useEffect, useState } from 'react'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setIsHovered(false)
  }

  return (
    <div
      onClick={scrollToTop}
      size='icon'
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`${
        !isVisible && 'hidden'
      } fixed bottom-4 right-4 transition-opacity flex items-center justify-center rounded-full p-4 shadow-lg ${
        isHovered ? 'bg-secondary' : 'bg-primary'
      }`}
    >
      <ArrowUpIcon className='w-5 h-5 text-white' strokeWidth={4} />
    </div>
  )
}

export default ScrollToTop
