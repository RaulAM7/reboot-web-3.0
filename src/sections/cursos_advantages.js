import { v4 as id } from 'uuid'
import HorizontalCard from '@/components/HorizontalCard'
import Heading from '../components/Heading'

import { I18N } from '@/i18n'

export default function CursosAdvantages () {
  function showAdvantages () {
    return I18N.cursos.ventajas.map(v => <HorizontalCard key={id()} icon={v.icon} text={v.text} />)
  }

  return (
    <>
      <Heading text="Ventajas" />

      <div className='bg-white w-full'>
        <div className='wrapper grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-4 p-6'>
          { showAdvantages() }
        </div>
      </div>
    </>
  )
}
