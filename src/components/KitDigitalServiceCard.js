import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'

import HiringButton from './HiringButton'
import KitDigitalInfo from './KitDigitalInfo'
export default function KitDigitalServiceCard ({ service }) {
  const { title, description, including } = service
  return (
    <div className="p-8 w-full flex flex-col items-stretch lg:w-1/2 lg:even:border-l bootcampCard border-b hover:text-white">
      <h2 className="text-black text-3xl md:text-5xl font-extrabold">
        {title}
      </h2>
      <h3 className="my-4 text-xl md:text-2xl">{description}</h3>
      <h3 className="text-black text-3xl md:text-4xl font-extrabold">
        {I18N.kitDigital.services.includes}
      </h3>
      <h3 className="my-4 text-xl md:text-2xl">{including}</h3>
      {/* <h3 className="text-black text-3xl md:text-4xl font-extrabold">
        {I18N.kitDigital.services.segmentTitle}
      </h3>
      <h3 className="my-4 text-xl md:text-2xl">
        {I18N.kitDigital.services.segmentText}
      </h3>
      <h3 className="text-black text-3xl md:text-4xl font-extrabold">
        {I18N.kitDigital.services.segmentTitle}
      </h3>
      <h3 className="my-4 text-xl md:text-2xl">
        {I18N.kitDigital.services.segmentText}
      </h3>
      <h3 className="text-black text-3xl md:text-4xl font-extrabold">
        {I18N.kitDigital.services.segmentTitle}
      </h3> */}
      {/* <h3 className="my-4 text-xl md:text-2xl">
        {I18N.kitDigital.services.segmentText}
      </h3> */}
      {/* <h3 className="my-4 text-xl md:text-2xl">{price}</h3> */}
      <h3 className="text-black text-3xl md:text-4xl font-extrabold">
        Segmentos
      </h3>
      <h3 className='my-4 text-xl md:text-2xl'>
        La ayuda se ajustará al segmento al que pertenece cada empresa.
      </h3>
      {I18N.kitDigital.services.segments.map((segment) => (
        <div key={id()}>
          <h1 className="text-lg md:text-2xl font-bold">{segment.title}</h1>
          <h1 className="text-lg md:text-2xl">{segment.price}</h1>
        </div>
      ))}
      <KitDigitalInfo
        text={I18N.kitDigital.services.more}
        title={I18N.kitDigital.services.includes}
        className={'my-4 text-xl md:text-2xl flex flex-stretch'}
        moreInfo={service.more}
        segments={service.segments}
      />
      <div>
        {/* Aquí reutilización del HiringButton para el Kit digital */}
        <HiringButton
          text={I18N.kitDigital.services.information}
          isDigitalKit={true}
          secondary={true}
        />
      </div>
    </div>
  )
}
