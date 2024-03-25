import { v4 as id } from 'uuid'
// import HorizontalCard from '@/components/HorizontalCard'

import { I18N } from '@/i18n'
import Button from '@/components/Button'
import Heading from '@/components/Heading'

export default function KitDigitalSubHeader () {
  const { text, imgSrc, titleBlue, titleWhite, kitDigitalImageSVG } = I18N.kitDigital.introduction

  return (
    <>
      <div className="bg-white w-full">
        <Heading text={'¿Qué es el Kit Digital?'} />

        <div className="wrapper flex flex-col lg:flex-row lg:h-[900px]">
          {/* TEXT LEFT */}
          <div
            className="py-6 pl-0 pr-4 z-50
          md:max-lg:mt-10
          lg:py-6 lg:flex-1  "
          >
            <div className="max-w-2xl lg:mx-0 max-h-[950px]">
              <h1 className='text-6xl md:text-7xl text-primary font-extrabold tracking-tight text-gray-900 mt-6'>
                {titleBlue} <span className='text-black'>{titleWhite}</span>
              </h1>
              <div className="mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6">
                {text &&
                  text.map((t) => (
                    <p
                      key={id()}
                      className="mb-6"
                      dangerouslySetInnerHTML={{ __html: t }}
                    ></p>
                  ))}
              </div>
              <div>
                <img
                  src={kitDigitalImageSVG}
                  alt="Logos Institucionales"
                  className="w-full h-full"
                />
              </div>
              <div className="mt-8">
                <div className="mt-4 sm:mt-0">
                  <Button text='Consulta las Bases' secondary={true} handleClick={() => { window.open('https://www.acelerapyme.gob.es/kit-digital', '_blank') }}/>
                </div>
              </div>
            </div>
          </div>
          {/* IMAGE */}
          <div
            key={id()}
            className="w-[100%] max-lg:h-[250px] lg:flex-1 lg:-mr-8 xl:-mr-0"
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
