'use client'

import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import CardList from '@/components/CardList'
import CalendlyButton from '@/components/CalendlyButton/CalendlyButton'

export default function TalentAdvantages () {
  const { title, list } = I18N.talent.hiring

  return (
    <>
      <Heading text="Contratación" className="my-12" />
      <div className="wrapper">
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'
          dangerouslySetInnerHTML={{ __html: title }}
        ></h1>
        <h2 className='my-12'></h2>
        <CardList cards={list} />
        <div className="mb-10 flex justify-center">
          <CalendlyButton text="Solicita más información" />
        </div>
      </div>
    </>
  )
}
