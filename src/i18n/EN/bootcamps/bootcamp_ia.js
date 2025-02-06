const bootcamp = {
  title: 'Artificial Intelligence and Data Analysis',
  editions: [
    // {
    //   title: 'Coming Soon',
    //   start: 'To be determined',
    //   end: 'To be determined',
    //   activeKey: 70,
    //   stageKey: 666,
    //   eventStageKey: 665,
    //   stageSyllabus: 622
    // },
    {
      title: 'Februrary 2025',
      start: '17 February 2025',
      end: '04 August 2025',
      activeKey: 70,
      stageKey: 666,
      eventStageKey: 665,
      stageSyllabus: 622
    }
  ],
  des: 'Become an expert in AI and data analysis. Learn how to process, interpret and model data with artificial intelligence and machine learning. Master the key tools to extract valuable insights and transform data into strategic decisions.',
  imgSrc: '/students/ai.jpg',
  background: '/landing_images/headerIA.png',
  url: 'ia',
  mode: 'Full-time / On-site',
  duration: '760 hours',
  hours: 'M to F 9:00 to 16:00',
  description:
    'Training aimed at individuals enthusiastic about technology and interested in changing their professional sector or complementing their current job or education. Exclusive to unemployed individuals registered with the Canary Islands Employment Service. Passing a technical test to assess logical thinking ability, English level B1 or higher, prior education, and a positive attitude will be valued.',
  gratis: true,
  fundedCourse: {
    funded: true,
    subsidisedIcons: [
      {
        src: '/logo_sce_white.png',
        alt: 'Canary Islands Employment Service logo'
      }
    ],
    subsidisedText: 'Subsidised by the Canary Islands Employment Service:'
  },
  skills: [
    'Excel',
    'Python',
    'Data Analysis',
    'Tensorflow',
    'Jupyter',
    'AWS Sagemaker',
    'Keras'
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
        /*  {
          text: 'AI Development',
          icon: 'computer-desktop'
        }, */
        {
          text: 'Free. 100% Funded',
          icon: 'coinIcon'
        }
        /*  {
          text: 'Portfolio: 3 projects',
          icon: 'fileCode'
        } */
      ]
    },
    contents: {
      spreadsheets: {
        text: `This module is designed to provide comprehensive training in data analysis, combining essential tools such as spreadsheets, SQL databases, and Google Looker Studio to prepare students for handling data in professional environments. The fundamental skills to master spreadsheets will be acquired, ranging from basic abilities such as working with formulas, cell formatting, and references, to advanced techniques like data analysis, database connections, creating charts and pivot tables, as well as importing and exporting CSV files.
        Additionally, key concepts for organizing and visualizing data using SQL will be explored, ensuring data accuracy and integrity while managing it efficiently. Finally, Google Looker Studio will be integrated as a tool for creating interactive dashboards, enabling the transformation of data into dynamic and comprehensible visualizations, enhancing data-driven decision-making. Practical skills will be developed to tackle real-world challenges and improve efficiency in data management and presentation.`,
        bloques: [
          {
            title: 'Basic Spreadsheets',
            content: [
              'We will learn to manage the spreadsheets interface, handle workbooks and spreadsheets, enter and edit data, use basic formulas and functions, format cells, manage relative and absolute references, and configure printing and page management. This block will provide the fundamental skills needed to use spreadsheets efficiently in the workplace.'
            ]
          },
          {
            title: 'Spreadsheets for Data Analysis',
            content: [
              'In this block, we will focus on using advanced functions and complex formulas, analyzing data with statistical functions, creating and customizing charts, using pivot tables for data analysis, connecting and handling external databases, importing and exporting CSV files, and automating tasks with basic macros. This block is designed to equip you with the advanced techniques necessary for data analysis in a professional environment.'
            ]
          }
        ]
      },
      Databases: {
        text: 'We will start by exploring fundamental concepts for organizing and visualizing data clearly, using SQL as the main tool. We will progress by learning to maintain data accuracy and integrity, using SQL to update and manage information effectively. We will delve into advanced techniques to handle complex operations and make precise adjustments to data structures. Developing skills to manage and maintain complex databases, prepared to face real challenges in professional environments and improve efficiency in data management.',
        bloques: [
          {
            title: 'Database Theory',
            content: [
              'We will start by exploring fundamental concepts for organizing and visualizing data clearly. We will learn about different database models, schemas, and database design, providing a solid foundation for understanding how to structure and organize information efficiently.'
            ]
          },
          {
            title: 'SQL',
            content: [
              'We will use SQL as the main tool to manage databases. We will learn to perform basic queries, insert, update, and delete data, as well as maintain data accuracy and integrity. This block will allow us to manage information effectively and accurately.'
            ]
          },
          {
            title: 'Advanced SQL',
            content: [
              'In this block, we will delve into advanced techniques to handle complex operations and make precise adjustments to data structures. We will learn about advanced joins, subqueries, aggregation functions, and query optimization, developing the skills necessary to manage and maintain complex databases in professional environments.'
            ]
          },
          {
            title: 'Student Project',
            content: [
              'Finally, we will apply everything learned in a practical project by developing a realistic project involving the creation, management, and optimization of a database, preparing us to face real challenges and improve efficiency in data management in the professional environment.'
            ]
          }
        ]
      },
      Python: {
        text: 'We will focus on the basic principles of programming in Python for data analysis, starting with fundamental concepts and advancing towards more specialized techniques. As we progress, we will focus on optimizing your approach to problem-solving and organizing solutions in a more structured and efficient manner. Implementing more sophisticated and scalable solutions. This approach will allow you to handle complex data structures and optimize code cleanliness and maintainability while familiarizing ourselves with effective strategies for resource and data management.',
        bloques: [
          {
            title: 'Basic Python',
            content: [
              'We will focus on the fundamental principles of programming in Python. We will learn about variables, data types, control structures, functions, and error handling, providing a solid foundation for development in Python.'
            ]
          },
          {
            title: 'Advanced Python',
            content: [
              'Once we have covered the basic concepts, we will explore more advanced topics such as object-oriented programming, exception handling, and advanced data structures. This block is designed to optimize your approach to problem-solving and organizing solutions in a more structured and efficient manner.'
            ]
          },
          {
            title: 'Python for Data Analysis',
            content: [
              'We will focus on using Python for data manipulation and analysis. We will learn to use libraries such as Pandas, NumPy, and Matplotlib to handle complex data structures, perform statistical analysis, and create informative visualizations through Seaborn and HuggingFace.'
            ]
          },
          {
            title: 'Student Project',
            content: [
              'We will develop a realistic project involving data analysis, optimizing code cleanliness and maintainability, and managing resources and data effectively. This approach will prepare us to face real challenges in the professional environment.'
            ]
          }
        ]
      },
      AI: {
        text: `In this final module, we enter the world of artificial intelligence with Python. Having solidified the foundations of data analysis in previous modules, we will focus on managing and visualizing large volumes of information applied to the development of AI models. We will continue with machine learning, mastering techniques to develop and train predictive models, both supervised and unsupervised, and we will explore automation in the development of these models to optimize AI projects.
        We will conclude by investigating advanced language models, where we will use the necessary tools to tackle challenges in professional environments, equipping ourselves with deep practical knowledge on the effective implementation of artificial intelligence.`,
        bloques: [
          {
            title: 'Python for Machine Learning',
            content: [
              'In this block, we will learn the basic concepts of machine learning, including types of learning and data processing techniques such as scaling and normalization. We will use Scikit-learn to build and evaluate supervised and unsupervised learning models, addressing regression, classification, clustering, and dimensionality reduction. We will also cover model validation and hyperparameter tuning.'
            ]
          },
          {
            title: 'Auto Machine Learning',
            content: [
              'With the basic concepts of Machine Learning already established, we will learn to automate the development and optimization of machine learning models. We will explore tools and techniques that allow automatic feature selection, hyperparameter search, and model evaluation, facilitating the creation of effective predictive models without constant manual intervention.'
            ]
          },
          {
            title: 'Introduction to Neural Networks and Deep Learning',
            content: [
              'We will delve into the fundamentals of neural networks and deep learning techniques. We will learn to build, train, and evaluate neural networks using popular libraries like TensorFlow and Keras. This block will allow us to tackle complex problems and develop advanced AI models.'
            ]
          },
          {
            title: 'Python for Generative AI and Automation',
            content: [
              'In this block we will explore the fundamentals of Generative Artificial Intelligence, from implementation in code to process automation using platforms such as Make. We will learn how to use generative models such as generative adversarial networks (GANs), diffusion models and transformers to create images, text, audio and other types of content. In addition, we will see how to integrate these models into automated workflows, optimising their use in applications such as content generation, data synthesis and personalisation of experiences. We will also address the ethical and technical challenges of Generative AI in different industries.'
            ]
          },
          {
            title: 'Student Project',
            content: [
              'We will develop a realistic project involving data analysis, implementing machine learning and deep learning models, and using advanced AI techniques. This project will prepare us to face real challenges in professional environments and equip us with a deep practical knowledge of effective AI implementation.'
            ]
          }
        ]
      }
    },
    // teachers: 'bootcamp-ia',
    careers: {
      items: [
        {
          icon: 'code-bracket',
          header: 'The Most In-Demand Profession',
          text: [
            'Training in artificial intelligence provides a solid foundation to enter a constantly expanding job market. The growing demand for AI professionals is evident in a wide range of sectors, from healthcare to e-commerce. This technology has become a fundamental component for companies looking to improve efficiency, decision-making, and user experience. The versatility of artificial intelligence allows experts in this field to explore various job opportunities and apply their knowledge in global environments, regardless of their physical location.'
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
            'Upon completing the Bootcamp, you will have sufficient knowledge and experience to start a professional career as a freelancer or join a team in a tech company.',
            'These are some of the job positions you can apply for after the Bootcamp:',
            `
            <ul>
              <li>Software Developer</li>
              <li>Data Scientist</li>
              <li>Data Analyst</li>
              <li>Business Intelligence Analyst</li>
              <li>Machine Learning / AI Developer</li>
              <li>Backend Developer</li>
              <li>Process Automation Specialist</li>
              <li>Technology Educator</li>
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
            <li>Advanced Tecnician Diploma (FP Higher Degree) or equivalent</li>
            <li>Have passed the entrance exam for Higher Level Vocational Training for High Degree Vocational Training (Ciclo Formativo de Grado Superior)</li>
            <li>Have passed any official university entrance exam</li>
            <li>Level 3 Professional Certificate</li>
            <li>Degree or equivalent</li>
            <li>Postgraduate Degree (Master's) or equivalent</li>
          </ul>`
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
