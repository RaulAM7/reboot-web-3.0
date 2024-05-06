/* eslint-disable space-before-function-paren */
'use client'

// import { I18N } from '@/i18n'

import useLanguage from '@/hooks/useLanguage'
import Image from 'next/image'
import edTech from '../../../../../public/landing_images/edTech_landing.svg'
import Link from 'next/link'
import Button from '@/components/Button'
import SelectLanguage from '@/components/SelectLanguage'

export default function LandingEdTech() {
  const { I18N } = useLanguage()
  const landing = I18N.landing.edTech

  return (
    <div className='relative bg-black opacity-[0.99]'>
      <div className='wrapper'>
        <div className='flex justify-start items-center py-8'>
          <Image
            className='block h-8 w-auto'
            src='/logo_reboot2.svg'
            height='50'
            alt='Reboot Academy Logo'
            width='200'
          />
        </div>
      </div>
      <div className='wrapper'>
        <div className='flex flex-col justify-start items-start py-8'>
          <div className='flex flex-col md:flex-row md:justify-between md:w-full'>
          <Image
              className='block ml-[-8px]'
            src={landing.titleImg}
            height='70'
            alt='Reboot Academy Logo'
            width='550'
          />
            <SelectLanguage className=''/>
          </div>
          <p className="text-white text-32 font-normal leading-30 text-left">
            {landing.description}
          </p>
          <h3 className="text-white text-3xl font-normal leading-30 text-left">
            {landing.subTitle}
          </h3>
          <div className='flex gap-4 w-full mt-4'>
            <>
              <Link href='/'>
                <Button text={landing.moreInfo[0]} className='text-white' />
              </Link>
            </>
          </div>
        </div>
        <div className='text-white w-full flex flex-col gap-4 md:flex-row md:justify-between md:items-end h-full'>
          <Image
            src={edTech}
            height='50'
            alt='Reboot Academy Image'
            width='500'
          />
          <div className='flex gap-4 h-24 items-start md:mr-10 mx-2'>
            <>
              <Link href='/info/academy'>
                <Button text={landing.redirectButtons[0]} className='bg-transparent border border-[#36E0D6] !text-[#36E0D6]' />
              </Link>
              <Link href='/info/talent'>
                <Button text={landing.redirectButtons[1]} className='bg-transparent border border-[#36E0D6] !text-[#36E0D6]' />
              </Link>
            </>
          </div>
        </div>
      </div>
    </div>
  )
}
