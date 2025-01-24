import Heading from '@/components/Heading'
import AnimatedCarousel from '@/components/AnimatedCarousel'

// import { I18N } from '@/i18n'
import { useTranslation } from 'react-i18next'

export default function CursosCompanies () {
  const { t } = useTranslation()

  return (
    <>
      <Heading text={t('cursos.companies.title')} />
      <div className='paddingBody mb-6'>
        <AnimatedCarousel
          items={
            t('hiringPartners.logos', { returnObjects: true })
          }
        />
      </div>
    </>
  )
}
