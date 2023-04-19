export const I18N = {
  navigation: [
    { name: 'Cursos', href: '#', current: true },
    { name: 'Equipo', href: '#', current: false },
    { name: 'Talent', href: '#', current: false },
    { name: 'Contacto', href: '#', current: false }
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
