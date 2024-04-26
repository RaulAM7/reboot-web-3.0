import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'

import Heading from '@/components/Heading'
import KitDigitalServicecard from '@/components/KitDigitalServiceCard'
import BootcampInfoCard from '@/components/BootcampInfoCard'

export default function KitDigitalServices () {
  const { I18N } = useLanguage()
  const { title, services } = I18N.kitDigital.services

  return (
    <>
      <Heading text={title} />
      <div className="wrapper flex flex-wrap sm-max:gap-10 justify-start px-6 lg:p-0">
        {services.map((service) => (
          <KitDigitalServicecard key={id()} service={service} />
        ))}
        { services.length % 2 === 1 && <BootcampInfoCard key={id()} isDigitalKit={true} /> }
      </div>
    </>
  )
}
