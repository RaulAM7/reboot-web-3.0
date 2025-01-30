'use client'

import Heading from '@/components/Heading.js'
import AdvantageList from '@/components/AdvantageList'
import HiringButton from '@/components/HiringButton'
import { useTranslation } from 'react-i18next'

export default function TalentAdvantages () {
  const { t } = useTranslation('index')

  return (
    <>
      <Heading text={t('misc.advantage')} className='my-12' />
      <div className='paddingBody px-6'>
        <h2 className='text-3xl text-center font-extrabold my-12 lg:my-20'></h2>
        <AdvantageList
          cards={t('talent.advantages.list', { returnObjects: true })}
        />
        <div className='mb-10 flex justify-center'>
          <HiringButton text={t('misc.moreinfo')} />
        </div>
      </div>
    </>
  )
}
