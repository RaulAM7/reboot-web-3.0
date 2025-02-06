import Heading from '@/components/Heading'
import { ProjectsCard } from '@/components/ProjectsCard'
// import ProjectCarousel from '@/components/ProjectCarousel'
import React from 'react'
import { useTranslation } from 'react-i18next'

export const TalentProjects = () => {
  const { t } = useTranslation()
  const items = t('talent.projects', { returnObjects: true })

  return (
    <div className='bg-creme'>
      <Heading text={t('talent.headingProject')} />
      {items?.map((project, idx) => (
        <ProjectsCard project={project} key={idx} idx={idx}/>
      ))}
      {/* <ProjectCarousel slides={items} /> */}
    </div>
  )
}
