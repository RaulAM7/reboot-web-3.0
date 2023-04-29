import Heading from '@/components/Heading'
import AnimatedCarousel from '@/components/AnimatedCarousel'

import { I18N } from '@/i18n'

export default function CursosCompanies () {
  return (
    <>
      <Heading text={ I18N.cursos.companies.title } />
      <div className='wrapper mb-6'>
        <AnimatedCarousel items={ I18N.hiringPartners.logos } />
      </div>
    </>
  )
}
