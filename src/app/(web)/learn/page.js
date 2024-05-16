'use client'

import PageHeader from '@/sections/page_header.js'
import PageSubHeader from '@/sections/page_subheader.js'
import PageBootcamps from '@/sections/page_bootcamps.js'
import PageTestimonials from '@/sections/page_testimonials.js'
import PageWhyReboot from '@/sections/page_whyreboot.js'
import PageRebootVideo from '@/sections/page_reboot_video.js'
import PageHiringPartners from '@/sections/page_hiring_partners.js'
import Image from 'next/image'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
// import { I18NESP } from '@/i18n/ES'
// import { I18NENG } from '@/i18n/EN'

export default function Home () {
  const { I18N } = useLanguage()
  // const language = localStorage.getItem('lang') || 'Español'
  // const I18N = language === 'Español' ? I18NESP : I18NENG
  const home = I18N.home

  return (
    <>
      <PageHeader {...home.header} />
      <PageSubHeader {...home.subheader} />
      <PageBootcamps {...home.bootcamps} />
      <PageTestimonials testimonials={I18N.testimonials} />
      <PageWhyReboot />
      <PageRebootVideo />
      <PageHiringPartners {...I18N.hiringPartners} />

      <div className='relative w-full h-80 md:h-[400px] lg:h-[500px]'>
        <Image
          src="/page_bottom.png"
          alt="Reboot Academy"
          className='object-cover'
          fill
        />
      </div>
    </>
  )
}
