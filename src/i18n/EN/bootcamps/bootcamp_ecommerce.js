const bootcamp = {
  title: 'E-commerce',
  editions: [
    {
      title: 'Coming Soon',
      start: 'To be determined',
      end: 'To be determined',
      activeKey: 71,
      stageKey: 668,
      eventStageKey: 669,
      stageSyllabus: 633
    }
  ],
  imgSrc: '/students/ecommerce.jpg',
  des: 'This bootcamp integrates three disciplines that will allow you to become a more complete developer than any other course on the market. The curriculum is designed in a progressive way, with an eminently practical and updated approach, focusing on what really matters to be a great developer.',
  background: '/landing_images/HeroEcommerce.webp',
  url: 'e-commerce',
  mode: 'Full-time / On-site',
  duration: '760 hours',
  hours: 'M to F 9h00 a 17h00',
  description:
    'Training aimed at individuals enthusiastic about technology and interested in changing their professional sector or complementing their current job or education. Exclusive to unemployed individuals registered with the Canary Islands Employment Service. Passing a technical test to assess logical thinking ability, English level B1 or higher, prior education, and a positive attitude will be valued.',
  // gratis: true,
  fundedCourse: {
    funded: false,
    subsidisedIcons: [
      {
        src: '/logo_sce.png',
        alt: 'Canary Islands Employment Service logo'
      }
    ],
    subsidisedText: 'Subsidised by the Canary Islands Employment Service:'
  },
  skills: [
    'HTML',
    'CSS',
    'Javascript',
    'PHP',
    'Laravel',
    'MySQL',
    'Magento',
    'Wordpress',
    'Prestashop'
  ],
  info: {
    details: {
      items: [
        {
          text: 'On-site',
          icon: 'map-pin'
        },
        {
          text: 'Bootcamp Method',
          icon: 'graduate'
        },

        {
          text: '6 months',
          icon: 'calendar'
        },
        {
          text: 'Small groups',
          icon: 'users'
        },
        /* {
          text: 'Market updated training',
          icon: 'acelerated-learning'
        }, */
        {
          text: 'Monday to Friday: 9:00 - 16:00 (GMT)',
          icon: 'clock'
        },
        /* {
          text: 'E-commerce Development',
          icon: 'computer-desktop'
        }, */
        {
          text: 'Free. 100% Funded',
          icon: 'coinIcon'
        }
        /* {
          text: 'Portfolio: 3 projects',
          icon: 'fileCode'
        } */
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
            content: [
              `In this module, we will focus on the fundamentals of PHP, a widely-used programming language in web development.
         We will learn how to set up the development environment, understand basic syntax and control structures, and explore object-oriented programming in PHP.
         We will also delve into form management, data validation, and handling files and sessions, providing the essential skills to build dynamic web applications.`
            ]
          },
          {
            title: 'MySQL',
            content: [
              `This module focuses on MySQL, a relational database management system crucial for data storage and management in web applications.
         We will start with the basic concepts of databases and SQL, and progress to database design and normalization.
         We will learn to perform basic and advanced queries, manipulate data, and manage users and permissions in MySQL.
         Additionally, we will cover techniques for optimizing and maintaining databases to ensure efficient performance.`
            ]
          },
          {
            title: 'Symfony',
            content: [
              `In this module, we will explore Symfony, a PHP framework that facilitates the development of robust and scalable web applications.
         We will begin with an introduction to Symfony and its ecosystem, followed by project setup and structure.
         We will learn to create controllers and routes, work with Twig templates, and manage databases using Doctrine ORM.
         We will also cover form implementation and validation, security and user management, and best practices for deploying and maintaining Symfony applications.`
            ]
          },
          {
            title: 'Student Project',
            content: [
              `After a month of intensive learning, you will face the challenge of creating an ecommerce website using Symfony. 
          This project will involve everything from setting up the database with MySQL. 
          The focus will be on applying your new knowledge creatively and practically, encouraging you to use your ingenuity and originality to build a functional and visually appealing ecommerce platform.`
            ]
          }
        ]
      },
      'e-commerce': {
        text: `After acquiring a solid foundation in PHP, MySQL, Symfony, and Tailwind CSS, you will explore the world of e-commerce. In this block, you will dive into the development of online stores with two of the most powerful and popular platforms: Prestashop and Magento 2.
                        With Prestashop and Magento 2, you will learn to build fast, scalable, and highly customizable online stores. You will master product configuration, order management, and theme customization to create unique and attractive shopping experiences for your customers. Additionally, you will explore custom extension development and optimize your store's performance.`,
        bloques: [
          {
            title: 'Wordpress and WooCommerce',
            content: [
              `In this module, you will learn to use WordPress along with WooCommerce to create and manage online stores. 
         We will start with the installation and configuration of WordPress, followed by the integration of WooCommerce. 
         We will explore product management, payment and shipping method configuration, and store customization through themes and plugins. 
         Additionally, you will learn to optimize your store to improve performance and user experience.`
            ]
          },
          {
            title: 'PrestaShop',
            content: [
              `This module focuses on PrestaShop, a robust and flexible e-commerce platform. 
         You will learn to install and configure PrestaShop, manage products and categories, and customize the store's appearance using themes. 
         We will also explore order management, payment and shipping configuration, and store optimization to improve performance and security. 
         Additionally, you will delve into the development of custom modules to add specific functionalities to your store.`
            ]
          },
          {
            title: 'Magento 2',
            content: [
              `In this module, we will explore Magento 2, one of the most powerful and scalable e-commerce platforms. 
         We will start with the installation and configuration of Magento 2, followed by product, customer, and order management. 
         You will learn to customize themes and use extensions to add functionalities to your store. 
         Additionally, we will focus on performance optimization, security, and store scalability. 
         You will also cover custom module development and integration with other systems.`
            ]
          },
          {
            title: 'Student Project',
            content: [
              `After a month of intensive e-commerce training, you will face the challenge of creating an online store using Wordpress, Prestashop or Magento 2. 
          This project will include everything from product setup to theme customization and payment method integration. 
          The goal is to apply your new knowledge in a practical and creative way, developing a functional and attractive online store that is ready to launch.`
            ]
          }
        ]
      }
    },
    // teachers: 'bootcamp-ecommerce',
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
            'The E-commerce Development Bootcamp gives you the opportunity to specialize and work in various areas of digital development, either as a freelancer or by joining professional teams',
            `
                        <ul>
                            <li>Web application developer with Symfony and PHP</li>
                            <li>MySQL database engineer</li>
                            <li>Ecommerce data analyst</li>
                            <li>Ecommerce platform administrator</li>
                            <li>E-commerce development expert with Prestashop and Magento 2</li>
                        </ul>`
          ]
        }
      ]
    },
    requirements: {
      text: [
        'The requirements to be able to access this Bootcamp are to be in possession of or have at least one of these titles:',
        `
          <ul>
            <li>Degreen in Bachiller or equivalent</li>
            <li>Advanced Tecnician Diploma (FP Higher Degree) or equivalent</li>
            <li>Have passed the entrance exam for Higher Level Vocational Training for High Degree Vocational Training (Ciclo Formativo de Grado Superior)</li>
            <li>Have passed any official university entrance exam</li>
            <li>Level 3 Professional Certificate</li>
            <li>Degree or equivalent</li>
            <li>Postgraduate Degree (Master's) or equivalent</li>
            <li>Auxiliary Technician (FP 1) or equivalent</li>
          </ul>`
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
          title: "Let's Start!",
          text: "Get ready to embark on a professional and personal growth journey with no end. Welcome to a transformative experience. Let's begin!"
        }
      ]
    }
  }
}

export default bootcamp
