/* eslint-disable space-before-function-paren */
'use client'

import TopHeader from '@/components/TopHeader'
import KitDigitalSubHeader from '@/sections/kit_digital_subheader'
import { useTranslation } from 'react-i18next'

export default function Investigo () {
  const { t } = useTranslation('index')
  const info = t('investigo', { returnObjects: true })

  const logosCss = 'h-[50px]'

  return (
    <>
      <TopHeader {...info.heading} />
      <div className="bg-white">
        <div className="wrapper md:w-4/5 py-6 flex items-center justify-around flex-wrap gap-6 md:gap-x-10">
          <a
            href="https://next-generation-eu.europa.eu/index_es"
            target="_blank"
          >
            <img
              src="/financiadoEU.png"
              alt="Unión Europea"
              className={logosCss}
            />
          </a>
          <a href="https://www.sepe.es/HomeSepe" target="_blank">
            <img src="/logo_sepe.png" alt="SEPE" className={logosCss} />
          </a>
          <a href="https://planderecuperacion.gob.es/" target="_blank">
            <img
              src="/planrecuperacion.png"
              alt="Plann de Recuperación, Transformación y Resiliencia"
              className="h-[120px]"
            />
          </a>
          <a
            href="https://www.gobiernodecanarias.org/empleo/sce/principal/index.html"
            target="_blank"
          >
            <img
              src="/logo_sce.jpeg"
              alt="Gobierno de Canarias"
              className={logosCss}
            />
          </a>
        </div>
      </div>
      <KitDigitalSubHeader {...info.introduction} />
    </>
  )
}
