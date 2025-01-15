'use client'

import Button from '@/components/Button.js'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 as id } from 'uuid'

export default function PageSubHeader () {
  const { t } = useTranslation('index')
  const [photoIdx, setPhotoIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const photos = t('home.subheader.photos', { returnObjects: true })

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
    console.log(src)
    switch (src) {
      case 'edtech_sub.jpeg':
        return 'object-right'
      case 'elder/audience.jpg':
        return 'object-left'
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
            lg:pb-56 lg:pt-36 lg:flex-1">
            <div className="max-w-2xl lg:mx-0 relative z-50">

              <h2
                className="mt-6 text-6xl md:text-7xl font-extrabold leading-[65px] tracking-tight text-gray-900"
                dangerouslySetInnerHTML={{ __html: t('home.subheader.title') }}
              />
              {t('home.subheader.text') && t('home.subheader.text', { returnObjects: true }).map(p =>
                <p
                  key={id()}
                  className="mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6"
                  dangerouslySetInnerHTML={{ __html: p }}
                />
              )}
            <div>
              {t('home.subheader.button') &&
                <Link href={t('home.subheader.button.url')}>
                  <Button text={t('home.subheader.button.text')}></Button>
                </Link>
              }
            </div>
            </div>
          </div>

          {/* IMAGE RIGHT */}
          {t('home.subheader.photos', { returnObjects: true })?.map((photo, idx) => (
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
