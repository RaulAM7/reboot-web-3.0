/* eslint-disable */
import testimonials from './testimonials'
import bootcamps from './bootcamps'
import legal from './legal'
import team from './team'
import faqs from './faqs'
import hiringPartners from './hiringPartners'
import talent from './talent'
import kitDigital from './kitDigital'
import asesorDigital from './asesorDigital'
import edtech from './edtech'
import investigo from './investigo'
import misc from './misc'
import focusMention from './focusMention'

export const I18NESP = {
  bootcamps,
  testimonials,
  faqs,
  team,
  legal,
  hiringPartners,
  talent,
  kitDigital,
  asesorDigital,
  edtech,
  investigo,
  misc,
  focusMention,

  talentOrAcademy: [
    { name: 'Reboot Talent', href: '/talent', current: true },
    { name: 'Reboot Academy', href: '/', current: true }
  ],
  navigation: [
    { name: 'Bootcamps', href: '/cursos', current: true },
    // {name: 'Talent', href: '/talent', current: false},
    // { name: 'Digital Kit', href: '/kit-digital', current: false },
    // { name: 'Consulting Kit', href: '/asesor-digital', current: false }

    // edtech: [{name: 'Edtech', href: '/edtech', current: false}],
    { name: 'Investigo', href: '/investigo', current: false },
    { name: 'Contacto', href: '/contacto', current: false }
    // { name: 'Team', href: '/equipo', current: false },
  ],
  landing: {
    welcome: 'Bienvenidos a',
    title: 'Echa un vistazo a lo que podemos ofrecerte!',
    academy: {
      title: 'Reboot Academy',
      titleImg: '/landing_images/academy_title.svg',
      description: `Fórmate en las profesiones más demandadas del mundo y consigue tu primer empleo como Desarrollador/a Web Full-Stack,
         Desarrollador de e-commerce o Experto en inteligencia artificial con el método Bootcamp de formación acelerada,
         intensiva y práctica, sin necesidad de conocimientos previos.`,
      subTitle: '¡Aprovecha el momento y reinicia tu carrera!',
      moreInfo: ['Reserva tu plaza', 'Saber más'],
      redirectButtons: ['talent', 'edTech'],
      imgSrc: '/landing_images/landing_academy.svg'
    },
    talent: {
      title: 'Reboot Talent',
      titleImg: '/landing_images/reboot_talent_title.svg',
      description: `Encuentra a los profesionales que necesitas añadir
       a tu equipo para que tu empresa continúe creciendo
      o cuenta con un equipo externo formado capaz de dar forma
       y poner en marcha ese proyecto que quieres desarrollar.`,
      subTitle: '¡Haz que tu proyecto despegue con fuerza!',
      moreInfo: ['Inscribe tu proyecto', 'Saber más'],
      redirectButtons: ['academy', 'edTech'],
      imgSrc: '/landing_images/landing_talent.svg'
    },
    edTech: {
      title: 'Reboot EdTech',
      titleImg: '/landing_images/edTech_title.svg',
      description: `Una herramienta con la que poder generar contenidos actualizados
       para la enseñanza en diferentes formatos facilitando el aprendizaje.
      Con la que además, podrás hacer seguimiento de todos tus alumnos y sobre todo,
       ganar tiempo para ejercer la docencia con mayor calidad y trato humano.`,
      subTitle: '¡Empieza ya mejorar tus contenidos!',
      moreInfo: ['Saber más'],
      redirectButtons: ['academy', 'talent'],
      imgSrc: '/landing_images/edTech_landing.svg'
    }
  },
  home: {
    faq_key: 'pageHome',
    header: {
      title:
        '<span style="color:#36E0D6;">Bootcamps</span> que reinician tu carrera',
      text: [
        'Da un giro a tu carrera y conviértete en un profesional altamente demandado en el ámbito tecnológico. Proporcionamos un entorno de formación en constante evolución y al día con las tecnologías más demandadas. Preparamos a nuestros estudiantes para enfrentarse al mercado laboral actual.'
      ],
      button1: {
        text: 'Más información',
        url: '/cursos'
      },
      // button2: 'Pide cita',
      background: '/landing_images/headerHome.jpg',
      image1: '/retiro/retiro4.jpg',
      image2: '/elder/students.jpg'
    },
    subheader: {
      title: 'Descubre tu potencial',
      text: [
        'Tienes la oportunidad de catapultar tu carrera en el sector tecnológico. <strong>Con un enfoque 100% práctico, puedes convertirte en un especialista del área que decidas estudiar</strong>.',
        '¿Cuál te interesa?'
      ],
      button: {
        text: 'Explorar Bootcamps',
        url: '/cursos'
      },
      photos: ['elder/audience.jpg']
    },
    bootcamps: {
      title: 'Nuestros Bootcamps',
      masInfo: 'Más info',
      ediciones: 'Ediciones'
    },
    whyReboot: [
      {
        title: 'Formación 360º',
        text: 'Te formamos como un profesional multidisciplinario con un programa completo  potenciando tus soft skills para complementar tus habilidades técnicas.'
      },
      {
        title: 'Sin Conocimientos Previos',
        text: 'Inicia tu formación desde cero. Te enviaremos un curso previo diseñado para consolidar los conceptos básicos, preparándote para empezar con confianza el curso.'
      },
      {
        title: 'Formación en profesiones demandadas.',
        text: 'Te preparamos en las profesiones más demandadas , asegurando que tus habilidades son las que necesita el mercado actual.'
      },
      {
        title: 'Formaciones gratuitas',
        text: '¡Tu economía no será un límite para tus sueños! Ofrecemos formación 100% gratuita y contamos con becas disponibles gracias a nuestras colaboraciones. ¡Pregúntanos!'
      },
      {
        title: 'Comunidad Reboot',
        text: 'Únete a una comunidad activa donde podrás generar sinergias, enterarte de nuevas formaciones y acceder a nuestra red de contactos.'
      },
      {
        title: 'Portfolio de Proyectos',
        text: 'Desarrolla un portafolio de proyectos que complementará tu CV, sirviendo como la mejor carta de presentación para conseguir empleo.'
      }
    ]
  },

  cursos: {
    faq_key: 'pageBootcamps',
    heading: {
      titleBlue: 'Bootcamp',
      titleWhite: 'Formación acelerada',
      desc: 'Fórmate en las profesiones más demandadas del mundo y consigue tu primer empleo con el método Bootcamp de formación acelerada, intensiva y práctica, sin necesidad de conocimientos previos.',
      // buttonText: 'Escoge tu bootcamp',
      imgSrcArr: ['prev_partners_2.jpg', 'prev_partners_1.jpg'],
      background: 'landing_images/heroBootcamps.webp'
    },
    advantages: {
      title: 'Ventajas',
      advantages: [
        {
          text: '100% Práctica',
          icon: 'laptopCheck'
        },
        {
          text: 'Sin conocimientos previos',
          icon: 'book-open'
        },
        {
          text: 'Contenido actualizado al mercado',
          icon: 'fileRead'
        },
        {
          text: 'Preparación + Red de contratación',
          icon: 'network'
        },
        {
          text: 'Aprender practicando y por proyectos',
          icon: 'code-bracket'
        },
        {
          text: 'Formación acelerada',
          icon: 'acelerated-learning'
        }
      ]
    },
    companies: {
      title: 'Nuestros Hiring Partners'
    },
    faq: {
      title: 'Preguntas Frecuentes'
    }
  },

  curso: {
    heading: {
      titleBlue: 'Bootcamp',
      buttonText: 'Descargar programa'
    },
    upcoming: {
      title: 'Próximas ediciones'
    },
    faq: {
      title: 'Preguntas frecuentes'
    }
  },

  talentBanner: {
    title: 'Refuerza tu empresa con el mayor talento tecnológico',
    subtitle:
      'Si tienes un proyecto pero no tienes equipo, te proporcionamos los recursos humanos y técnicos que necesitas',
    buttonText: 'Contrata talento'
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
      title: '2025 Reboot Academy',
      datosSeguros: 'Tus datos seguros',
      terms: 'Términos y Condiciones',
      privacy: 'Politica de Privacidad'
    },
    supportedBy: 'Proyecto apoyado por'
  }
}
