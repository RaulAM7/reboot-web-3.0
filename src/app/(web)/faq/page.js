'use client'
import Accordion from '@/components/Accordion'
import TopHeader from '@/components/TopHeader'
import Heading from '@/components/Heading'

import useLanguage from '@/hooks/useLanguage'

export default function Faq () {
  const { I18N } = useLanguage()
  const { faqs } = I18N
  return (
    <>
      <TopHeader
        titleBlue='FAQ'
        titleWhite={I18N.misc.faqs.title}
        imgSrc='/reboot5.jpeg'
      />
      <div className='mx-auto max-w-7xl'>
        <Heading text={I18N.misc.faqs.adm} />
        <Accordion
          items={
            faqs && faqs.filter((f) => f.category === `${I18N.misc.faqs.adm}`)
          }
        />

        <Heading text={I18N.misc.faqs.bootc} />
        <Accordion
          items={
            faqs && faqs.filter((f) => f.category === `${I18N.misc.faqs.bootc}`)
          }
        />

        <Heading text={I18N.misc.faqs.cv} />
        <Accordion
          items={
            faqs && faqs.filter((f) => f.category === `${I18N.misc.faqs.cv}`)
          }
        />

        <Heading text={I18N.misc.faqs.scholarship} />
        <Accordion
          items={
            faqs &&
            faqs.filter((f) => f.category === `${I18N.misc.faqs.scholarship}`)
          }
        />

        <Heading text={I18N.misc.faqs.general} />
        <Accordion
          items={
            faqs &&
            faqs.filter((f) => f.category === `${I18N.misc.faqs.general}`)
          }
        />

        <Heading text={I18N.misc.faqs.about} />
        <Accordion
          items={
            faqs &&
            faqs.filter((f) => f.category === `${I18N.misc.faqs.about} `)
          }
        />
      </div>
    </>
  )
}
