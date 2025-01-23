'use client'

import CursosAdvantages from '@/sections/cursos_advantages'
import CursosBootcamps from '@/sections/cursos_bootcamps'
import CursosCompanies from '@/sections/cursos_companies'
import CursosFAQ from '@/sections/cursos_faq'
import { useTranslation } from 'react-i18next'
import TopHeader from '@/components/TopHeader'

export default function Cursos () {
  const { t } = useTranslation('index')
  const cursos = t('cursos.heading', { returnObjects: true })

  return (
    <>
      <TopHeader
        {...cursos}
        background={cursos.background?.trim()}
        key={cursos.background}
      />
      <CursosBootcamps />
      <CursosAdvantages />
      <CursosFAQ />
      <CursosCompanies />
    </>
  )
}
