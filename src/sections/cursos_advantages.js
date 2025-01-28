import { v4 as id } from 'uuid'
import HorizontalCard from '@/components/HorizontalCard'
import Heading from '../components/Heading'

// import { I18N } from '@/i18n'
import { useTranslation } from 'react-i18next'

export default function CursosAdvantages () {
  const { t } = useTranslation()

  const { advantages, title } = t('cursos.advantages', { returnObjects: true })

  return (
    <>
      <Heading text={ title } />

      <div className='bg-creme w-full'>
        <div className='paddingBody grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-6 lg:py-12'>
          {advantages.map(ventaja =>
            <HorizontalCard key={id()} icon={ventaja.icon} text={ventaja.text} />
          )}
        </div>
      </div>
    </>
  )
}
