'use client'
import Heading from '@/components/Heading.js'

export default function CourseLogos () {
  return (
    <>
      <Heading text="Curso Financiado" />
      <div className="wrapper mb-6">
        <div className='mt-6 flex flex-wrap max-sm:justify-center gap-6'>
          <img src="/logo_sepe.png" alt="Servicio Público de Empleo Estatal" />
          <img src="/logo_sce.jpg" alt="Servicio Canario de Empleo" />
        </div>
      </div>
    </>
  )
}
