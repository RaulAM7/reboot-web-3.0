import Heading from '@/components/Heading'
import ProjectCarousel from '@/components/ProjectCarousel'
import React from 'react'
import { useTranslation } from 'react-i18next'
// import { useTranslation } from 'react-i18next'

export const TalentProjects = () => {
  const { t } = useTranslation()
  const items = t('talent.projects', { returnObjects: true })

  return (
    <div className='hidden md:block'>
      <Heading text='Proyectos' />
      <ProjectCarousel slides={items} />
    </div>
  )
}
