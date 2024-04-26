'use client'

// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import Heading from '@/components/Heading.js'
import AdvantageList from '@/components/AdvantageList'
import HiringButton from '@/components/HiringButton'

export default function TalentAdvantages () {
  const { I18N } = useLanguage()
  const { title, list } = I18N.talent.advantages

  return (
    <>
      <Heading text={I18N.misc.advantage} className='my-12' />
      <div className='wrapper'>
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'
          dangerouslySetInnerHTML={{ __html: title }}
        ></h1>
        <h2 className='text-3xl text-center font-extrabold my-12'></h2>
        <AdvantageList cards={list} />
        <div className='mb-10 flex justify-center'>
          <HiringButton text={I18N.misc.moreinfo} />
        </div>
      </div>
    </>
  )
}
