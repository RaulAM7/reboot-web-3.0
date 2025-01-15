'use client'

import PageHeader from '@/sections/page_header.js'
import PageSubHeader from '@/sections/page_subheader.js'
import PageBootcamps from '@/sections/page_bootcamps.js'
import PageTestimonials from '@/sections/page_testimonials.js'
import PageWhyReboot from '@/sections/page_whyreboot.js'
import RangeReboot from '@/sections/page_rangereboot'
import PageRebootVideo from '@/sections/page_reboot_video.js'
import PageHiringPartners from '@/sections/page_hiring_partners.js'
import Image from 'next/image'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import { useTranslation } from 'react-i18next'
// import { I18NESP } from '@/i18n/ES'
// import { I18NENG } from '@/i18n/EN'

export default function Home() {
  const { t } = useTranslation('index')
  const { I18N } = useLanguage()
  const home = I18N.home

  return (
    <>
      {/* REBOOT.ACADEMY GIGANTE */}
      <div
        className='
        absolute block font-black z-[1000] noselect pointer-events-none
        left-[50%] -translate-x-1/2
        text-[150px] md:text-[300px] lg:text-[380px]
        top-[590px] md:top-[450px] lg:top-[410px] p-0'
      >
        <span className='text-[hsla(176,73%,55%,0.7)] font-nueu-machina'>
          Reboot
        </span>
        <span className='text-[hsla(220,98%,74%,0.7)] font-nueu-machina'>
          .academy
        </span>
      </div>
      <PageHeader/>
      <PageSubHeader {...(home.subheader)} />
      <PageBootcamps {...home.bootcamps} />
      <PageWhyReboot />
      <RangeReboot />
      <PageTestimonials testimonials={I18N.testimonials} />
      <PageRebootVideo />
      <PageHiringPartners {...I18N.hiringPartners} />

      <div className='relative w-full h-80 md:h-[400px] lg:h-[500px]'>
        <Image
          src='/page_bottom.png'
          alt='Reboot Academy'
          className='object-cover'
          fill
        />
      </div>
    </>
  )
}
