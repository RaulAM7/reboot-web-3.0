/* eslint-disable space-before-function-paren */
'use client'

// import { I18N } from '@/i18n'

import TopHeader from '@/components/TopHeader'
import KitDigitalSubHeader from '@/sections/kit_digital_subheader'
import KitDigitalServices from '@/sections/kit_digital_services'
import KitDigitalLogos from '@/sections/kit_digital_logos'
import KitDigitalFAQ from '@/sections/kit_digital_faqs'
import KitDigitalSegments from '@/sections/kit_digital_segments'
import useLanguage from '@/hooks/useLanguage'
export default function KitDigital() {
  const { I18N } = useLanguage()

  return (
    <>
      <TopHeader {...I18N.kitDigital.heading} />
      <KitDigitalLogos />
      <KitDigitalSubHeader />
      <KitDigitalSegments />
      <KitDigitalServices />
      <KitDigitalLogos />
      <KitDigitalFAQ />
    </>
  )
}
