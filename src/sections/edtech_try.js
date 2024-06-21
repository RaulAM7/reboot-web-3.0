'use client'

import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import Link from 'next/link'
import Button from '@/components/Button.js'

// import useLanguage from '@/hooks/useLanguage'
import Heading from '@/components/Heading.js'

export default function EdtechTry ({ title, text, button }) {
  // const { I18N } = useLanguage()
  // const edtechTry = I18N.edtech.try
  return (
    <>
      <Heading text={ title } className="my-12" />
      <div className="wrapper mt-8">
        {
          text &&
          text.map(p =>
            <p
              key={id()}
              className="mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6"
              dangerouslySetInnerHTML={{ __html: p }}
            />
          )
        }
      </div>
      <div className='flex justify-center py-4'>
        { button &&
          <Link href={ button.url }>
            <Button text={ button.text }></Button>
          </Link>
        }
      </div>
    </>
  )
}
