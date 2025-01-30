import { v4 as id } from 'uuid'

import Link from 'next/link'
import Badge from './Badge'
import Button from './Button'
import { useTranslation } from 'react-i18next'

export default function BootcampCard ({ title, editions, description, skills, mode, duration, gratis, url, last }) {
  const { t } = useTranslation()

  return (
    <div className='lg:min-h-[720px] px-6 md:px-12 py-12 w-full flex flex-col justify-between gap-6 md:gap-9 items-stretch lg:w-1/2 lg:even:border-l bootcampCard border-b border-black border3xl'>
      <h2 className='text-black text-3xl md:text-6xl lg:text-[65px] leading-[0.9] md:leading-[1] font-extrabold'>
        {title}
      </h2>
      <h3 className='text-xl md:text-3xl'>
        <span className='font-bold'> {t('misc.buttons.edition')} : </span>
        {editions[0].title}
        {/* {gratis && (
          <span className='text-primary'>
            {' '}
            &nbsp; {t('misc.buttons.free')}{' '}
          </span>
        )} */}
      </h3>
      <h3 className=' font-thin text-base md:text-2xl md:leading-[1.3]'>
        {description}
      </h3>
      <div className='flex flex-wrap gap-2'>
        {skills && skills.map((s) => <Badge key={id()} text={s} />)}
      </div>
      <div className='flex flex-col lg:flex-row sm:justify-between gap-4 lg:gap-6 md:items-end'>
        <div className='text-secondary w-full lg:w-2/3 flex items-center font-bold text-xl md:text-3xl'>
          {mode} / {duration}
        </div>
        <div>
          <Link href={url === 'soon' ? '/contacto' : `/cursos/${url}`}>
            <Button
              secondary
              text={t('misc.buttons.more')}
            />
          </Link>
        </div>
      </div>
    </div>
  )
}
