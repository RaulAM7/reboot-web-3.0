'use client'
import Heading from '@/components/Heading.js'
import useLanguage from '@/hooks/useLanguage'

export default function CourseLogos () {
  const { I18N } = useLanguage()

  return (
    <>
      <Heading text={I18N.misc.financed} />
      <div className="wrapper my-6 flex flex-col sm:flex-row max-sm:justify-center gap-6">
        <div>
          <img src="/logo_sepe.png" alt="Servicio Público de Empleo Estatal" className='max-h-[100px]' />
        </div>
        <div>
          <img src="/logo_sce.jpg" alt="Servicio Canario de Empleo" className='max-h-[100px] '/>
        </div>
      </div>
    </>
  )
}
