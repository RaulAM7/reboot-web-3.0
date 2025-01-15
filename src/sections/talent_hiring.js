'use client'

// import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import CardList from '@/components/CardList'
import HiringButton from '@/components/HiringButton'
import { useTranslation } from 'react-i18next'

export default function TalentAdvantages () {
  const { t } = useTranslation('index')
  const listCard = t('talent.hiring.list', { returnObjects: true })

  return (
    <>
      <Heading text={t('misc.contract')} className='my-12' />
      <div className='wrapper'>
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6 z-[-1]'
          dangerouslySetInnerHTML={{ __html: t('talent.hiring.title') }}
        ></h1>
        <h2 className='my-12'></h2>
        <CardList cards={listCard} />
        <div className='mb-10 flex justify-center'>
          <HiringButton text={t('talent.hiring.button')} />
        </div>
      </div>
    </>
  )
}
