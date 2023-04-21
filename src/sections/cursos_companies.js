import Heading from '@/components/Heading'
import AnimatedCarousel from '@/components/AnimatedCarousel'

import { I18N } from '@/i18n'

export default function CursosCompanies () {
  return (
    <>
      <Heading text="Nuestros rebooters trabajan en..." />
      <div className='wrapper mb-6'>
        <AnimatedCarousel items={ I18N.hiringPartners } />
      </div>
    </>
  )
}
