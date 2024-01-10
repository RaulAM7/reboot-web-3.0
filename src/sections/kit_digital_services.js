import { v4 as id } from 'uuid'
import { I18N } from '@/i18n'

import Heading from '@/components/Heading'

export default function KitDigitalServices ({ scrollToForm }) {
  const { title, services } = I18N.kitDigital.services

  return (
    <>
          <Heading text={title} />
          {
            services.map((service) => (
                <div key={id()} > { service.title } </div>
            ))
          }
    </>
  )
}
