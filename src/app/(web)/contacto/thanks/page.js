'use client'
import ThanksHeader from '@/sections/thanks_header'
import Link from 'next/link'
import Button from '@/components/Button'
import useLanguage from '@/hooks/useLanguage'

export default function ThanksPage () {
  const { I18N } = useLanguage()

  return (
    <>
      <ThanksHeader
        title={I18N.misc.thanks.title}
        desc={I18N.misc.thanks.descReboot }
      />
      <div className='my-5 flex justify-center'>
        <Link href='/' className='w-full flex justify-center'>
          <Button
            text={I18N.misc.buttons.back}
            className='hover:bg-secondary w-1/5 h-16'
          />
        </Link>
      </div>
    </>
  )
}
