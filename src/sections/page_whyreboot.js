'use client'

// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'
import CardList from '@/components/CardList'
import Heading from '@/components/Heading.js'

export default function PageWhyReboot () {
  const { I18N } = useLanguage()
  return (
    <>
      <Heading text={I18N.misc.why} className="my-12" />
      <div className="wrapper">
        <h2 className='text-3xl text-center font-extrabold my-12'></h2>
        <CardList cards={I18N.home.whyReboot} />
      </div>
    </>
  )
}
