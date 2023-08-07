'use client'

import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import AdvantageList from '@/components/AdvantageList'
import CalendlyButton from '@/components/CalendlyButton/CalendlyButton'

export default function TalentAdvantages () {
  const { title, list } = I18N.talent.advantages

  return (
    <>
      <Heading text="Ventajas" className="my-12" />
      <div className="wrapper">
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'
          dangerouslySetInnerHTML={{ __html: title }}
        ></h1>
        <h2 className='text-3xl text-center font-extrabold my-12'></h2>
        <AdvantageList cards={list} />
        <div className="mb-10 flex justify-center">
          <CalendlyButton text="Solicita más información" />
        </div>
      </div>
    </>
  )
}
