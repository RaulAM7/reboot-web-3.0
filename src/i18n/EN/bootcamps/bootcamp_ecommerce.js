const bootcamp = {
  title: 'Ecommerce',
  editions: [
    {
      title: 'July 2024',
      start: 'July 22 2024',
      end: 'January 27 2025',
      activeKey: 65,
      stageKey: 605,
      stageSyllabus: 605
    }
  ],
  imgSrc: '/page_header1.jpeg',
  url: 'ecommerce',
  mode: 'Full-time / Presencial',
  duration: '760 horas',
  hours: 'L a V 9h00 a 17h00',
  description: '',
  gratis: true,
  skills: [],
  info: {
    details: {
      items: [
        {
          text: 'In-person',
          icon: 'map-pin'
        },
        {
          text: '6 months',
          icon: 'calendar'
        },
        {
          text: 'Monday to Friday: 9:00 AM - 5:00 PM (GMT)',
          icon: 'clock'
        },
        {
          text: 'Small groups',
          icon: 'chat-bubble-left-right'
        },
        {
          text: 'Bootcamp method',
          icon: 'power-icon'
        },
        {
          text: 'Web Development',
          icon: 'computer-desktop'
        },
        {
          text: 'Limited spots',
          icon: 'information-circle'
        },
        {
          text: 'Free. 100% Funded',
          icon: 'currency-euro'
        }
      ]
    },
    contents: {
      frontend: {
        text: `The first block will provide you with the foundations of web programming and the tools used by web development professionals. First, we will focus on HTML and CSS to create responsive web pages that display correctly on any device.
                        You will learn the fundamentals of algorithm design and data structures with JavaScript. You will also learn to create truly interactive sites with JavaScript by manipulating the DOM. Lastly, in this block, you will also learn to use professional tools such as Git/Github, VSCode, and working from the terminal.`,
        bloques: [
          {
            title: 'HTML5 y CSS3',
            content: [
              'Get familiar with development tools while learning the fundamentals of modern web development (HTML/CSS). Learn to develop usable, useful, and attractive responsive web designs.'
            ]
          },
          {
            title: 'JavaScript',
            content: [
              'Learn the basics of Algorithms and Data Structures while acquiring the fundamental knowledge of application development in JavaScript.',
              'Once the foundations are laid, you will advance to learning advanced design techniques and patterns. This knowledge will allow you to make your code more efficient, maintainable, and reusable.'
            ]
          },
          {
            title: 'Student Project',
            content: [
              'After a month full of new knowledge, you will face the challenge of creating a browser game using only JavaScript, CSS, and the DOM. Most importantly, you will use your individual creativity, encouraging you to use ingenuity and originality to develop something that is both entertaining and visually appealing.'
            ]
          }
        ]
      },
      'Full-Stack': {
        text: `During this block, you will immerse yourself in the world of web development, learning about programming with PHP and database management with MySQL.
                        You will advance into the world of modern web development with Symfony and Tailwind CSS and learn to build complete and functional web applications, from database design to business logic implementation.
                        Additionally, you will master the art of user interface design with Tailwind CSS, a powerful and versatile tool for creating modern and attractive interfaces.`,
        bloques: [
          {
            title: 'PHP',
            content: []
          },
          {
            title: 'MySQL',
            content: []
          },
          {
            title: 'Symfony',
            content: []
          }
        ]
      },
      'e-commerce': {
        text: `After acquiring a solid foundation in PHP, MySQL, Symfony, and Tailwind CSS, you will explore the world of e-commerce. In this block, you will dive into the development of online stores with two of the most powerful and popular platforms: Prestashop and Magento 2.
                        With Prestashop and Magento 2, you will learn to build fast, scalable, and highly customizable online stores. You will master product configuration, order management, and theme customization to create unique and attractive shopping experiences for your customers. Additionally, you will explore custom extension development and optimize your store's performance.`,
        bloques: [
          {
            title: 'Wordpress and WooCommerce',
            content: []
          },
          {
            title: 'PrestaShop',
            content: []
          },
          {
            title: 'Magento 2',
            content: [
            ]
          }
        ]
      }
    },
    teachers: 'bootcamp-ecommerce',
    careers: {
      items: [
        {
          icon: 'code-bracket',
          header: 'The Most In-Demand Profession',
          text: [
            'Enter a job market with zero unemployment: E-commerce Development and Management profiles are among the most sought-after globally.',
            'Great possibilities for remote work will allow you to access an international market from the Canary Islands or live anywhere in the world.'
          ]
        },
        {
          icon: 'chat-bubble-left-right',
          header: 'Hiring Commitment',
          text: [
            'During the Bootcamp, we will evaluate your performance and progress, and select some individuals to join the Reboot Academy SL team.',
            'However, all students will have access to our job board and post-bootcamp hiring support to help you secure your first job as a Programmer.'
          ]
        },
        {
          icon: 'arrow-top-right-on-square',
          header: 'What Can I Do After Finishing?',
          text: [
            'The Web Development Bootcamp gives you the opportunity to specialize and work in various areas of digital development, either as a freelancer or by joining professional teams',
                        `
                        <ul>
                            <li>Web application developer with Symfony and PHP</li>
                            <li>MySQL database engineer</li>
                            <li>User interface design specialist with Tailwind CSS</li>
                            <li>Software analyst</li>
                            <li>E-commerce development expert with Prestashop and Magento 2</li>
                        </ul>`
          ]
        }
      ]
    },
    admission: {
      items: [
        {
          title: 'Apply',
          text: 'Register through our website. Our admissions team will call you to get to know you and discuss your application.'
        },
        {
          title: 'Personal Interview',
          text: 'Our admissions team will call you to understand your needs, professional goals, and together determine if our program is what you need to take the next step.'
        },
        {
          title: 'Technical Interview',
          text: 'Without requiring prior knowledge, you will face a fun technical test where we will evaluate your logical skills and your experience completing it. To program, you need to enjoy programming!'
        },
        {
          title: 'Acceptance',
          text: 'If your interviews are successful and your enthusiasm grows, we will officially welcome you to the Reboot family.'
        },
        {
          title: 'Prework',
          text: 'We will give you access to a basic course so you can prepare at your own pace or refresh concepts before starting the bootcamp, ensuring that every student begins with the same knowledge.'
        },
        {
          title: 'Let\'s Start!',
          text: 'Get ready to embark on a professional and personal growth journey with no end. Welcome to a transformative experience. Let\'s begin!'
        }
      ]
    }
  }
}

export default bootcamp
