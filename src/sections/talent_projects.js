import Heading from '@/components/Heading'
import ProjectCarousel from '@/components/ProjectCarousel'
import React from 'react'
// import { useTranslation } from 'react-i18next'

export const TalentProjects = () => {
  // const { t } = useTranslation()
  const items = [
    {
      image: '/projectTalent/bg_taro.svg',
      logo: '/projectTalent/logo_taro.png',
      title: 'Proyecto 1',
      description:
        'lorem ipsum dolor sit amet dolor sit amet dolor sit amet dolor sit amet lorem ipsum dolor sit amet dolor sit amet dolor sit amet dolor sit amet lorem ipsum dolor sit amet dolor'
    },
    {
      image: '/page_header2.jpeg',
      title: 'TARO',
      description:
        'lorem ipsum dolor sit amet dolor sit amet dolor sit amet dolor sit amet lorem ipsum dolor sit amet dolor sit amet dolor sit amet dolor sit amet lorem ipsum dolor sit amet dolor '
    },
    {
      image: '/reboot1.jpeg',
      title: 'Proyecto 3',
      description:
        'lorem ipsum dolor sit amet dolor sit amet dolor sit amet dolor sit amet lorem ipsum dolor sit amet dolor sit amet dolor sit amet dolor sit amet lorem ipsum dolor sit amet dolor'
    }
  ]
  return (
    <div className='hidden md:block'>
      <Heading text='Proyectos' />
      <ProjectCarousel slides={items} />
    </div>
  )
}
