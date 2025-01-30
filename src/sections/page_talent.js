import Button from '@/components/Button'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

export const PageTalent = () => {
  const { t } = useTranslation('index')

  return (
    <div className='bg-black'>
      <div className='flex flex-col md:flex-row '>
        <div className='md:w-1/2'>
          <img src={'/talentBanner.png'} alt='text' className='w-full h-full' />
        </div>
        <div className='w-full md:w-1/2 px-6 md:px-10 lg:px-16 py-12 lg:py-24 flex flex-col justify-center gap-6 md:gap-4 lg:gap-6 bg-black text-white md:border-b-[0.5px] md:border-b-gray-500 lg:border-none'>
          <div className='w-full flex items-center justify-center'>
            <img
              src='/landing_images/reboot_talent_title.svg'
              alt='Reboot Talent Logo'
              className='w-full place-self-center'
            />
          </div>
          <p className='text-4xl md:text-4xl lg:text-7xl font-extrabold lg:mt-5 text-wrap'>
            {t('talentBanner.title')}
          </p>
          <p className='md:text-xl lg:text-3xl tracking-wider '>
            {t('talentBanner.subtitle')}
          </p>
          <div className='w-full flex justify-center items-center '>
            <Link href={'/talent'}>
              <Button
                narrow
                text={t('talentBanner.buttonText')}
                className={
                  'self-center lg:h-[50px]  md:mt-4 px-6 sm:line-clamp-1 '
                }
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
