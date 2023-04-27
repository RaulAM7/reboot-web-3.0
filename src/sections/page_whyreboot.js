'use client'

import { I18N } from '@/i18n'
import CardList from '@/components/CardList'

export default function PageWhyReboot () {
  return (
    <div className="wrapper">
      <h2 className='text-3xl text-center font-extrabold my-12'>¿Por qué Reboot?</h2>
      <CardList cards={I18N.pages.home.whyReboot} />
    </div>
  )
}
