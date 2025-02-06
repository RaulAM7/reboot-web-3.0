import { useTranslation } from 'react-i18next'
// import Button from './Button'
import HiringButton from './HiringButton'

export default function BootcampInfoCard ({ isDigitalKit = false }) {
  const { t } = useTranslation()

  return (
    <>
      {!isDigitalKit && (
        <div className='hidden paddingBody py-12 lg:flex flex-col gap-9 border-black border-l 3xl:border-r p-8 w-full lg:w-1/2 bg-primary'>
          <div className='text-black text-3xl md:text-[65px] leading-[1] font-extrabold'>
            {t('misc.kitD.boot.title')}
          </div>
          <div className='grow text-base md:text-2xl font-normal'>
            {t('misc.kitD.boot.text')}
          </div>
          <div className='text-xl'>
            <div>
              {/* <Button black text={t('misc.buttons.choose')} /> */}
            </div>
          </div>
        </div>
      )}
      {isDigitalKit && (
        <div className='hidden lg:flex flex-col p-8 w-full lg:w-1/2 bg-primary'>
          <div className='text-black text-3xl md:text-5xl font-extrabold'>
            {t('misc.kitD.kit.title')}
          </div>
          <div className='my-4 grow text-base md:text-2xl font-normal'>
            {t('misc.kitD.kit.title')}
          </div>
          <div className='mt-8 text-xl'>
            <div>
              <HiringButton
                text={t('misc.buttons.ask')}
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
