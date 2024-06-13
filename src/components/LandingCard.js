/* eslint-disable space-before-function-paren */
'use client'

// COMPONENT NOT BEING USED. KEEPING IT FOR THE MOMENT JUST IN CASE
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/Button'
import { I18NENG } from '@/i18n/EN'
import { I18NESP } from '@/i18n/ES'

export default function LandingAcademy({ selected, fn, lang, setLang }) {
  const I18N = lang === 'Español' ? I18NESP : I18NENG
  const landing = I18N.landing[selected]

  const checkSelected = (buttonIndex) => {
    if (selected === 'academy') {
      return buttonIndex === 0 ? '/applyForm' : '/learn'
    } else if (selected === 'edTech') {
      return '/learn'
    } else {
      return '/talent'
    }
  }

  const handleClick = (lang) => {
    setLang(lang)
  }

  const checkLang = (l) => {
    return l === lang ? 'bg-primary' : 'border border-primary text-primary'
  }

  return (
    <div key={selected} className={'relative bg-black opacity-[0.99] slide-in'}>
      <div className='wrapper'>
        <div className='flex justify-start items-center py-8 clickable-img w-fit' onClick={() => fn('')}>
          <Image
            className='block h-8 w-auto'
            src='/logo_reboot2.svg'
            height='50'
            alt='Reboot Academy Logo'
            width='200'
            priority={true}
          />
        </div>
      </div>
      <div className='wrapper h-full'>
        <div className='flex flex-col justify-start items-start py-8 gap-y-2'>
          <div className='flex flex-col md:flex-row md:justify-between md:w-full'>
            <Image
              className='block'
              src={landing.titleImg}
              height='70'
              alt='Reboot Academy Logo'
              width='550'
            />
            <div className="self-end md:self-start mt-4 mr-4">
              <button
                className={`rounded px-2 mr-2 ${checkLang('Español')}`}
                onClick={() => handleClick('Español')}
              >
                ES
              </button>
              <button
                className={`rounded px-2 ${checkLang('English')}`}
                onClick={() => handleClick('English')}>
                EN
              </button>
            </div>
          </div>
          <p className="text-white text-2xl font-normal leading-30 text-left">
            {landing.description}
          </p>
          <h3 className="text-white text-3xl font-normal leading-30 text-left">
            {landing.subTitle}
          </h3>
          <div className='flex gap-4 w-full mt-4'>
            <>
              <Link href={checkSelected(0)}>
                <Button text={landing?.moreInfo[0]} className='text-white' />
              </Link>
              {
                landing.moreInfo.length === 2 ? <Link href={checkSelected(1)}><Button text={landing.moreInfo[1]} className='bg-white text-black' /> </Link> : null
              }
            </>
          </div>
        </div>
        <div className='text-white w-full h-full flex flex-col gap-4 md:flex-row md:justify-between md:items-end min-h-[500px]'>
          <Image
            src={landing.imgSrc}
            height='50'
            alt='Reboot Academy Image'
            width='500'
            quality={25}
            priority={true}
          />
          <div className='flex gap-4 h-24 items-start'>
            <>
              <Button
                handleClick={() => fn(landing.redirectButtons[0])} text={landing.redirectButtons[0].toUpperCase()} className='bg-transparent border border-[#36E0D6] !text-[#36E0D6]'
              />
              <Button
                handleClick={() => fn(landing.redirectButtons[1])} text={landing.redirectButtons[1].toUpperCase()} className='bg-transparent border border-[#36E0D6] !text-[#36E0D6]'
              />
            </>
          </div>
        </div>
      </div>
    </div>
  )
}
