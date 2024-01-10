import { v4 as id } from 'uuid'
// import HorizontalCard from '@/components/HorizontalCard'

import { I18N } from '@/i18n'
import Heading from '@/components/Heading'
import HiringButton from '@/components/HiringButton'

export default function KitDigitalSubHeader () {
  const { title, text, imgSrc } = I18N.kitDigital.introduction

  return (
    <>
      <Heading text={I18N.kitDigital.services.title} className="my-12" />
      <div className="bg-white w-full">
        <div className="wrapper flex flex-col lg:flex-row lg:h-[800px]">
          {/* TEXT LEFT */}
          <div
            className="py-6 pl-0 pr-4 z-50
          md:max-lg:mt-10
          lg:py-6 lg:flex-1  "
          >
            <div className="max-w-2xl lg:mx-0">
              <h1
                className="text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6"
                dangerouslySetInnerHTML={{ __html: title }}
              ></h1>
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
              <div className="mt-8">
                <div className="mt-4 sm:mt-0">
                  <HiringButton text='INFO' secondary />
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
