'use client'

import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import TalentCard from '@/components/TalentCard'
import { useTranslation } from 'react-i18next'

export default function TalentTeam () {
  const { t } = useTranslation('index')

  const texts = t('talent.team.text', { returnObjects: true })
  const listCards = t('talent.team.list', { returnObjects: true })

  return (
    <>
      <Heading text={t('misc.team')} className='my-12' />
      <div className='wrapper'>
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'
          dangerouslySetInnerHTML={{ __html: t('talent.team.title') }}
        ></h1>
        <div className='mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6'>
          {texts &&
            texts.map((t) => (
              <p
                key={id()}
                className='mb-6'
                dangerouslySetInnerHTML={{ __html: t }}
              ></p>
            ))}
        </div>
        <h2
          className='text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 my-6'
          dangerouslySetInnerHTML={{ __html: t('talent.team.subTitle') }}
        ></h2>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-x-4 gap-y-4 mb-12'>
          {listCards.map((l) => (
            <TalentCard
              key={id()}
              logo={l.logo}
              title={l.title}
              text={l.text}
            />
          ))}
        </div>
      </div>
    </>
  )
}
