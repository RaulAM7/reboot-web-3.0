'use client'

import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import Heading from '@/components/Heading.js'
import Icon from '@/components/Icon'
import HiringButton from '@/components/HiringButton'

export default function TalentConsulting () {
  const { I18N } = useLanguage()
  const { title, text, list, button } = I18N?.talent?.consulting

  return (
    <>
      <Heading text={I18N.misc.consult} className='my-12' />
      <div className='wrapper'>
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'
          dangerouslySetInnerHTML={{ __html: title }}
        ></h1>
        <div className='mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6'>
          {text &&
            text.map((t) => (
              <p
                key={id()}
                className='mb-6'
                dangerouslySetInnerHTML={{ __html: t }}
              ></p>
            ))}
        </div>
        <h2 className='my-12'></h2>
        <div className='grow mt-8 flex flex-wrap justify-center gap-2 font-normal text-gray-600'>
          {list &&
            list.map((item) => (
              <div
                key={id()}
                className='w-full flex items-center py-4 border-b last:border-0'
              >
                <Icon icon={item.icon} className='text-primary w-7 h-7' />
                <p
                  className='flex-1 pl-3 text-base md:text-xl'
                  dangerouslySetInnerHTML={{ __html: item }}
                ></p>
              </div>
            ))}
          <HiringButton text={button} />
        </div>
      </div>
    </>
  )
}
