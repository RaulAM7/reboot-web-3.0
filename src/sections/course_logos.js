'use client'
import Heading from '@/components/Heading.js'

export default function CourseLogos () {
  return (
    <>
      <Heading text="Curso Financiado" />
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
