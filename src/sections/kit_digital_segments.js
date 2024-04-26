'use client'

import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import Heading from '@/components/Heading.js'
import TalentCard from '@/components/TalentCard'

export default function KitDigitalSegments () {
  const { I18N } = useLanguage()
  const { segments, segmentTitle, segmentText } = I18N.kitDigital.services

  return (
    <>
      <Heading text="Segmentos" className="my-12" />
      <div className="wrapper">
        <h1
          className="text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6"
          dangerouslySetInnerHTML={{ __html: segmentTitle }}
        ></h1>
        <div className="mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6">
          {segmentText &&
            segmentText.map((t) => (
              <p
                key={id()}
                className="mb-6"
                dangerouslySetInnerHTML={{ __html: t }}
              ></p>
            ))}
        </div>
        <h2 className="my-12"></h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-4 gap-y-4 mb-12">
          {segments.map((s) => (
            <TalentCard
              key={id()}
              logo={s.logo}
              title={s.title}
              text={s.price}
            />
          ))}
        </div>
      </div>
    </>
  )
}
