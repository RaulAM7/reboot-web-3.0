import { v4 as id } from 'uuid'
// import { I18N } from '@/i18n'

import Heading from '@/components/Heading'
import BootcampCard from '@/components/BootcampCard'
import BootcampInfoCard from '@/components/BootcampInfoCard'
import { useTranslation } from 'react-i18next'

export default function CursosBootcamps () {
  const { t } = useTranslation()

  const courses = t('bootcamps', { returnObjects: true })

  return (
    <>
      <Heading text={t('misc.ourBootcamps')} />

      <div className='bg-creme w-full'>
        <div className='flex flex-wrap mx-auto max-w-[1920px] sm-max:gap-10 justify-start lg:p-0 3xl:group'>
          {courses.map((course, idx, arr) => (
            <BootcampCard
              key={id()}
              {...course}
              last={idx === arr.length - 1}
            />
          ))}

          {courses.length % 2 === 1 && <BootcampInfoCard />}
        </div>
      </div>
    </>
  )
}
