import { I18N } from '@/i18n'
import HiringButton from './HiringButton'
import KitDigitalInfo from './KitDigitalInfo'
export default function KitDigitalServiceCard ({ service }) {
  const { title, description, including, price } = service
  return (
    <div className="p-8 w-full flex flex-col items-stretch lg:w-1/2 lg:even:border-l bootcampCard border-b">
      <h2 className="text-black text-3xl md:text-5xl font-extrabold">
        {title}
      </h2>
      <h3 className="my-4 text-xl md:text-2xl">{description}</h3>
      <h3 className="text-black text-3xl md:text-4xl font-extrabold">
        {I18N.kitDigital.services.includes}
      </h3>
      <h3 className="my-4 text-xl md:text-2xl">{including}</h3>
      <h3 className="text-black text-3xl md:text-4xl font-extrabold">
        {I18N.kitDigital.services.segmentTitle}
      </h3>
      <h3 className="my-4 text-xl md:text-2xl">
        {I18N.kitDigital.services.segmentText}
      </h3>
      <h3 className="my-4 text-xl md:text-2xl">{price}</h3>
      <KitDigitalInfo text={I18N.kitDigital.services.more} className={'my-4 text-xl md:text-2xl flex flex-stretch'} moreInfo={ service.more } />
      {/* <h3 className="my-4 text-xl md:text-2xl">{I18N.kitDigital.services.more}</h3> */}
          <div>
        {/* Aquí reutilización del HiringButton para el Kit digital */}
        <HiringButton text={I18N.kitDigital.services.information} isDigitalKit={true} service={service}/>
      </div>
    </div>
  )
}
