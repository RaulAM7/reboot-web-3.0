'use client'
import ThanksHeader from '@/sections/thanks_header'
import Link from 'next/link'
import Button from '@/components/Button'
import { useTranslation } from 'react-i18next'

export default function ThanksPage () {
  const { t } = useTranslation()

  return (
    <>
      <ThanksHeader
        title={t('misc.thanks.title')}
        desc={t('misc.thanks.desc')}
      />
      <div className='my-5 flex justify-center'>
        <Link href='/' className='w-full flex justify-center'>
          <Button
            text={t('misc.buttons.back')}
            className='hover:bg-secondary w-1/5 h-16'
          />
        </Link>
      </div>
    </>
  )
}
