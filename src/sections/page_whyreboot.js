'use client'

import { I18N } from '@/i18n'
import CardList from '@/components/CardList'

export default function PageWhyReboot () {
  return (
    <CardList cards={ I18N.pages.home.whyReboot } />
  )
}
