'use client'

// import { useRouter } from 'next/navigation'
import TopHeader from '@/components/TopHeader'
import TalentSubheader from '@/sections/talent_subheader'
import TalentTeam from '@/sections/talent_team'
import TalentAdvantages from '@/sections/talent_advantages'
import TalentHiring from '@/sections/talent_hiring'
import TalentConsulting from '@/sections/talent_consulting'
import AnimatedCarousel from '@/components/AnimatedCarousel'

// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import MentionJustificationFocus from '@/components/MentionJustificationFocus'

export default function ContactForm () {
  const { I18N } = useLanguage()
  const { logos } = I18N.hiringPartners
  return (
    <>
      <TopHeader {...I18N.talent.heading} small />
      <TalentSubheader />
      <TalentAdvantages />
      <TalentTeam />
      <TalentHiring />
      <TalentConsulting />
      {/* <TalentTestimonials testimonials={I18N.talent.testimonials} /> */}
      <MentionJustificationFocus/>
      <div className="wrapper mb-6">
        <h1 className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'>
          {I18N.misc.trust}</h1>
        <AnimatedCarousel items={logos} />
      </div>
    </>
  )
}
