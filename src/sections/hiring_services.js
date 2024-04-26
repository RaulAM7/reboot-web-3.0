import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'

import Heading from '@/components/Heading'
import InfoCard from '@/components/InfoCard'

export default function HiringServices ({ scrollToForm }) {
  const { I18N } = useLanguage()
  const { title, services } = I18N.hiringPartners.partners_page.services

  return (
    <>
      <Heading text={title} />

      <div className='bg-white w-full'>
        <div className='wrapper flex flex-wrap sm-max:gap-10 justify-start px-6 lg:p-0'>
          {services.map((service) => (
            <InfoCard key={id()} {...service} scrollToForm={scrollToForm} />
          ))}
        </div>
      </div>
    </>
  )
}
