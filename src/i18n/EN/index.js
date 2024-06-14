import testimonials from './testimonials'
import bootcamps from './bootcamps'
import legal from './legal'
import team from './team'
import faqs from './faqs'
import hiringPartners from './hiringPartners'
import talent from './talent'
import kitDigital from './kitDigital'
import edtech from './edtech'
import misc from './misc'

export const I18NENG = {
  bootcamps,
  testimonials,
  faqs,
  team,
  legal,
  hiringPartners,
  talent,
  kitDigital,
  edtech,
  misc,

  navigation: {
    learn: [
      { name: 'Bootcamps', href: '/cursos', current: true }
    ],
    talent: [
      { name: 'Talent', href: '/talent', current: false },
      { name: 'Digital Kit', href: '/kit-digital', current: false }
    ],
    edtech: [
      { name: 'Edtech', href: '/edtech', current: false }
    ],
    common: [
      { name: 'Team', href: '/equipo', current: false },
      { name: 'Contact', href: '/contacto', current: false }
    ]
  },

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
      title: 'Boost your career',
      text: [
        'Learn programming technologies and become a high-demand tech profile.',
        'We provide a constantly evolving training environment. Our curriculum has been reverse-engineered from the skills, knowledge, and attitudes that the current job market demands from a professional. With our innovative methodology, our students are 100% prepared to enter the job market.'
      ],
      button1: {
        text: 'Apply for your spot',
        url: '/applyForm'
      },
      image1: '/reboot1.jpeg',
      image2: '/reboot2.jpeg'
    },
    subheader: {
      title: 'Discover your potential',
      text: 'Reboot Academy gives you the opportunity to boost your career in the tech world. With experienced professionals and a practical approach, you will become an expert. Don\'t wait any longer, dare to take the leap and transform your future!',
      button: {
        text: 'Explore Bootcamps',
        url: '/cursos'
      },
      photos: ['equipo.png']
    },
    bootcamps: {
      title: 'Our Bootcamps',
      masInfo: 'More info',
      ediciones: 'Editions'
    },
    whyReboot: [
      {
        title: 'Technology, design and business',
        text: 'Become a multidisciplinary professional prepared to enter the job market with our holistic curriculum.'
      },
      {
        title: 'No prior knowledge',
        text: 'You will complete a pre-course that will help you consolidate basic concepts before you dive into the bootcamp.'
      },
      {
        title: '93% Employability',
        text: '93% of our students have found a job. We provide support for each student until they secure employment.'
      },
      {
        title: 'Financing and Scholarships',
        text: 'We offer monthly scholarships and special scholarships for women, and financing options. So that finances are not a barrier to achieving your dreams.'
      },
      {
        title: 'Reboot Community',
        text: 'You will be part of an active community that supports each other, generates labor synergies, and attends masterclasses from experts to continue training!'
      },
      {
        title: 'Project Portfolio',
        text: 'You will create your project portfolio, which will accompany your CV as the best professional showcase when seeking employment.'
      }
    ]
  },

  cursos: {
    faq_key: 'pageBootcamps',
    heading: {
      titleBlue: 'Bootcamps',
      titleWhite: 'Accelerated training',
      desc: 'Train in the world\'s most demanded professions and get your first job with the Bootcamp method of accelerated, intensive and practical training, no prior knowledge needed.',
      imgSrcArr: ['page_header1.jpeg', 'page_header2.jpeg']
    },
    advantages: {
      title: 'Advantages',
      advantages: [
        { icon: 'computer-desktop', text: '100% Practical' },
        { icon: 'book-open', text: 'No prior knowledge' },
        { icon: 'arrow-path', text: 'Content updated to the market' },
        { icon: 'globe-alt', text: 'Preparation + Hiring Network' },
        { icon: 'user-plus', text: 'Professional teaching team' },
        { icon: 'code-bracket', text: 'Project-based teaching' },
        { icon: 'chat-bubble-left-right', text: 'Accelerated training' },
        { icon: 'power-icon', text: 'Reboot Experience' }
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
      title: '2024 Reboot Academy',
      datosSeguros: 'Your data safe',
      terms: 'Terms and Conditions',
      privacy: 'Privacy Policy'
    }
  }
}
