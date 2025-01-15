'use client'

// import { I18N } from '@/i18n'
import CardList from '@/components/CardList'
import Heading from '@/components/Heading.js'
import { useTranslation } from 'react-i18next'

export default function PageWhyReboot () {
  const { t } = useTranslation('index')
  return (
    <>
      <Heading text={t('misc.why')} className='my-12' />
      <div className='wrapper'>
        <h2 className='text-3xl text-center font-extrabold my-12'></h2>
        <CardList cards={t('home.whyReboot', { returnObjects: true })} />
      </div>
    </>
  )
}
