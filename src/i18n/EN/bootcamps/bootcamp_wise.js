const bootcamp = {
  title: 'Full-Stack Dev. for Unemployed Women',
  editions: [
    {
      title: 'September 2024',
      start: '16 September 2024',
      end: '18 December 2024',
      activeKey: 69,
      stageKey: 653,
      stageSyllabus: 371
    }
  ],
  imgSrc: '/wiseImg.jpg',
  url: 'wise', // la redirección está hecha realmente a '/contacto' en el botón 'Más Info'
  logos: [
    '/ministerioeducacion.png',
    '/planrecuperacion.png',
    '/financiadoEU.png',
    '/inetel_logo.png'
  ],
  faq_key: 'pageBootcamps',
  mode: 'Full-time / In-person',
  duration: '480 hours',
  hours: 'Mon to Thu 9:00 AM - 5:00 PM / Fri from 9:00 AM - 1:00 PM',
  description: 'Training aimed at women enthusiastic about technology who are interested in changing their professional sector or complementing their current training. Exclusive for unemployed women registered with the Canary Islands Employment Service. Passing a technical test to assess logical thinking ability, B1 or higher English, prior training, and good attitude will be valued.',
  gratis: true,
  skills: ['HTML', 'CSS', 'Javascript', 'NodeJS', 'MySQL', 'ExpressJS', 'React'],
  info: {
    details: {
      items: [
        {
          text: 'In-person',
          icon: 'map-pin'
        },
        {
          text: '3 months',
          icon: 'calendar'
        },
        {
          text: 'Monday to Thursday: 9:00-17:00 / Friday: 9:00 - 13:00 (GMT)',
          icon: 'clock'
        },
        {
          text: 'Only unemployed women',
          icon: 'users'
        },
        {
          text: 'Bootcamp Method',
          icon: 'power-icon'
        },
        {
          text: 'Web Development',
          icon: 'computer-desktop'
        },
        {
          text: 'Limited seats',
          icon: 'information-circle'
        },
        {
          text: 'Free. 100% Funded',
          icon: 'currency-euro'
        }
      ]
    },
    contents: {
      tech: {
        text: 'You will master professional web page design from scratch, using the same tools that the best development teams in the world use. You will learn how to work with databases, add secure authentication, process payments, create galleries, maps, connect your application with APIs, and much more.',
        bloques: [
          {
            title: 'Introduction to JS and Front-End',
            content: [
              'Familiarize yourself with development tools while learning the fundamentals of modern web development (HTML/CSS). Learn to develop responsive, usable, useful, and attractive web designs. Solidify your knowledge of JavaScript while learning the basics of Algorithms, Data Structures, and Version Control.',
              '<strong>Student Project:</strong> After a month packed with new knowledge, you will face the challenge of creating a browser game using only JavaScript, CSS, and the DOM, but especially using individual creativity, encouraging you to use ingenuity and originality to create something that is both entertaining and attractive.'
            ]
          },
          {
            title: 'Backend',
            content: [
              'This module will teach you how to create your own web servers with NodeJS, SQL, and Express. Integrate your application with SQL databases (MySQL and Sequelize). Learn the basics of API design. Add authentication for your users with email/password or their social networks.',
              '<strong>Student Project:</strong> What would a web application be without its database? As a second test, you will develop a database similar to those required by companies today, managing multiple tables and multiple documents.'
            ]
          },
          {
            title: 'Full-Stack',
            content: [
              'Learn ReactJS to create component-based web pages that communicate with servers using APIs. Add functionalities to your application like authentication and more. In this module, you will create impressive applications using Google Material Design and Material UI.',
              '<strong>Student Project:</strong> Finally, once you have learned all the pieces of the puzzle, you will create a web application from scratch as a final project using all the tools seen during the course, allowing you to show what you are capable of and how you can apply the learning in a real and tangible context.'
            ]
          }
        ]
      }
    },
    // docentes: 'bootcamp-wise',
    careers: {
      items: [
        {
          icon: 'code-bracket',
          header: 'Professional Specializations',
          text: [
            'Although the Full-Stack Bootcamp focuses on Web Development, the solid foundations you will learn in the course make further specialization easier and more effective. Some options for specializing after the Bootcamp include',
            `<ul>
                    <li>AI Engineer (Data science, Machine learning, Artificial intelligence)</li>
                    <li>Infrastructure Engineer (DevOps)</li>
                    <li>IoT, Robotics, Home Automation</li>
                    <li>Desktop / Mobile Development Engineer.</li>
                  </ul>`
          ]
        },
        {
          icon: 'chat-bubble-left-right',
          header: 'Where can I work?',
          text: [
            '2022 has confirmed the growing trend of a global demand for developers that allows not only the possibility of working for a company or client anywhere in the world but also from anywhere in the world.',
            'Many of our students have opted for this remote work modality, sometimes even combining it with the spirit of Digital Nomads, making the world their office.'
          ]
        },
        {
          icon: 'arrow-top-right-on-square',
          header: 'What can I do after finishing?',
          text: [
            'After completing the Bootcamp, you will have enough knowledge and experience to start a professional career as a freelancer or join a team in a tech company. Here are some of the job positions that Bootcamp students have secured:',
            `
                  <ul>
                    <li>Web Developer (FrontEnd, BackEnd, Full-Stack)</li>
                    <li>Software Engineer</li>
                    <li>Mobile Apps Developer</li>
                    <li>Software Analyst</li>
                    <li>Quality Assurance</li>
                  </ul>`]
        }
      ]
    },
    requirements: {
      text: [
        'This edition of the bootcamp is exclusive to <strong>unemployed women</strong>.<br/> The prioritized groups are as follows:',
        `
    <ul>
      <li>Youth under 25 years old</li>
      <li>Adults over 50 years old</li>
      <li>People with low professional qualifications</li>
      <li>People with disabilities</li>
      <li>Long-term unemployed</li>
      <li>People in furlough (ERTE) situations</li>
      <li>Members of single-parent households</li>
      <li>Victims of gender-based violence</li>
    </ul>`
      ]
    },
    admission: {
      items: [
        {
          title: 'Apply',
          text: 'When you sign up on this website for the bootcamp you wish to attend, the admissions team will call you to get to know you and assess your application.'
        },
        {
          title: 'Personal Interview',
          text: 'We will validate with you if you fit with the program philosophy and if it is ultimately a good option for your personal goals.'
        },
        {
          title: 'Technical Interview',
          text: 'Without needing prior knowledge, you will face a fun technical test where we will evaluate your logical skills and your feeling after completing it. To program, you must enjoy programming!'
        },
        {
          title: 'Acceptance and Seat Reservation',
          text: 'If your interviews are successful and your enthusiasm keeps growing, you will be able to reserve your spot by making a deposit payment, and thus we will officially welcome you to the Reboot family.'
        },
        {
          title: 'Prework',
          text: 'We will give you access to a basic course so that you can prepare at your own pace or refresh concepts before starting the bootcamp, ensuring that every student begins with the same knowledge.'
        },
        {
          title: "Let's Begin!",
          text: "Get ready to start a professional and personal growth journey that never ends. Welcome to a transformative experience. Let's get started!"
        }
      ]
    }
  }
}

export default bootcamp
