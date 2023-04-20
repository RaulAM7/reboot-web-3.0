import PageHeader from '@/sections/page_header.js'
import PageSubHeader from '@/sections/page_subheader.js'
import PageBootcamps from '@/sections/page_bootcamps.js'
import PageTestimonials from '@/sections/page_testimonials.js'
import PageWhyReboot from '@/sections/page_whyreboot.js'
import PageRebootVideo from '@/sections/page_reboot_video.js'
import PageHiringPartners from '@/sections/page_hiring_partners.js'

export default function Home () {
  return (
    <>
      <PageHeader />
      <PageSubHeader />
      <PageBootcamps />
      <PageTestimonials />
      <PageWhyReboot />
      <PageRebootVideo />
      <PageHiringPartners />
    </>
  )
}
