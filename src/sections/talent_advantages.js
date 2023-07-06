'use client'

import { I18N } from '@/i18n'
import Heading from '@/components/Heading.js'
import AdvantageList from '@/components/AdvantageList'
import Button from '@/components/Button.js'

export default function TalentAdvantages () {
  return (
    <>
      <Heading text="Ventajas" className="my-12" />
      <div className="wrapper">
        <h1 className='font-bold tracking-tight text-gray-900 mt-6
              text-4xl sm:text-5xl'>
          <span>{I18N.talent.advantagesHeading.titleBlack[0]}</span>
          <span className='font-bold tracking-tight text-primary mt-6
              text-4xl sm:text-5xl'>{I18N.talent.advantagesHeading.titleBlue}</span>
          <span className="font-bold tracking-tight text-gray-900 mt-6
              text-4xl sm:text-5xl">{I18N.talent.advantagesHeading.titleBlack[1]}</span>
        </h1>
        <h2 className='text-3xl text-center font-extrabold my-12'></h2>
        <AdvantageList cards={I18N.talent.advantages} />
        <div className="mb-10 flex justify-center">
          <Button text="Solicita más información" />
        </div>
      </div>
    </>
  )
}
