import Image from 'next/image'

export default function ImgAsBackground ({ src, classNamesDiv, imgAlt = 'image', classNamesImg }) {
  return (
      <div className={ classNamesDiv }>
        <Image
          src={src}
          alt={imgAlt}
          className={'object-cover ' + classNamesImg}
          fill
        />
      </div>
  )
}
