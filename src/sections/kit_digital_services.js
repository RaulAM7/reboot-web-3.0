import { v4 as id } from 'uuid'
import { I18N } from '@/i18n'

import Heading from '@/components/Heading'
import KitDigitalServicecard from '@/components/KitDigitalServiceCard'

export default function KitDigitalServices ({ scrollToForm }) {
  const { title, services } = I18N.kitDigital.services

  return (
    <>
          <Heading text={title} />
          <div className='flex'>
      {services.map((service) => (
          <KitDigitalServicecard key={id()} service={service} />
      ))}
        </div>
    </>
  )
}
