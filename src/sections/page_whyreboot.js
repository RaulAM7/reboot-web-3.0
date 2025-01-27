'use client'

// import { I18N } from '@/i18n'
import CardList from '@/components/CardList'
import Heading from '@/components/Heading'
import { useTranslation } from 'react-i18next'

export default function PageWhyReboot () {
  const { t } = useTranslation('index')
  return (
    <>
      <Heading text={t('misc.why')} />
      <div className='md:flex md:flex-col items-center bg-creme'>
        <div className='my-12'>
          <CardList cards={t('home.whyReboot', { returnObjects: true })} />
        </div>
      </div>
    </>
  )
}
