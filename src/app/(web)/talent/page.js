'use client'

// import { useRouter } from 'next/navigation'
import TopHeader from '@/components/TopHeader'
import TalentSubheader from '@/sections/talent_subheader'
import TalentAdvantages from '@/sections/talent_advantages'
import PageTestimonials from '@/sections/page_testimonials.js'
import MentionJustificationFocus from '@/components/MentionJustificationFocus'
import { useTranslation } from 'react-i18next'
import { TalentPartners } from '@/sections/talent_partners'
import { TalentProjects } from '@/sections/talent_projects'

export default function ContactForm () {
  const { t } = useTranslation('index')
  const info = t('talent', { returnObjects: true })
  return (
    <>
      <TopHeader {...info.heading} />
      <TalentSubheader />
      <TalentAdvantages />
      <TalentProjects />
      <PageTestimonials />
      <TalentPartners />
      <MentionJustificationFocus />
    </>
  )
}
