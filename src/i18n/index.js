import testimonials from './testimonials'
import bootcamps from './bootcamps'
import legal from './legal'
import team from './team'
import faqs from './faqs'

export const I18N = {
  bootcamps,
  testimonials,
  faqs,
  team,
  legal,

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
    ],
    hiringPartners: {
      heading: 'Hiring Partners',
      intro: 'Trabajamos en colaboración con nuestros Hiring Partners para adaptar nuestro plan de estudios a sus necesidades y proporcionar a nuestros alumnos las habilidades y el conocimiento necesarios para tener éxito en sus carreras. Además, ofrecemos apoyo y orientación para el crecimiento profesional.',
      text: [
        'Trabajamos en colaboración con nuestros Hiring Partners para adaptar nuestro plan de estudios a sus necesidades y proporcionar a nuestros alumnos las habilidades y el conocimiento necesarios para tener éxito en sus carreras. Además, ofrecemos apoyo y orientación para el crecimiento profesional.',
        'Nuestra red de Hiring Partners es una muestra de nuestro compromiso con el éxito de nuestros alumnos. Estamos dedicados a conectarlos con los mejores empleadores en el campo de la tecnología y ayudarles a alcanzar sus metas profesionales.'
      ],
      button: 'Unete a nuestra red',
      logos: [
        {
          name: '2Coders',
          logo: '/hiring-partners/2coders.png',
          link: 'https://www.2coders.com/'
        },
        {
          name: '21 Ninjas',
          logo: '/hiring-partners/21ninjas.png',
          link: 'https://21ninjas.es/'
        },
        {
          name: 'Adquiver',
          logo: '/hiring-partners/adquiver.png',
          link: 'https://adquiver.com/en/adquiver/'
        },
        {
          name: 'Aida Canarias',
          logo: '/hiring-partners/aida.png',
          link: 'https://www.aidacanarias.com/en/welcome/'
        },
        {
          name: 'Archipélago Next',
          logo: '/hiring-partners/archipelago.png',
          link: 'http://www.archipelagonext.com/'
        },
        {
          name: 'Binter Canarias',
          logo: '/hiring-partners/binter.png',
          link: 'https://www.bintercanarias.com/'
        },
        {
          name: 'Rudy Bormans Coaching',
          logo: '/hiring-partners/bormans.png',
          link: 'https://www.rudybormanscoaching.com/en/'
        },
        {
          name: 'CIB',
          logo: '/hiring-partners/CIB.png',
          link: 'https://www.cib.de/de/startseite.html'
        },
        {
          name: 'Conector Startup Accelerator',
          logo: '/hiring-partners/conector.png',
          link: 'https://www.conector.com/'
        },
        {
          name: 'iTop consulting',
          logo: '/hiring-partners/itopconsulting.png',
          link: 'https://www.itop.es/'
        },
        {
          name: 'Desic',
          logo: '/hiring-partners/desic.png',
          link: 'https://www.desic-sl.com/en/'
        },
        {
          name: 'Dinosol',
          logo: '/hiring-partners/dinosol.png',
          link: 'https://www.dinosol.es/'
        },
        {
          name: 'Domingo Alonso Group',
          logo: '/hiring-partners/domingoalonso.png',
          link: 'https://www.domingoalonsogroup.com/en/whoweare'
        },
        {
          name: 'E-Data Consulting',
          logo: '/hiring-partners/edataconsulting.png',
          link: 'https://edataconsulting.es/en/'
        },
        {
          name: 'Edosoft',
          logo: '/hiring-partners/edosoft.png',
          link: 'https://edosoft.es/en/'
        },
        {
          name: 'Fintex Solutions',
          logo: '/hiring-partners/fintex.png',
          link: 'https://fintexsolutions.com/'
        },
        {
          name: 'Hyve',
          logo: '/hiring-partners/hyve.png',
          link: 'https://www.hyve.net/en/'
        },
        {
          name: 'Idecnet',
          logo: '/hiring-partners/idecnet.png',
          link: 'https://www.idecnet.com/'
        },
        {
          name: 'Inerza',
          logo: '/hiring-partners/inerza.png',
          link: 'https://www.inerza.com/'
        },
        {
          name: 'Inventia',
          logo: '/hiring-partners/inventia.png',
          link: 'https://www.inventia.es'
        },
        {
          name: 'Nomad City - Remote Work Conference',
          logo: '/hiring-partners/nomad.png',
          link: 'https://www.nomadcity.org/'
        },
        {
          name: 'Quaderno',
          logo: '/hiring-partners/quaderno.png',
          link: 'https://quaderno.io/'
        },
        {
          name: 'Satocan',
          logo: '/hiring-partners/satocan.png',
          link: 'https://www.gruposatocan.es/'
        },
        {
          name: 'Secret Source',
          logo: '/hiring-partners/secretsource.png',
          link: 'https://www.secret-source.eu/'
        },
        {
          name: 'Singular Factory',
          logo: '/hiring-partners/singular-factory.png',
          link: 'https://www.singularfactory.com/'
        },
        {
          name: 'Sirokko Open Source Solutions',
          logo: '/hiring-partners/sirokko.png',
          link: 'https://www.sirokko.es/en/'
        },
        {
          name: 'Squaads',
          logo: '/hiring-partners/squaads.png',
          link: 'https://squaads.com/'
        },
        {
          name: 'The Agile Monkeys',
          logo: '/hiring-partners/theagilemonkeys.png',
          link: 'https://www.theagilemonkeys.com/'
        }
      ]
    }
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
