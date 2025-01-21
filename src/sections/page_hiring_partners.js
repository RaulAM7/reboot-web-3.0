'use client'

import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import Link from 'next/link'

import AnimatedCarousel from '@/components/AnimatedCarousel'
import { useTranslation } from 'react-i18next'

export default function PageHiringPartners () {
  const { t } = useTranslation('index')
  const logos = t('hiringPartners.logos', { returnObjects: true })
  return (
    <>
      <Heading text={t('hiringPartners.heading')} />
      <div className='paddingBody flex flex-col items-center mb-6'>
        <p
          className='tracking-wide text-5xl mt-14'
          dangerouslySetInnerHTML={{ __html: t('hiringPartners.des') }}
        ></p>
        <AnimatedCarousel items={logos} />
        <Link href='/contacto' className='mb-12'>
          <Button text={t('hiringPartners.button')} />
        </Link>
      </div>
    </>
  )
}
