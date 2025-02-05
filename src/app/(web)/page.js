'use client'

import PageHeader from '@/sections/page_header.js'
import PageBootcamps from '@/sections/page_bootcamps.js'
import PageTestimonials from '@/sections/page_testimonials.js'
import PageWhyReboot from '@/sections/page_whyreboot.js'
import PageHiringPartners from '@/sections/page_hiring_partners.js'
import { PageTalent } from '@/sections/page_talent'
import PageRebootVideo from '@/sections/page_reboot_video'

export default function Home () {
  return (
    <>
      <PageHeader />
      <PageBootcamps />
      <PageWhyReboot />
      <PageTestimonials />
      <PageRebootVideo />
      <PageHiringPartners />
      <PageTalent />
    </>
  )
}
