import AnimatedCarousel from '@/components/AnimatedCarousel'
import Heading from '@/components/Heading'
import React from 'react'
import { useTranslation } from 'react-i18next'

export const TalentPartners = () => {
  const { t } = useTranslation()

  return (
    <>
      <Heading text={t('misc.trust')} />
      <div className='paddingBody mb-6'>
        <AnimatedCarousel
          items={t('hiringPartners.logos', { returnObjects: true })}
        />
      </div>
    </>
  )
}
