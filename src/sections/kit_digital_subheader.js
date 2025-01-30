import { v4 as id } from 'uuid'

import Button from '@/components/Button'
import Heading from '@/components/Heading'

export default function KitDigitalSubHeader ({
  title,
  text,
  imgSrc,
  titleBlue,
  titleWhite,
  textButton,
  url
}) {
  return (
    <>
      <div className='bg-white w-full'>
        <Heading text={title} />

        <div className=' max-w-[1920px] mx-auto flex flex-col lg:flex-row'>
          {/* TEXT LEFT */}
          <div
            className='paddingBody px-6 py-12 lg:py-20 lg:pr-4 z-50
          lg:flex-1 overflow-y-auto'
          >
            <div className='max-w-2xl lg:mx-0'>
              <h1 className='text-6xl md:text-7xl text-primary font-extrabold tracking-tight'>
                {titleBlue} <span className='text-black'>{titleWhite}</span>
              </h1>
              <div className='mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify'>
                {text &&
                  text.map((t) => (
                    <p
                      key={id()}
                      className='mb-6 leading-[1] md:leading-[1.3]'
                      dangerouslySetInnerHTML={{ __html: t }}
                    ></p>
                  ))}
              </div>
              <div className='mt-8'>
                <div className='mt-4 sm:mt-0'>
                  <Button
                    text={textButton}
                    secondary={true}
                    handleClick={() => {
                      window.open(url, '_blank')
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* IMAGE */}
          <div
            key={id()}
            className=' max-lg:h-[250px] lg:flex-1'
            style={{
              backgroundImage: `url(${imgSrc})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          ></div>
        </div>
      </div>
    </>
  )
}
