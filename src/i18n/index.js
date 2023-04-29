import testimonials from './testimonials'
import bootcamps from './bootcamps'
import legal from './legal'
import team from './team'
import faqs from './faqs'
import hiringPartners from './hiringPartners'

export const I18N = {
  bootcamps,
  testimonials,
  faqs,
  team,
  legal,
  hiringPartners,

  navigation: [
    { name: 'Bootcamps', href: '/cursos', current: true },
    { name: 'Equipo', href: '/equipo', current: false },
    // { name: 'Talent', href: '/talent', current: false },
    { name: 'Hiring Partners', href: '/hiring-partners', current: false },
    { name: 'Contacto', href: '/contacto', current: false }
  ],

  home: {
    faq_key: 'pageHome',
    header: {
      title: 'Impulsa tu carrera',
      text: [
        'Aprende las tecnologías de la programación y conviértete en un perfil tecnológico de alta demanda.',
        'Brindamos un entorno de formación en constante evolución. Nuestro currículum ha sido diseñado por ingeniería inversa, a partir de las habilidades, conocimientos y actitudes que el mercado laboral actual le pide a un profesional. Con nuestra metodología innovadora, nuestros alumnos salen 100% preparados para insertarse en el mundo laboral.'
      ],
      button1: {
        text: 'Solicita tu plaza',
        url: '/applyForm'
      },
      // button2: 'Pide cita',
      image1: '/reboot1.jpeg',
      image2: '/reboot2.jpeg'
    },
    subheader: {
      title: 'Descubre tu potencial',
      text: 'Reboot Academy te brinda la oportunidad de impulsar tu carrera en el mundo tecnológico. Con profesionales experimentados y un enfoque práctico, te convertirás en un experto. ¡No esperes más, atrévete a dar el salto y transforma tu futuro!',
      button: {
        text: 'Explorar Bootcamps',
        url: '/cursos'
      },
      photos: [
        'equipo.png'
      ]
    },
    bootcamps: {
      title: 'Nuestros Bootcamps',
      masInfo: 'Más info',
      ediciones: 'Ediciones'
    },
    whyReboot: [
      {
        title: 'Tecnología, diseño y negocio',
        text: 'Conviértete en un profesional multidisciplinar preparado para entrar al mundo laboral con nuestro curriculum holístico.'
      },
      {
        title: 'Sin conocimientos previos',
        text: 'Realizarás un pre-curso que te ayudará a asentar conceptos básicos para luego entrar con fuerza al bootcamp.'
      },
      {
        title: '93% Empleabilidad',
        text: 'El 93% de nuestros alumnos han conseguido empleo. Realizamos un acompañamiento de cada alumno hasta que consigue empleo.'
      },
      {
        title: 'Financiación y Becas',
        text: 'Ofrecemos Becas mensuales y becas especiales para la mujer, y opciones de financiación. Para que la economía no sea un problema para alcanzar tus sueños.'
      },
      {
        title: 'Comunidad Reboot',
        text: 'Formarás parte de una comunidad activa que se apoya, generan sinergias laborales y asisten a masterclass de expertos para seguir formándose!'
      },
      {
        title: 'Portfolio de Proyectos',
        text: 'Crearás tu portfolio de proyectos, que acompañará a tu CV como el mejor escaparate profesional de cara a conseguir empleo.'
      }
    ]
  },

  cursos: {
    faq_key: 'pageBootcamps',
    heading: {
      titleBlue: 'Bootcamps',
      titleWhite: 'Formación acelerada',
      desc: 'Fórmate en las profesiones más demandadas del mundo y consigue tu primer empleo en las profesiones más demandadas del mundo con el método Bootcamp de formación acelerada, intensiva y práctica, sin necesidad de conocimientos previos.',
      buttonText: 'Escoge tu bootcamp',
      imgSrcArr: ['/page_header1.jpeg', '/page_header1.jpeg']
    },
    advantages: {
      title: 'Ventajas',
      advantages: [
        { icon: 'computer-desktop', text: '100% Práctica' },
        { icon: 'book-open', text: 'Sin conocimientos previos' },
        { icon: 'arrow-path', text: 'Contenido actualizado al mercado' },
        { icon: 'globe-alt', text: 'Preparación + Red de contratación' },
        { icon: 'user-plus', text: 'Profesorado profesional' },
        { icon: 'code-bracket', text: 'Enseñanza por proyectos' },
        { icon: 'chat-bubble-left-right', text: 'Formación acelerada' },
        { icon: 'power-icon', text: 'Experiencia Reboot' }
      ]
    },
    companies: {
      title: 'Nuestros rebooters trabajan en...'
    },
    faq: {
      title: 'Preguntas Frecuentes'
    }
  },

  curso: {
    heading: {
      titleBlue: 'Bootcamp',
      buttonText: 'Descargar programa',
      imgSrc: '/page_header1.jpeg'
    },
    upcoming: {
      title: 'Próximas ediciones'
    },
    faq: {
      title: 'Preguntas frecuentes'
    }
  },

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
      title: 'Bootcamps'
    },
    faq: {
      title: '¿Tienes dudas?',
      faq_title: 'Preguntas frecuentes',
      contact_title: 'Contacto'
    },
    copyright: {
      title: '2023 Reboot Academy',
      datosSeguros: 'Tus datos seguros',
      terms: 'Términos y Condiciones',
      privacy: 'Politica de Privacidad'
    }
  }
}

export function classNames (...classes) {
  return classes.filter(Boolean).join(' ')
}

export function capitalize (str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export function shuffle () {
  let currentIndex = this.length
  let temporaryValue, randomIndex

  // While there remain elements to shuffle
  while (currentIndex !== 0) {
    // Pick a remaining element
    randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex -= 1

    // Swap it with the current element
    temporaryValue = this[currentIndex]
    this[currentIndex] = this[randomIndex]
    this[randomIndex] = temporaryValue
  }

  return this
}
