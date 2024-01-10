/* eslint-disable space-before-function-paren */
'use client'

import TopHeader from '@/components/TopHeader'
import { I18N } from '@/i18n'

export default function Team() {
  // const kitDigitalServices = I18N.kitDigital.services
  return (
    <>
      <TopHeader {...I18N.kitDigital.heading} />
    </>
  )
}
