/* eslint-disable space-before-function-paren */
'use client'

import TopHeader from '@/components/TopHeader'
import KitDigitalSubHeader from '@/sections/kit_digital_subheader'
import { useTranslation } from 'react-i18next'

export default function Investigo() {
  const { t } = useTranslation('index')
  const info = t('investigo', { returnObjects: true })

  const logosCss = 'h-[50px] w-auto self-start'

  return (
    <>
      <TopHeader {...info.heading} />
      <div className='bg-white'>
        <div
          className='paddingBody px-6 py-6
        grid grid-cols-2 justify-items-center gap-4
        md:flex md:flex-row md:items-center lg:justify-around'
        >
          <a
            href='https://next-generation-eu.europa.eu/index_es'
            target='_blank'
          >
            <img
              src='/financiadoEU.png'
              alt='Unión Europea'
              className={logosCss}
            />
          </a>
          <a href='https://www.sepe.es/HomeSepe' target='_blank'>
            <img src='/logo_sepe.png' alt='SEPE' className={logosCss} />
          </a>
          <a href='https://planderecuperacion.gob.es/' target='_blank'>
            <img
              src='/planrecuperacion.png'
              alt='Plann de Recuperación, Transformación y Resiliencia'
              className={logosCss}
            />
          </a>
          <a
            href='https://www.gobiernodecanarias.org/empleo/sce/principal/index.html'
            target='_blank'
          >
            <img
              src='/logo_sce.png'
              alt='Gobierno de Canarias'
              className={logosCss}
            />
          </a>
        </div>
      </div>
      <KitDigitalSubHeader {...info.introduction} />
    </>
  )
}
