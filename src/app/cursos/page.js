import TopHeader from '@/components/TopHeader'
import CursosAdvantages from '@/sections/cursos_advantages'
import CursosBootcamps from '@/sections/cursos_bootcamps'
import { I18N } from '@/i18n'

export default function Cursos () {
  return (
    <>
      <TopHeader
        {...I18N.cursos.heading}
      />
      <CursosAdvantages />
      <CursosBootcamps />
    </>
  )
}
