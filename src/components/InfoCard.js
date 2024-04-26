import { v4 as id } from 'uuid'

import Link from 'next/link'
import Button from './Button'
import Icon from './Icon'
import useLanguage from '@/hooks/useLanguage'

export default function InfoCard ({ title, intro, list, scrollToForm }) {
  const { I18N } = useLanguage()

  return (
    <div className="p-8 w-full flex flex-col items-stretch lg:w-1/2 lg:even:border-l bootcampCard">
      <h2 className='text-black text-3xl md:text-5xl font-extrabold'>{ title }</h2>
      <h3 className='font-thin text-base md:text-xl mt-4'>
        { intro }
      </h3>
      <div className='grow mt-8 flex flex-wrap gap-2 font-thin'>
        {list && list.map(item => (
          <div
          key={id()}
          className='w-full flex items-center py-4 border-b last:border-0'
          >
            <Icon icon={item.icon} className='text-primary w-7 h-7' />
            <p className='pl-3 text-base md:text-xl'>{item}</p>
          </div>
        ))}
      </div>
      <div className='mt-8'>
        <div className='mt-4 sm:mt-0'>
          <Link href="">
            <Button secondary text={I18N.misc.buttons.more} handleClick={scrollToForm} />
          </Link>
        </div>
      </div>
    </div>
  )
}
