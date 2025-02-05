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

export const I18NENG = {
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
    { name: 'Contact', href: '/contacto', current: false }
    // { name: 'Team', href: '/equipo', current: false },
  ],

  landing: {
    welcome: 'Welcome to',
    title: 'Take a look at what we can offer!',
    academy: {
      title: 'Reboot Academy',
      titleImg: '/landing_images/academy_title.svg',
      description: `Train in the world's most in-demand professions and land your first job as a Full-Stack Web Developer,
       E-commerce Developer, or Artificial Intelligence Expert with our Bootcamp method—a rapid, intensive,
       and practical training program, no prior knowledge required.`,
      subTitle: 'Seize the moment and restart your career!',
      moreInfo: ['Book your spot', 'View more'],
      redirectButtons: ['talent', 'edTech'],
      imgSrc: '/landing_images/landing_academy.svg'
    },
    talent: {
      title: 'Reboot Talent',
      titleImg: '/landing_images/reboot_talent_title.svg',
      description: `Find the professionals you need to add to your team
       so that your company can continue growing, or rely on a skilled external
       team capable of shaping and launching the project you want to develop.`,
      subTitle: 'Make your project take off with strength!',
      moreInfo: ['Register your project', 'View more'],
      redirectButtons: ['academy', 'edTech'],
      imgSrc: '/landing_images/landing_talent.svg'
    },
    edTech: {
      title: 'Reboot EdTech',
      titleImg: '/landing_images/edTech_title.svg',
      description: `A tool to generate updated content for teaching in various formats, facilitating learning.
       With it, you can also track all your students and, above all,
      save time to practice teaching with greater quality and personal interaction.`,
      subTitle: 'Start improving your content now!',
      moreInfo: ['View more'],
      redirectButtons: ['academy', 'talent'],
      imgSrc: '/landing_images/edTech_landing.svg'
    }
  },

  home: {
    faq_key: 'pageHome',
    header: {
      title:
        '<span style="color:#36E0D6;">Bootcamps</span> that restart your career',
      text: [
        'Turn your career around and become a highly sought-after professional in the technological field. We provide a training environment that is constantly evolving and up to date with the most in-demand technologies. We prepare our students to face the current job market.'
      ],
      button1: {
        text: 'More Information',
        url: '/courses'
      },
      // button2: 'Schedule an appointment',
      background: '/landing_images/headerHome.png',
      image1: '/retiro/retiro4.jpg',
      image2: '/elder/students.jpg'
    },
    subheader: {
      title: 'Discover Your Potential',
      text: [
        'You have the opportunity to catapult your career in the tech sector. <strong>With a 100% practical approach, you can become a specialist in the area you choose to study</strong>.',
        'Which one interests you?'
      ],
      button: {
        text: 'Explore Bootcamps',
        url: '/courses'
      },
      photos: ['elder/audience.jpg']
    },
    bootcamps: {
      title: 'Our Bootcamps',
      masInfo: 'More Info',
      ediciones: 'Editions'
    },
    whyReboot: [
      {
        title: '360º Training',
        text: 'We train you as a multidisciplinary professional with a complete programme enhancing your soft skills to complement your technical skills.'
      },
      {
        title: 'No Prior Knowledge',
        text: "Start your training from scratch. We'll send you a pre-course designed to consolidate the basics, preparing you to start the course with confidence."
      },
      {
        title: 'Training in in-demand professions',
        text: "We prepare you for the most in-demand professions, ensuring that your skills are the ones needed in today's market."
      },
      {
        title: 'Free trainings',
        text: "Your economy won't be a limit to your dreams! We offer 100% free training and we have scholarships available thanks to our partnerships - ask us!"
      },
      {
        title: 'Reboot Community',
        text: 'Join an active community where you can generate synergies, find out about new trainings and access our network of contacts.'
      },
      {
        title: 'Project Portfolio',
        text: 'Desarrolla un portafolio de proyectos que complementará tu CV, sirviendo como la mejor carta de presentación para conseguir empleo.'
      }
    ]
  },

  cursos: {
    faq_key: 'pageBootcamps',
    heading: {
      titleBlue: 'Bootcamps',
      titleWhite: 'Accelerated training',
      desc: "Train in the world's most demanded professions and get your first job with the Bootcamp method of accelerated, intensive and practical training, no prior knowledge needed.",
      imgSrcArr: ['prev_partners_2.jpg', 'prev_partners_1.jpg'],
      background: 'landing_images/heroBootcamps.png'
    },
    advantages: {
      title: 'Advantages',
      advantages: [
        {
          text: '100% Practice',
          icon: 'laptopCheck'
        },
        {
          text: 'No prior knowledge',
          icon: 'book-open'
        },
        {
          text: 'Content updated to market',
          icon: 'fileRead'
        },
        {
          text: 'Preparation + Recruitment network',
          icon: 'network'
        },
        {
          text: 'Learning by doing and project-based learning',
          icon: 'code-bracket'
        },
        {
          text: 'Accelerated-learning',
          icon: 'acelerated-learning'
        }
      ]
    },
    companies: {
      title: 'Our Hiring Partners'
    },
    faq: {
      title: 'Frequently Asked Questions'
    }
  },

  curso: {
    heading: {
      titleBlue: 'Bootcamp',
      buttonText: 'Download program'
    },
    upcoming: {
      title: 'Upcoming editions'
    },
    faq: {
      title: 'Frequently asked questions'
    }
  },

  talentBanner: {
    title: 'Boost your team with the best talent',
    subtitle:
      'If you have a project but no team, we provide you with the human and technical resources you need.',
    buttonText: 'Recruit talent'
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
      title: 'Do you have questions?',
      faq_title: 'Frequently Asked Questions',
      contact_title: 'Contact'
    },
    copyright: {
      title: '2025 Reboot Academy',
      datosSeguros: 'Your data safe',
      terms: 'Terms and Conditions',
      privacy: 'Privacy Policy'
    },
    supportedBy: 'Project Supported by'
  }
}
