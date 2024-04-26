import { v4 as id } from 'uuid'
import HorizontalCard from '@/components/HorizontalCard'
import Heading from '../components/Heading'

// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'

export default function CursosAdvantages () {
  const { I18N } = useLanguage()

  const { advantages, title } = I18N.cursos.advantages

  return (
    <>
      <Heading text={ title } />

      <div className='bg-white w-full'>
        <div className='wrapper grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-4 p-6'>
          {advantages.map(ventaja =>
            <HorizontalCard key={id()} icon={ventaja.icon} text={ventaja.text} />
          )}
        </div>
      </div>
    </>
  )
}
