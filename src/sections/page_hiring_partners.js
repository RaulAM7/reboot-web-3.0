'use client'

import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import { I18N } from '@/i18n'

import AnimatedCarousel from '@/components/AnimatedCarousel'

export default function PageHiringPartners () {
  return (
    <>
      <Heading text="Hiring Partners" />
      <div className="wrapper mb-6">
        <p className='mt-6 font-light text-xl'>En Reboot Academy, nos enfocamos en conectar a nuestros alumnos con oportunidades laborales en el campo de la tecnología. Para lograr esto, hemos establecido una red de Hiring Partners, empresas que buscan constantemente talento en el área de la tecnología.</p>

        <AnimatedCarousel items={ I18N.hiringPartners } />

        <p className='my-3 font-light text-md'>Trabajamos en colaboración con nuestros Hiring Partners para adaptar nuestro plan de estudios a sus necesidades y proporcionar a nuestros alumnos las habilidades y el conocimiento necesarios para tener éxito en sus carreras. Además, ofrecemos apoyo y orientación para el crecimiento profesional.</p>

        <p className='mb-6 font-light text-md'>Nuestra red de Hiring Partners es una muestra de nuestro compromiso con el éxito de nuestros alumnos. Estamos dedicados a conectarlos con los mejores empleadores en el campo de la tecnología y ayudarles a alcanzar sus metas profesionales.</p>

        <Button text="Unete a nuestra red" />
      </div>
    </>
  )
}
