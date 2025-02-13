const bootcamp = {
  title: 'Full-Stack Web Development',
  editions: [
    {
      title: 'Coming Soon',
      start: 'To be determined',
      end: 'To be determined',
      activeKey: 65,
      stageKey: 605,
      stageSyllabus: 605
    }
  ],
  des: 'Become a Full-Stack web developer from scratch. Learn to build complete web applications with the most demanded technologies in the market. Master both frontend and backend with a practical approach and real projects that will prepare you for the working world.',
  imgSrc: '/page_header1.jpeg',
  url: 'full-stack-desempleados',
  background: '/landing_images/heroFS.webp',
  mode: 'Full-time / On-site',
  duration: '760 hours',
  hours: 'Mon to Fri 9h00 to 17h00',
  description:
    'Training aimed at people enthusiastic about technology and interested in changing professional sectors or complementing their current job or training. Exclusive for unemployed individuals registered with the Canarian Employment Service. A technical test will be valued to assess logical thinking ability, English B1 or higher, previous training, and a good attitude.',
  gratis: false,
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
    'ExpressJS',
    'React'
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
        {
          text: 'Monday to Friday: 9:00 - 16:00 (GMT)',
          icon: 'clock'
        },
        {
          text: 'Free. 100% Funded',
          icon: 'coinIcon'
        }
      ]
    },
    contents: {
      frontend: {
        text: 'The first block will provide you with the foundations of web programming and the tools used by web development professionals. We will focus on HTML and CSS to create responsive web pages and learn the basics of algorithm design and data structures with JavaScript. Finally, you will learn to create interactive sites by manipulating the DOM.',
        bloques: [
          {
            title: 'HTML5 and CSS3',
            content: [
              'Familiarize yourself with development tools while learning the fundamentals of modern web development (HTML/CSS). Learn to develop usable, useful, and attractive responsive web designs.'
            ]
          },
          {
            title: 'JavaScript',
            content: [
              'Learn the basics of Algorithmics and Data Structures while acquiring the basic knowledge of application development in JavaScript.',
              'Once the foundations are laid, you will move on to learning advanced design techniques and patterns. These skills will allow you to make your code more efficient, maintainable, and reusable.'
            ]
          },
          {
            title: 'Student Project',
            content: [
              'After a month full of new knowledge, you will face the challenge of creating a video game in the browser using only JavaScript, CSS, and the DOM, but above all using individual creativity, encouraging you to use ingenuity and originality to create something both entertaining and attractive.'
            ]
          }
        ]
      },
      Backend: {
        text: 'This module will teach you how to create your own web servers from which you will serve data to other applications. We will learn what a REST API is and how to generate it both in PHP and JavaScript, in addition to the necessary database fundamentals to develop any application.',
        bloques: [
          {
            title: 'SQL Databases',
            content: [
              'The first block of this module focuses on providing the necessary knowledge to design, implement, and manage your own SQL databases. You will learn the fundamentals of the relational model, how to perform queries using SQL query language, and database setup using MySQL.'
            ]
          },
          {
            title: 'PHP',
            content: [
              'In this second part, we will use the algorithmic knowledge acquired in the first block of training to delve into PHP as a web server development language. You will see control statements, data structures, and creation and use of classes using this language, and how to perform queries to the database and render the data obtained in the browser.'
            ]
          },
          {
            title: 'REST API',
            content: [
              'Once you have mastered PHP as a language, you will begin to delve into Laravel, a set of libraries designed to support the development of complete web applications. We will see how to use it to perform database queries and render them in a view, or return them to a client through an API.',
              'The module concludes with one of the most used stacks in the development of application backends: you will learn to execute JavaScript code on the computer using Node and to launch a server with Express.'
            ]
          }
        ]
      },
      'Full-Stack': {
        text: 'In this module, you will train in Full-Stack development with a practical focus on creating Minimum Viable Products (MVP). Through ReactJS, you will develop skills to build dynamic web pages. The module integrates these technical skills with a focus on innovation and MVP development.',
        bloques: [
          {
            title: 'ReactJS',
            content: [
              'Learn ReactJS to create web pages based on components that communicate with servers using APIs. Add functionalities to your application such as authentication and more. In this module, you will create impressive applications using Google Material Design and Material UI.'
            ]
          },
          {
            title: 'Student Project',
            content: [
              'To conclude, once all the pieces of the puzzle are learned, you will create a web application from scratch as a final project using all the tools seen during the course, allowing you to show what you are capable of and how you can apply learning in a real and tangible context.'
            ]
          }
        ]
      }
    },
    teachers: 'full-stack-mobile',
    careers: {
      items: [
        {
          icon: 'code-bracket',
          header: 'The most demanded profession',
          text: [
            'Access a labor market without unemployment: the profiles of Full-Stack Web Development & Mobile Development are the most in-demand globally.',
            'Great possibilities for remote work that will allow you to access an international market from the Canary Islands or live anywhere in the world.'
          ]
        },
        {
          icon: 'chat-bubble-left-right',
          header: 'Hiring commitment',
          text: [
            'During the Bootcamp, we will assess your performance and progress in training, and select 8 people to join the team at Reboot Academy SL.',
            'However, all students will have access to our job board and post-bootcamp hiring follow-up to help you secure your first job as a Programmer.'
          ]
        },
        {
          icon: 'arrow-top-right-on-square',
          header: 'What can I do after finishing?',
          text: [
            'Upon completing the Bootcamp, you will have sufficient knowledge and experience to start a professional career as a freelancer or joining a team in a technology company.',
            'Here are some of the job positions that Bootcamp students have secured:',
            `
            <ul>
              <li>Web Developer (FrontEnd, BackEnd, Full-Stack)</li>
              <li>Software Engineer </li>
              <li>Mobile App Developer</li>
              <li>Software Analyst</li>
              <li>Quality Assurance</li>
            </ul>`
          ]
        }
      ]
    },
    admission: {
      items: [
        {
          title: 'Apply',
          text: 'When you register on this website for the bootcamp you wish to attend, the admissions team will call you to meet you and assess your application.'
        },
        {
          title: 'Technical Interview',
          text: 'Without requiring prior knowledge, you will face a fun technical test where we will evaluate your logical skills and your experience completing it. To program, you need to enjoy programming!'
        },
        {
          title: 'Personal Interview',
          text: 'Our admissions team will contact you to validate whether or not you fit with the philosophy of the programme and whether or not it is a good fit for your personal goals.'
        },
        {
          title: 'Confirmation of your place',
          text: 'If you meet the requirements and your interviews are successful, you will receive confirmation of your acceptance to the programme. Welcome to the Reboot family!'
        },
        {
          title: 'Prework',
          text: 'We will give you access to a basic course so you can prepare at your own pace or refresh concepts before starting the bootcamp, ensuring that every student begins with the same knowledge.'
        },
        {
          title: "Let's Start!",
          text: 'Get ready to embark on a professional and personal growth journey with no end. Welcome to a transformative experience.',
          subtext: "Let's begin!"
        }
      ]
    }
  }
}

export default bootcamp
