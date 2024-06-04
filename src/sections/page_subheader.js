'use client'

import Button from '@/components/Button.js'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { v4 as id } from 'uuid'

export default function PageSubHeader ({ title, text, button, photos }) {
  const [photoIdx, setPhotoIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (photos.length > 1) {
      const interval = setInterval(() => {
        setPhotoIdx((prevPhotoIdx) => (prevPhotoIdx === photos.length - 1 ? 0 : prevPhotoIdx + 1))
      }, 1000)

      return () => {
        clearInterval(interval)
      }
    }
  }, [photos])

  return (
    <div className="bg-white w-fullc -z-10 relative">
      <div className="wrapper flex flex-col lg:flex-row lg:h-[600px]">

        {/* TEXT LEFT */}
        <div className="py-6 pl-0 pr-4 z-50
          md:max-lg:mt-10
          lg:pb-56 lg:pt-36 lg:flex-1  ">
          <div className="max-w-2xl lg:mx-0">

            <h1 className="mt-6 text-6xl md:text-7xl font-extrabold leading-[65px] tracking-tight text-gray-900">
              { title }
            </h1>
            <p className="mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6">
              { text }
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <Link href={button.url}>
                <Button text={button.text}></Button>
              </Link>
            </div>
          </div>
        </div>

        {/* IMAGE RIGHT */}
        {photos.map((photo, idx) => (
          // <div
          //   key={id()}
          //   className={
          //     `w-[100%] max-lg:h-[250px] lg:flex-1 lg:-mr-8 ${
          //       photoIdx === idx
          //       ? 'block'
          //       : 'hidden'
          //     }`
          //   }
          //   style={{
          //     backgroundImage: `url(/${photo})`,
          //     backgroundSize: 'cover',
          //     backgroundPosition: 'center'
          //   }}>
          // </div>

          <div
            key={id()}
            className={`image-container ${loaded ? 'loaded' : ''}
            w-[100%]
            max-lg:h-[250px]
            lg:flex-1 lg:-mr-8 ${photoIdx === idx
              ? 'block'
              : 'hidden'
            } relative z-[0]`} >
            <Image
              src={`/${photo}`}
              alt={photo}
              quality={50}
              className={'object-cover z-[0]'}
              fill
              onLoadingComplete={() => setLoaded(true)}
              // objectFit="cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
