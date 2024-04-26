'use client'

// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import Heading from '@/components/Heading.js'
import CardList from '@/components/CardList'
import HiringButton from '@/components/HiringButton'

export default function TalentAdvantages () {
  const { I18N } = useLanguage()
  const { title, list } = I18N.talent.hiring

  return (
    <>
      <Heading text={I18N.misc.contract} className='my-12' />
      <div className='wrapper'>
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6 z-[-1]'
          dangerouslySetInnerHTML={{ __html: title }}
        ></h1>
        <h2 className='my-12'></h2>
        <CardList cards={list} />
        <div className='mb-10 flex justify-center'>
          <HiringButton text={I18N.misc.moreinfo} />
        </div>
      </div>
    </>
  )
}
