'use client'

import { v4 as id } from 'uuid'
import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import TalentCard from '@/components/TalentCard'

export default function TalentAdvantages () {
  const { title, list } = I18N.talent.team

  return (
    <>
      <Heading text="Equipo" className="my-12" />
      <div className="wrapper">
        <h1
          className='text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6'
          dangerouslySetInnerHTML={{ __html: title }}
        ></h1>
        <h2 className='text-3xl text-center font-extrabold my-12'></h2>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-x-4 gap-y-4 mb-12'>
          {list.map(l => (
            <TalentCard key={id()} logo={l.logo} title={l.title} text={l.text} />
          ))}
        </div>
      </div>
    </>
  )
}
