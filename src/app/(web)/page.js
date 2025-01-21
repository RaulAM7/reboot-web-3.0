'use client'

import PageHeader from '@/sections/page_header.js'
import PageBootcamps from '@/sections/page_bootcamps.js'
import PageTestimonials from '@/sections/page_testimonials.js'
import PageWhyReboot from '@/sections/page_whyreboot.js'
import RangeReboot from '@/sections/page_rangereboot'
import PageRebootVideo from '@/sections/page_reboot_video.js'
import PageHiringPartners from '@/sections/page_hiring_partners.js'
import Image from 'next/image'

export default function Home () {
  return (
    <>
      <PageHeader/>
      <PageBootcamps />
      <PageWhyReboot />
      <RangeReboot />
      <PageTestimonials />
      <PageRebootVideo />
      <PageHiringPartners />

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
