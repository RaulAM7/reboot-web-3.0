import { I18N } from '@/i18n'

import HiringButton from './HiringButton'
import KitDigitalInfo from './KitDigitalInfo'
export default function KitDigitalServiceCard ({ service }) {
  const { title, description, including, category, price } = service

  return (
    <div className="p-8 w-full flex flex-col items-stretch justify-between lg:w-1/2 lg:even:border-l bootcampCard border-b hover:text-white">
      <h2 className="text-black text-3xl md:text-5xl font-extrabold">
        {title}
      </h2>
      <h3 className="my-4 text-xl md:text-2xl">{description}</h3>
      <h3 className="text-black text-3xl md:text-4xl font-semibold">Categoría de la solución</h3>
      <h3 className="my-4 text-xl md:text-2xl">{category}</h3>
      <h3 className="text-black text-3xl md:text-4xl font-semibold">
        {I18N.kitDigital.services.includes}
      </h3>
      <h3 className="my-4 text-xl md:text-2xl">{including}</h3>
      <h3 className="text-black text-3xl md:text-4xl font-semibold">Precio</h3>
      <h3 className="my-4 text-xl md:text-2xl">{price}</h3>
      <KitDigitalInfo
        text={I18N.kitDigital.services.more}
        title={I18N.kitDigital.services.includes}
        className={'my-4 text-xl underline text-primary font-semibold md:text-2xl flex flex-stretch'}
        moreInfo={service.more}
        segments={service.segments}
        duration={service.duration}
      />
      <div>
        {/* Here, reusing the HiringButton for the Digital Kit */}
        <HiringButton
          text={I18N.kitDigital.services.information}
          isDigitalKit={true}
          secondary={true}
        />
      </div>
    </div>
  )
}
