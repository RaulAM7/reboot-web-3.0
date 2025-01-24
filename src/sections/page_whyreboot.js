'use client'

// import { I18N } from '@/i18n'
import CardList from '@/components/CardList'
import { useTranslation } from 'react-i18next'

export default function PageWhyReboot () {
  const { t } = useTranslation('index')
  return (
    <div className='flex flex-col items-center bg-creme'>
      <p className='my-12 text-6xl font-[800]'>{t('misc.why')}</p>
      <div className='paddingBody mt-2'>
        <h2 className='text-3xl text-center font-extrabold '></h2>
        <CardList cards={t('home.whyReboot', { returnObjects: true })} />
      </div>
    </div>
  )
}
