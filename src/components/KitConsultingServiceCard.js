import HiringButton from './HiringButton'
import KitConsultingInfo from './KitConsultingInfo'

export default function KitConsultingServiceCard ({
  title,
  description,
  typeTitle,
  type,
  priceTitle,
  price,
  more,
  duration,
  activitiesTitle,
  moreInfo,
  textButton
}) {
  return (
    <div className=' px-6 md:px-12 py-12 w-full flex flex-col items-stretch justify-between lg:w-1/2 lg:even:border-l bootcampCard border-b hover:text-white'>
      <h2 className='text-black text-3xl md:text-5xl font-extrabold'>
        {title}
      </h2>
      <h3 className='my-4 text-xl md:text-2xl'>{description}</h3>
      <h3 className='text-black text-3xl md:text-4xl font-semibold'>
        {typeTitle}
      </h3>
      <h3 className='my-4 text-xl md:text-2xl'>{type}</h3>
      <h3 className='text-black text-3xl md:text-4xl font-semibold'>
        {priceTitle}
      </h3>
      <h3 className='my-4 text-xl md:text-2xl'>{price}</h3>
      <KitConsultingInfo
        text={moreInfo}
        title={activitiesTitle}
        className={
          'my-4 text-xl underline text-primary font-semibold md:text-2xl flex flex-stretch'
        }
        moreInfo={more}
        duration={duration}
      />
      <div>
        {/* Here, reusing the HiringButton for the Digital Kit */}
        <HiringButton text={textButton} secondary={true} consulting />
      </div>
    </div>
  )
}
