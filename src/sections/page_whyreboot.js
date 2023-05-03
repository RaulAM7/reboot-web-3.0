'use client'

import { I18N } from '@/i18n'
import CardList from '@/components/CardList'
import Heading from '@/components/Heading.js'

export default function PageWhyReboot () {
  return (
    <>
      <Heading text="¿Por qué Reboot?" className="my-12" />
      <div className="wrapper">
        <h2 className='text-3xl text-center font-extrabold my-12'></h2>
        <CardList cards={I18N.home.whyReboot} />
      </div>
    </>
  )
}
