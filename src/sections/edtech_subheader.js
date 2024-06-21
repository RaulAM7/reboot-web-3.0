'use client'

import Button from '@/components/Button.js'
import Icon from '@/components/Icon'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { v4 as id } from 'uuid'

export default function PageSubHeader ({ title, text, button, photos, list }) {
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

  const setPosition = (src) => {
    switch (src) {
      case 'edtech_sub.jpeg':
        return 'object-right'
      default:
        return ''
    }
  }

  return (
    <div className="bg-white w-full relative">
        <div className="wrapper flex flex-col lg:flex-row lg:h-[600px]">

          {/* TEXT LEFT */}
          <div className="py-6 pl-0 pr-4
            md:max-lg:mt-10
            lg:flex-1 h-fit">
            <div className="max-w-2xl lg:mx-0 relative z-50">
              <h1
                className="text-6xl md:text-7xl font-extrabold leading-[65px] tracking-tight text-gray-900"
                dangerouslySetInnerHTML={{ __html: title }}
              />
              {text && text.map(p =>
                <p
                  key={id()}
                  className="mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6"
                  dangerouslySetInnerHTML={{ __html: p }}
                />
              )}
              <div className='grow flex flex-wrap justify-center gap-2 font-normal text-gray-600'>
                {list && list.map(item => (
                  <div
                    key={id()}
                    className='w-full flex items-center py-4 border-b last:border-0'
                  >
                    <Icon icon={item.icon} className='text-primary w-7 h-7' />
                    <p
                      className='flex-1 pl-3 text-base md:text-xl'
                      dangerouslySetInnerHTML={{ __html: item }}
                    ></p>
                  </div>
                ))}
              </div>
              {button &&
                <Link href={button.url}>
                  <Button text={button.text}></Button>
                </Link>
              }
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
                className={`object-cover z-[0] ${setPosition(photo)}`}
                fill
                onLoadingComplete={() => setLoaded(true)}
              />
            </div>
          ))}
        </div>
      </div>
  )
}
