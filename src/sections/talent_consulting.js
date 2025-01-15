'use client'

import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import Icon from '@/components/Icon'
import HiringButton from '@/components/HiringButton'
import { useTranslation } from 'react-i18next'

export default function TalentConsulting () {
  const { t } = useTranslation('index')

  return (
    <>
      <Heading text={t('misc.consult')} className='my-12' />
      <div className='wrapper'>
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'
          dangerouslySetInnerHTML={{ __html: t('talent.consulting.title') }}
        ></h1>
        <div className='mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6'>
          {t('talent.consulting.text', { returnObjects: true }) &&
            t('talent.consulting.text', { returnObjects: true }).map((t) => (
              <p
                key={id()}
                className='mb-6'
                dangerouslySetInnerHTML={{ __html: t }}
              ></p>
            ))}
        </div>
        <h2 className='my-12'></h2>
        <div className='grow mt-8 flex flex-wrap justify-center gap-2 font-normal text-gray-600'>
          {t('talent.consulting.list', { returnObjects: true }) &&
            t('talent.consulting.list', { returnObjects: true }).map((item) => (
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
          <HiringButton text={t('talent.consulting.button')} />
        </div>
      </div>
    </>
  )
}
