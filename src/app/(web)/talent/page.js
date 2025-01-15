'use client'

// import { useRouter } from 'next/navigation'
import TopHeader from '@/components/TopHeader'
import TalentSubheader from '@/sections/talent_subheader'
import TalentTeam from '@/sections/talent_team'
import TalentAdvantages from '@/sections/talent_advantages'
import TalentHiring from '@/sections/talent_hiring'
import TalentConsulting from '@/sections/talent_consulting'
import AnimatedCarousel from '@/components/AnimatedCarousel'
import MentionJustificationFocus from '@/components/MentionJustificationFocus'
import { useTranslation } from 'react-i18next'

export default function ContactForm () {
  const { t } = useTranslation('index')
  const info = t('talent', { returnObjects: true })
  const logos = t('hiringPartners.logos', { returnObjects: true })
  return (
    <>
      <TopHeader {...info.heading} small />
      <TalentSubheader />
      <TalentAdvantages />
      <TalentTeam />
      <TalentHiring />
      <TalentConsulting />
      {/* <TalentTestimonials testimonials={I18N.talent.testimonials} /> */}
      <MentionJustificationFocus />
      <div className='wrapper mb-6'>
        <h1 className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'>
          {t('misc.trust')}{' '}
        </h1>
        <AnimatedCarousel items={logos} />
      </div>
    </>
  )
}
