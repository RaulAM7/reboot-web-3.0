'use client'

import TopHeader from '@/components/TopHeader'
import CursosAdvantages from '@/sections/cursos_advantages'
import CursosBootcamps from '@/sections/cursos_bootcamps'
import CursosCompanies from '@/sections/cursos_companies'
import CursosFAQ from '@/sections/cursos_faq'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'

export default function Cursos () {
  const { I18N } = useLanguage()

  return (
    <>
      <TopHeader {...I18N.cursos.heading} />
      <CursosAdvantages />
      <CursosBootcamps />
      <CursosCompanies />
      <CursosFAQ />
    </>
  )
}
