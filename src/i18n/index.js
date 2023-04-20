export const I18N = {
  navigation: [
    { name: 'Cursos', href: '/cursos', current: true },
    { name: 'Equipo', href: '/equipo', current: false },
    { name: 'Talent', href: '/talent', current: false },
    { name: 'Contacto', href: '/contacto', current: false }
  ],
  bootcamps: {
    title: 'Nuestros Bootcamps',
    courses: [
      {
        title: 'Desarrollo web full-stack',
        editions: [
          'Mayo 2023',
          'Septiembre 2023'
        ],
        url: '#',
        mode: 'Full-time / Streaming',
        duration: '6 meses',
        gratis: false
      },
      {
        title: 'Desarrollo web full-stack & mobile',
        editions: [
          'Mayo 2023',
          'Septiembre 2023'
        ],
        url: '#',
        mode: 'Full-time / Presenciual',
        duration: '6 meses',
        gratis: true
      },
      {
        title: 'Digital Product Design',
        editions: [
          'Septiembre 2023'
        ],
        url: '#',
        mode: 'Full-time / Streaming',
        duration: '6 meses',
        gratis: false
      }
    ]
  },
  testimonials: [
    {
      name: 'Rafael Toledo',
      position: 'Desarrollador Web Full-Stack',
      testimony: 'Reboot ha supuesto para mí un aprendizaje acelerado no sólo a nivel técnico sino también a nivel personal. Nunca había visto nada sobre programación, y al principio me parecía un reto enorme. Lo cierto es que con la ayuda y el apoyo de todos los profesores y compañeros he tenido una experiencia buenísima. Ahora me veo preparado para afrontar nuevos retos a nivel profesional.',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      name: 'Patricia Santana',
      position: 'Desarrolladora Web Full-Stack',
      testimony: 'Reboot ha supuesto para mí un aprendizaje acelerado no sólo a nivel técnico sino también a nivel personal. Nunca había visto nada sobre programación, y al principio me parecía un reto enorme. Lo cierto es que con la ayuda y el apoyo de todos los profesores y compañeros he tenido una experiencia buenísima. Ahora me veo preparado para afrontar nuevos retos a nivel profesional.',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      name: 'David Cabello',
      position: 'Desarrollador Web Full-Stack',
      testimony: 'Reboot ha supuesto para mí un aprendizaje acelerado no sólo a nivel técnico sino también a nivel personal. Nunca había visto nada sobre programación, y al principio me parecía un reto enorme. Lo cierto es que con la ayuda y el apoyo de todos los profesores y compañeros he tenido una experiencia buenísima. Ahora me veo preparado para afrontar nuevos retos a nivel profesional.',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      name: 'Adrián Velazquez',
      position: 'Desarrollador Web Full-Stack',
      testimony: 'Reboot ha supuesto para mí un aprendizaje acelerado no sólo a nivel técnico sino también a nivel personal. Nunca había visto nada sobre programación, y al principio me parecía un reto enorme. Lo cierto es que con la ayuda y el apoyo de todos los profesores y compañeros he tenido una experiencia buenísima. Ahora me veo preparado para afrontar nuevos retos a nivel profesional.',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  ],
  footer: {
    social: {
      instagram: {
        text: 'Instagram',
        url: 'https://www.instagram.com/reboot.academy/'
      },
      whatsapp: {
        text: 'Whatsapp',
        url: 'https://wa.me/34722777505'
      },
      tiktok: {
        text: 'TikTok',
        url: 'https://www.tiktok.com/@reboot.academy'
      },
      linkedin: {
        text: 'LinkedIn',
        url: 'https://www.linkedin.com/school/rebootacademy/'
      }
    },
    sitemap: {
      title: 'Bootcamps',
      bootcamps: [
        { text: 'Desarrollo Web Full-Stack', url: '#' },
        { text: 'Desarrollo Web Full-Stack & Mobile', url: '#' },
        { text: 'Digital Product Design', url: '#' }
      ]
    },
    faq: {
      title: '¿Tienes dudas?',
      faq_title: 'Preguntas frecuentes',
      contact_title: 'Contacto'
    },
    copyright: {
      title: '2023 Reboot Academy',
      terms: 'Términos y Condiciones',
      privacy: 'Politica de Privacidad'
    }
  }
}

export function classNames (...classes) {
  return classes.filter(Boolean).join(' ')
}
