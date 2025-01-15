'use client'

import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import { useTranslation } from 'react-i18next'

export default function PageWhyReboot () {
  const { t } = useTranslation('index')

  const rangeText = t('misc.rangeText', { returnObjects: true })
  return (
    <>
      <Heading text={t('misc.range')} className='my-12' />
      <div className='wrapper my-8'>
        {rangeText &&
          rangeText.map((p) => (
            <p
              key={id()}
              className='mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6'
              dangerouslySetInnerHTML={{ __html: p }}
            />
          ))}
      </div>
    </>
  )
}
