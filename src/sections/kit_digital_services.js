import { v4 as id } from 'uuid'

import Heading from '@/components/Heading'
import KitDigitalServicecard from '@/components/KitDigitalServiceCard'
import BootcampInfoCard from '@/components/BootcampInfoCard'
import KitConsultingServiceCard from '@/components/KitConsultingServiceCard'

export default function KitDigitalServices ({ title, moreInfo, textButton, services, consulting }) {
  return (
    <>
      <Heading text={title} />
      <div className=' flex flex-wrap mx-auto max-w-[1920px] sm-max:gap-10 justify-start '>
        {services.map((service) => {
          return consulting
            ? (
            <KitConsultingServiceCard
              key={id()}
              {...service}
              moreInfo={moreInfo}
              textButton={textButton}
            />
              )
            : (
            <KitDigitalServicecard key={id()} service={service} />
              )
        })}
        {services.length % 2 === 1 && (
          <BootcampInfoCard key={id()} isDigitalKit={true} />
        )}
      </div>
    </>
  )
}
