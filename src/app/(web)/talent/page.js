'use client'

// import { useRouter } from 'next/navigation'
import TopHeader from '@/components/TopHeader'
import TalentSubheader from '@/sections/talent_subheader'
import TalentTeam from '@/sections/talent_team'
import TalentAdvantages from '@/sections/talent_advantages'

import { I18N } from '@/i18n'
import TalentTestimonials from '@/sections/talent_testimonials'
export default function ContactForm () {
  return (
    <>
      <TopHeader {...I18N.talent.heading} />
      <TalentSubheader />
      <TalentAdvantages />
      <TalentTeam />
      <TalentTestimonials testimonials={I18N.talent.testimonials} />
    </>
  )
}
