
import { useState } from 'react'
import Image from 'next/image'

export default function ImgAsBackground ({ src, classNamesDiv, imgAlt = 'image', classNamesImg }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`${classNamesDiv} image-container ${loaded ? 'loaded' : ''}`} >
        <Image
          src={src}
          alt={imgAlt}
          className={'object-cover ' + classNamesImg}
          quality={25}
          priority
          fill
          onLoadingComplete={() => setLoaded(true)}
        />
      </div>
  )
}
