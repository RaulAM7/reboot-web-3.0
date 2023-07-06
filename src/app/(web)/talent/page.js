'use client'

// import { useRouter } from 'next/navigation'
import TopHeader from '@/components/TopHeader'
import TalentSubheader from '@/sections/talent_subheader'
import HiringServices from '@/sections/hiring_services'
import TalentAdvantages from '@/sections/talent_advantages'

import { I18N } from '@/i18n'
export default function ContactForm () {
  return (
    <>
      <TopHeader {...I18N.talent.heading} />
      <TalentSubheader />
      <TalentAdvantages />
      <HiringServices />
    </>
  )
}
