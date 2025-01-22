import Button from '@/components/Button'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

export const PageTalent = () => {
  const { t } = useTranslation('index')

  return (
    <div className='flex'>
      <div className='w-1/2'>
        <img src={'/talentBanner.png'} alt='text' className='w-full h-full' />
      </div>
      <div className='w-1/2 px-16 py-24 flex flex-col justify- gap-6 bg-creme'>
        <img
          src='/landing_images/Reboot_Talent_Logo_Black.svg'
          alt='Reboot Talent Logo'
          className='w-full'
        />
        <p className='text-7xl font-extrabold mt-6 text-wrap'>
          {t('talentBanner.title')}
        </p>
        <p className='text-3xl tracking-wider text-clip'>
          {t('talentBanner.subtitle')}
        </p>
        <Link href={'/talent'}>
          <Button
            narrow
            text={ t('talentBanner.buttonText')}
            className={'lg:h-[50px] mt-4 px-6 sm:line-clamp-1 '}
          />
        </Link>
      </div>
    </div>
  )
}
