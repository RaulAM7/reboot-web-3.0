'use client'

import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import Link from 'next/link'

import AnimatedCarousel from '@/components/AnimatedCarousel'
import { useTranslation } from 'react-i18next'

export default function PageHiringPartners () {
  const { t } = useTranslation()
  const logos = t('hiringPartners.logos', { returnObjects: true })
  return (
    <>
      <Heading text={t('hiringPartners.heading')} />
      <div className="paddingBody px-6">
        <p
          className="hidden md:block tracking-wide text-4xl lg:text-5xl mt-14"
          dangerouslySetInnerHTML={{ __html: t('hiringPartners.des') }}
        ></p>
        <AnimatedCarousel items={logos} />
        <p
          className="md:hidden tracking-wide text-xl mb-8"
          dangerouslySetInnerHTML={{ __html: t('hiringPartners.des') }}
        ></p>
      </div>
      <div className="paddingBody flex items-center justify-center pb-14 lg:pb-20 ">
        <Link href="/contacto" className="">
          <Button text={t('hiringPartners.button')} className='h-fit p-3 lg:py-5'/>
        </Link>
      </div>
    </>
  )
}
