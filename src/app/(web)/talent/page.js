'use client'

// import { useRouter } from 'next/navigation'
import TopHeader from '@/components/TopHeader'
import TalentSubheader from '@/sections/talent_subheader'
import TalentTeam from '@/sections/talent_team'
import TalentAdvantages from '@/sections/talent_advantages'
import TalentHiring from '@/sections/talent_hiring'
import TalentConsulting from '@/sections/talent_consulting'
import AnimatedCarousel from '@/components/AnimatedCarousel'

import { I18N } from '@/i18n'
export default function ContactForm () {
  const { logos } = I18N.hiringPartners
  return (
    <>
      <TopHeader {...I18N.talent.heading} />
      <TalentSubheader />
      <TalentAdvantages />
      <TalentTeam />
      <TalentHiring />
      <TalentConsulting />
      {/* <TalentTestimonials testimonials={I18N.talent.testimonials} /> */}
      <div className="wrapper mb-6">
        <h1 className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'>
          Confían en nosotros</h1>
        <AnimatedCarousel items={logos} />
      </div>
    </>
  )
}
