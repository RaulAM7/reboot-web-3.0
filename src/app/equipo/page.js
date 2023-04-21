import TopHeader from '@/components/TopHeader'
import { I18N } from '@/i18n'

export default function Team () {
  console.log(I18N.cursos)
  return (
    <>
      <TopHeader
        {...I18N.cursos.heading}
      />
    </>
  )
}
