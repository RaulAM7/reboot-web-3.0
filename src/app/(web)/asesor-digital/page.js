/* eslint-disable space-before-function-paren */
'use client'

// import { I18N } from '@/i18n'

import TopHeader from '@/components/TopHeader'
import KitDigitalSubHeader from '@/sections/kit_digital_subheader'
import KitDigitalServices from '@/sections/kit_digital_services'
import KitDigitalLogos from '@/sections/kit_digital_logos'
import KitDigitalSegments from '@/sections/kit_digital_segments'
import { useTranslation } from 'react-i18next'
export default function AsesorDigital() {
  const { t } = useTranslation('index')
  const info = t('asesorDigital', { returnObjects: true })
  return (
    <>
      <TopHeader {...info.heading} />
      <KitDigitalLogos url={info.services.logos.logoImg} />
      <KitDigitalSubHeader {...info.introduction} />
      <KitDigitalSegments {...info.services} />
      <KitDigitalServices {...info.services} consulting />
      <KitDigitalLogos url={info.services.logos.logoImg} />
    </>
  )
}
