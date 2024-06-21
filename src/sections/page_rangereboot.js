'use client'

import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import Heading from '@/components/Heading.js'

export default function PageWhyReboot () {
  const { I18N } = useLanguage()
  return (
    <>
      <Heading text={I18N.misc.range} className="my-12" />
      <div className="wrapper my-8">
        {
          I18N.misc.rangeText &&
          I18N.misc.rangeText.map(p =>
            <p
              key={id()}
              className="mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6"
              dangerouslySetInnerHTML={{ __html: p }}
            />
          )
        }
      </div>
    </>
  )
}
