'use client'
import Heading from '@/components/Heading.js'
import useLanguage from '@/hooks/useLanguage'
import { v4 as id } from 'uuid'

export default function CourseLogos ({ logos }) {
  const { I18N } = useLanguage()

  const renderLogos = () => {
    return logos.map(l => {
      return (
        <div key={id()}>
          <img
            src={l}
            alt="logo"
            className='max-h-[100px]'
          />
        </div>
      )
    })
  }
  return (
    <>
      <Heading text={I18N.misc.financed} />
      <div className="paddingBody px-6 my-6 flex flex-col sm:flex-row max-sm:justify-center gap-6">
        {
          logos
            ? renderLogos()
            : <>
                <div>
                  <img src="/logo_sepe.png" alt="Servicio Público de Empleo Estatal" className='max-h-[100px]' />
                </div>
                <div>
                  <img src="/logo_sce.jpg" alt="Servicio Canario de Empleo" className='max-h-[100px] '/>
                </div>
              </>
        }
      </div>
    </>
  )
}
