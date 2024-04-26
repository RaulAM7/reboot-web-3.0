import { v4 as id } from 'uuid'

import Link from 'next/link'
import Badge from './Badge'
import Button from './Button'
import useLanguage from '@/hooks/useLanguage'

export default function BootcampCard ({ title, editions, description, skills, mode, duration, gratis, url, last }) {
  const { I18N } = useLanguage()

  return (
    <div
      className={`p-8 w-full flex flex-col items-stretch lg:w-1/2 lg:even:border-l bootcampCard ${
        last ? '' : 'border-b'
      }`}
    >
      <h2 className='text-black text-3xl md:text-5xl font-extrabold'>
        {title}
      </h2>
      <h3 className='my-4 text-xl md:text-3xl'>
        <span className='font-bold'>{I18N.misc.buttons.edition}: </span>
        {editions[0].title}
        {gratis && (
          <span className='text-primary'> &nbsp; {I18N.misc.buttons.free}</span>
        )}
      </h3>
      <h3 className='grow font-thin text-base md:text-xl mt-4'>
        {description}
      </h3>
      <div className='mt-8 flex flex-wrap gap-2'>
        {skills && skills.map((s) => <Badge key={id()} text={s} />)}
      </div>
      <div className='mt-8 flex flex-wrap sm:justify-between'>
        <div className='text-secondary w-full max-sm:w-full flex items-center font-bold text-xl md:text-3xl'>
          {mode} / {duration}
        </div>
        <div className='mt-4 sm:mt-0'>
          <Link href={url === 'soon' ? '/contacto' : `/cursos/${url}`}>
            <Button secondary text={I18N.misc.buttons.more} />
          </Link>
        </div>
      </div>
    </div>
  )
}
