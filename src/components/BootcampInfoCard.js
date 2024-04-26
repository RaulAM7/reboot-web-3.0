import Button from './Button'
import HiringButton from './HiringButton'
import useLanguage from '@/hooks/useLanguage'

export default function BootcampInfoCard ({ isDigitalKit = false }) {
  const { I18N } = useLanguage()

  return (
    <>
      {!isDigitalKit && (
        <div className='hidden lg:flex flex-col p-8 w-full lg:w-1/2 bg-primary'>
          <div className='text-black text-3xl md:text-5xl font-extrabold'>
            {I18N.misc.kitD.boot.title}
          </div>
          <div className='my-4 grow text-base md:text-xl font-normal'>
            {I18N.misc.kitD.boot.text}
          </div>
          <div className='mt-8 text-xl'>
            <div>
              <Button black text={I18N.misc.buttons.choose} />
            </div>
          </div>
        </div>
      )}
      {isDigitalKit && (
        <div className='hidden lg:flex flex-col p-8 w-full lg:w-1/2 bg-primary'>
          <div className='text-black text-3xl md:text-5xl font-extrabold'>
            {I18N.misc.kitD.kit.title}
          </div>
          <div className='my-4 grow text-base md:text-2xl font-normal'>
            {I18N.misc.kitD.kit.title}
          </div>
          <div className='mt-8 text-xl'>
            <div>
              <HiringButton
                text={I18N.misc.buttons.ask}
                isDigitalKit={true}
                black={true}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
