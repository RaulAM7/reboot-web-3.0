'use client'
import Accordion from '@/components/Accordion'
import TopHeader from '@/components/TopHeader'
import Heading from '@/components/Heading'

import { useTranslation } from 'react-i18next'

export default function Faq () {
  const { t } = useTranslation('index')
  const I18N = t('misc', { returnObjects: true })
  const faqs = t('faqs', { returnObjects: true })
  return (
    <>
      <TopHeader
        titleBlue='FAQ'
        titleWhite={I18N.faqs.title}
        imgSrc='/reboot5.jpeg'
      />
      <div className='mx-auto max-w-7xl'>
        <Heading text={I18N.faqs.adm} />
        <Accordion
          items={
            faqs && faqs.filter((f) => f.category === `${I18N.faqs.adm}`)
          }
        />

        <Heading text={I18N.faqs.bootc} />
        <Accordion
          items={
            faqs && faqs.filter((f) => f.category === `${I18N.faqs.bootc}`)
          }
        />

        <Heading text={I18N.faqs.cv} />
        <Accordion
          items={
            faqs && faqs.filter((f) => f.category === `${I18N.faqs.cv}`)
          }
        />

        <Heading text={I18N.faqs.scholarship} />
        <Accordion
          items={
            faqs &&
            faqs.filter((f) => f.category === `${I18N.faqs.scholarship}`)
          }
        />

        <Heading text={I18N.faqs.general} />
        <Accordion
          items={
            faqs &&
            faqs.filter((f) => f.category === `${I18N.faqs.general}`)
          }
        />

        <Heading text={I18N.faqs.about} />
        <Accordion
          items={
            faqs &&
            faqs.filter((f) => f.category === `${I18N.faqs.about} `)
          }
        />
      </div>
    </>
  )
}
