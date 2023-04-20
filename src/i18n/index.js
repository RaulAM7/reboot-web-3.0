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
      name: 'Luisa Hernández',
      position: 'Desarrolladora Full-Stack',
      testimony: 'Reboot Academy fue una experiencia increíble. Aprendí mucho sobre el desarrollo web full-stack y los instructores fueron increíblemente conocedores y serviciales. El plan de estudios estaba bien estructurado y cubrió todos los temas clave. Definitivamente recomendaría este curso a cualquiera que busque impulsar su carrera en el desarrollo web.',
      photo: 'https://randomuser.me/api/portraits/women/1.jpg'
    },
    {
      name: 'Carlos Sánchez',
      position: 'Ingeniero de Software',
      testimony: 'Quedé impresionado por la calidad de la instrucción en Reboot Academy. Los instructores no solo eran expertos en su campo, sino también excelentes maestros. Fueron capaces de explicar conceptos complejos de una manera fácil de entender. Los proyectos prácticos fueron desafiantes pero también muy divertidos. Me siento seguro en mi capacidad para construir aplicaciones web full-stack gracias a este curso.',
      photo: 'https://randomuser.me/api/portraits/men/2.jpg'
    },
    {
      name: 'Valeria Gutiérrez',
      position: 'Desarrolladora Web',
      testimony: 'Reboot Academy superó mis expectativas. El plan de estudios fue completo y cubrió desde el desarrollo front-end hasta la programación back-end. Los instructores fueron pacientes, serviciales y realmente se preocuparon por nuestro éxito. La comunidad de estudiantes también fue genial, pudimos aprender de cada uno y apoyarnos mutuamente. Recomendaría este curso a cualquier persona que busque un curso completo de desarrollo web full-stack.',
      photo: 'https://randomuser.me/api/portraits/women/3.jpg'
    },
    {
      name: 'Juan Pérez',
      position: 'Ingeniero de Desarrollo Full-Stack',
      testimony: 'Reboot Academy fue una excelente inversión en mi carrera. El curso me proporcionó las habilidades y conocimientos necesarios para construir aplicaciones web full-stack desde cero. Los instructores siempre estuvieron disponibles para responder preguntas y brindar orientación. El curso fue rápido pero manejable, y ahora me siento seguro en mi capacidad para enfrentar cualquier proyecto de desarrollo web. ¡Gracias, Reboot Academy!',
      photo: 'https://randomuser.me/api/portraits/men/4.jpg'
    },
    {
      name: 'Ana Torres',
      position: 'Desarrolladora Front-End',
      testimony: 'Estaba muy impresionada con el plan de estudios en Reboot Academy. Cubrió todos los temas esenciales para el desarrollo web full-stack y brindó muchas oportunidades para la práctica práctica. Los instructores eran muy conocedores y pacientes, y brindaron comentarios individualizados para ayudarme a mejorar mis habilidades. ¡Recomendaría altamente este curso a cualquier persona que busque aprender desarrollo web!',
      photo: 'https://randomuser.me/api/portraits/women/5.jpg'
    }
  ],
  whyReboot: [
    'Se parte de la revolución tecnologica',
    'Elige la forma que mejor se adapta a ti',
    'Te apoyamos en tu carrera',
    'Aprenderás lo que realmente importa',
    'No necesitas conocimientos previos',
    'Profesores con experiencia internacional'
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
  },
  cursos: {
    heading: {},
    ventajas: [
      { icon: 'practica', text: '100% Práctica' },
      { icon: 'conocimiento', text: 'Sin conocimientos previos' },
      { icon: 'actualizado', text: 'Contenido actualizado al mercado' },
      { icon: 'red', text: 'Preparación + Red de contratación' },
      { icon: 'profesorado', text: 'Profesorado profesional' },
      { icon: 'proyectos', text: 'Enseñanza por proyectos' },
      { icon: 'acelerada', text: 'Formación acelerada' },
      { icon: 'reboot', text: 'Experiencia Reboot' }
    ]
  }
}

export function classNames (...classes) {
  return classes.filter(Boolean).join(' ')
}
