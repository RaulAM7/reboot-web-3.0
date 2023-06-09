'use client'

// import { useRouter } from 'next/navigation'
import TopHeader from '@/components/TopHeader'
import HiringPartners from '@/sections/hiring_partners'
import HiringServices from '@/sections/hiring_services'
import HiringForm from '@/sections/hiring_form'

import { I18N } from '@/i18n'

export default function ContactForm () {
  // const router = useRouter()

  return (
    <>
      <TopHeader {...I18N.hiringPartners.partners_page.heading} />
      <HiringPartners />
      <HiringServices />
      <HiringForm />
    </>
  )
}
