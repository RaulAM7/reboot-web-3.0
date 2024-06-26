/* eslint-disable space-before-function-paren */
'use client'

import TopHeader from '@/components/TopHeader'
import KitDigitalSubHeader from '@/sections/kit_digital_subheader'
import KitDigitalServices from '@/sections/kit_digital_services'
import KitDigitalLogos from '@/sections/kit_digital_logos'
import KitDigitalFAQ from '@/sections/kit_digital_faqs'
import KitDigitalSegments from '@/sections/kit_digital_segments'
import useLanguage from '@/hooks/useLanguage'
export default function KitDigital() {
  const { I18N } = useLanguage()
  const info = I18N.kitDigital
  return (
    <>
      <TopHeader {...info.heading} />
      <KitDigitalLogos url={info.services.logos.logoImg} />
      <KitDigitalSubHeader {...info.introduction} />
      <KitDigitalSegments {...info.services} />
      <KitDigitalServices {...info.services} />
      <KitDigitalLogos url={info.services.logos.logoImg} />
      <KitDigitalFAQ />
    </>
  )
}
