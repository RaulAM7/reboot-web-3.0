'use client'

import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import { v4 as id } from 'uuid'
import Link from 'next/link'

import AnimatedCarousel from '@/components/AnimatedCarousel'
import { useTranslation } from 'react-i18next'

export default function PageHiringPartners () {
  const { t } = useTranslation('index')
  const logos = t('hiringPartners.logos', { returnObjects: true })
  return (
    <>
      <Heading text={t('hiringPartners.heading')} />
      <div className='wrapper mb-6'>
        <AnimatedCarousel items={logos} />
        <p
          className='mt-6 font-light text-xl'
          dangerouslySetInnerHTML={{ __html: t('hiringPartners.intro') }}
        ></p>

        <div className='last:mb-6'>
          {t('hiringPartners.text') &&
            t('hiringPartners.text', { returnObjects: true }).map((p) => (
              <p
                key={id()}
                className='first:my-3 last:mb-6 font-light text-xl'
                dangerouslySetInnerHTML={{ __html: p }}
              ></p>
            ))}
        </div>

        <Link href='/contacto'>
          <Button text={t('hiringPartners.button')} />
        </Link>
      </div>
    </>
  )
}
