/* eslint-disable space-before-function-paren */
'use client'

import { I18N } from '@/i18n'

import TopHeader from '@/components/TopHeader'
import KitDigitalSubHeader from '@/sections/kit_digital_subheader'
import KitDigitalServices from '@/sections/kit_digital_services'
import KitDigitalLogos from '@/sections/kit_digital_logos'
import KitDigitalFAQ from '@/sections/kit_digital_faqs'
import KitDigitalSegments from '@/sections/kit_digital_segments'
export default function KitDigital() {
  // const kitDigitalServices = I18N.kitDigital
  return (
    <>
      <TopHeader {...I18N.kitDigital.heading} />
      <KitDigitalSubHeader />
      <KitDigitalSegments />
      <KitDigitalServices />
      <KitDigitalLogos />
      <KitDigitalFAQ />
    </>
  )
}
