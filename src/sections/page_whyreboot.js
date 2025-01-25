'use client'

// import { I18N } from '@/i18n'
import CardList from '@/components/CardList'
import { useTranslation } from 'react-i18next'

export default function PageWhyReboot () {
  const { t } = useTranslation('index')
  return (
    <div className='md:flex md:flex-col items-center bg-creme'>
      <p className='py-6 md:my-12 text-3xl text-center lg:text-6xl font-[800]'>{t('misc.why')}</p>
      <div className='mt-2'>
        <CardList cards={t('home.whyReboot', { returnObjects: true })} />
      </div>
    </div>
  )
}
