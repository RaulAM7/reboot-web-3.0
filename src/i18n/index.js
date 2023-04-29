export const I18N = {
  navigation: [
    { name: 'Bootcamps', href: '/cursos', current: true },
    { name: 'Equipo', href: '/equipo', current: false },
    // { name: 'Talent', href: '/talent', current: false },
    { name: 'Hiring Partners', href: '/hiring-partners', current: false },
    { name: 'Contacto', href: '/contacto', current: false }
  ],
  bootcamps: {
    title: 'Nuestros Bootcamps',
    courses: [
      {
        title: 'Desarrollo web full-stack',
        editions: [
          {
            title: 'Mayo 2023',
            start: ' 24 Mayo 2023',
            end: '21 Diciembre 2023'
          },
          {
            title: 'Octubre 2023',
            start: '17 Octubre 2023',
            end: '09 Mayo 2024'
          }
        ],
        url: 'full-stack',
        faq_key: 'pageBootcamps',
        mode: 'Part-time / Streaming',
        duration: '28 semanas / 273 horas',
        hours: 'L a J - 18h a 21h',
        description: 'Formación dirigida a personas entusiasmadas por la tecnología y que tienen interés en  cambiar de sector profesional o complementar su actual trabajo o formación.',
        gratis: false,
        skills: ['HTML', 'CSS', 'Javascript', 'MySQL', 'ExpressJS', 'React', 'UX/UI', 'Digital Marketing', 'Sales', 'Soft Skills', 'Empleabilidad'],
        info: {
          detalles: {
            items: [
              {
                text: 'Streaming (Clases en directo)',
                icon: 'map-pin'
              },
              {
                text: '6 meses',
                icon: 'calendar'
              },
              {
                text: 'Lunes a jueves: 18:00-21:00 (GMT)',
                icon: 'clock'
              },
              {
                text: 'Grupos reducidos',
                icon: 'chat-bubble-left-right'
              },
              {
                text: 'Método Bootcamp',
                icon: 'power-icon'
              },
              {
                text: 'Tech 70% + Diseño 20% + Negocio 10%',
                icon: 'academic-cap'
              },
              {
                text: 'Portfolio: 3 proyectos',
                icon: 'computer-desktop'
              },
              {
                text: '6.800€',
                icon: 'currency-euro'
              }
            ]
          },
          contenidos: {
            tech: {
              text: 'Aprende a diseñar profesionalmente desde cero cualquier página web. Dominarás las mismas herramientas que usan los mejores equipos de desarrollo del mundo. Aprenderás cómo trabajar con bases de datos, añadir autenticación segura, procesar pagos, crear galerías, mapas, conectar tu aplicación con APIs y muchas cosas más.',
              bloques: [
                {
                  title: 'Introduccion JS y Front-End',
                  content: [
                    'Familiarizate con herramientas de desarrollo mientras aprendes los fundamentos del desarrollo web moderno (HTML/CSS). Aprende a desarrollar diseños web responsive, usables, útiles y atractivos. Solidifica tu conocimiento de JavaScript mientras aprendes los fundamentos de Algoritmia, Estructuras de Datos y Control de Versiones.',
                    '<strong>Proyecto del alumno:</strong> después de un mes a tope con los nuevos conocimientos, los alumnos realizan un videojuego en el navegador usando solamente JavaScript, CSS y el DOM, pero sobretodo usando la creatividad de cada uno para hacer algo divertido y entretenido'
                  ]
                },
                {
                  title: 'Backend',
                  content: [
                    'Este módulo te enseñará cómo crear tus propios servidores web con NPM, SQL y Express. Integra tu aplicación con bases de datos SQL (MySQL y Sequelize). Aprende los fundamentos del diseño de APIs. Añade autenticación para tus usuarios con email/password o sus redes sociales.',
                    '<strong>Proyecto del alumno:</strong> ¿Qué sería una aplicación web sin su base de datos? Como segunda prueba nuestros alumnos desarrollaran una base de datos como las que te pueden pedir las empresas hoy en dia, haciendo el manejo de varias tablas y múltiples documentos'
                  ]
                },
                {
                  title: 'Full-Stack',
                  content: [
                    'Aprende ReactJS para crear páginas web basadas en componentes que se comunican con servidores usando APIs. Añade funcionalidades a tu aplicación como autenticación y más. En este módulo crearás aplicaciones impresionantes usando Google Material Design y Material UI.',
                    '<strong>Proyecto del alumno:</strong> Para finalizar, una vez aprendidos todas las piezas del puzzle, los alumnos crearán una aplicación web desde 0 como proyecto final usando todas las herramientas aprendidas durante el curso demostrando lo que son capaces de hacer'
                  ]
                }
              ]
            },
            diseño: {
              text: 'Nuestro módulo de diseño integra dos increíbles disciplinas que te ayudarán a destacar como ingeniero web. La primera es Diseño de Experiencias de Usuario (UX), que te enseñará a diseñar con empatía hacia tus usuarios para identificar la mejor solución de cualquier problema relacionado con el diseño de productos/servicios. La segunda disciplina es Diseño de Interfaces (UI), que enseña todas las herramientas y procesos para crear preciosas y usables interfaces que tus usuarios amarán.',
              bloques: [
                {
                  title: 'Design Thinking & User Experience',
                  content: ['El primer bloque se centra en aprender UX para crear productos/servicios que tus usuarios amarán y hacen el mundo un poco mejor. Incluye técnicas de investigación de usuario, análisis de tareas, diseño de servicios, patrones de diseño, heurísticas de diseño y un taller completo de Design Thinking.']
                },
                {
                  title: 'User Interface Design',
                  content: ['Empezando por el análisis de la arquitectura de la información, transformarás tu investigación en un diseño usable, bien pensado y responsivo que testear con usuarios reales para asegurarse que cumple todos tus objetivos. Incluye: Flujos de usuario, Layouts, Grids, Figma, Mapas de Sitio y técnicas de testeo de usuarios.']
                },
                {
                  title: 'Interaction Design',
                  content: ['Domina el arte de la creación de Guías de Estilo para dirigir tus diseños basados en componentes. Aprende teoría del color, tipografía, iconografía e ilustración. Crea aplicaciones para iOS usando las Guías de Interfaces Humanas de Apple, y aplicaciones Android siguiendo la especificación de Material Design de Google. Haz brillar tus diseños con preciosas micro y macro interacciones y animaciones. Realiza tests de usabilidad y aplica Data-driven UX para mejorar tus diseños. Aprende cómo comunicarte asertivamente con desarrolladores y clientes. Vende tus diseños.']
                }
              ]
            },
            negocio: {
              text: 'El módulo de negocio te dotará de las habilidades necesarias para entender, diseñar y mejorar modelos de negocio en cualquier organización en la que trabajes. Aprende qué te hace único y cómo sobresalir entregando productos con bajo coste y altos beneficios. Innova diseñando Productos Mínimos Viables (MVP). Aprende a hacer crecer tu negocio con estrategias de Marketing Online.',
              bloques: [
                {
                  title: 'Marketing Digital',
                  content: ['Es módulo del curso se centra en cómo construir embudos de ventas efectivos mediante marketing digital. Aprenderás cómo la optimización en motores de búsqueda (SEO), campañas de marketing (SEM) y A/B testing te ayudarán a darle visibilidad de tus proyectos. Aprenderás el poder de analíticas y cómo trabajar con indicadores clave (KPI) para lanzar y afinar campañas que aumenten tus ingresos']
                },
                {
                  title: 'Impulsa tu Potencial',
                  content: ['En este bloque aprenderán habilidades de comunicación y ventas esenciales que les permitirán expresarse y persuadir con eficacia. Exploraremos la gestión de su carrera y el trabajo remoto, proporcionándoles herramientas para el éxito en sus trayectorias profesionales. Aprenderán a establecer y alcanzar metas ambiciosas con OKR y a construir una marca personal única que les distinguirá en el mercado laboral. ¡Estamos ansiosos por verlos crecer y triunfar en esta etapa!']
                }
              ]
            }
          },
          profesores: 'full-stack',
          salidas: {
            items: [
              {
                icon: 'code-bracket',
                header: 'Especializaciones profesionales',
                text: [
                  'Si bien el Bootcamp Full-Stack se centra en el Desarrollo Web, las sólidas bases que aprenderás en el curso hacen que una especialización posterior sea más sencilla y efectiva. Algunas opciones para especializarte después del Bootcamp incluyen',
                  `<ul>
                    <li>AI Engineer(Data science, Machine learning, Artificial intelligence)</li>
                    <li>Infrastructure Engineer(DevOps)</li>
                    <li>IOT, Robótica, Domótica</li>
                    <li>Desktop / Mobile Development Engineer.</li>
                  </ul>`
                ]
              },
              {
                icon: 'chat-bubble-left-right',
                header: '¿Dónde podré trabajar?',
                text: [
                  '2022 ha confirmado la tendencia creciente de una demanda Global de desarrolladores/as que permite, no sólo la posibilidad de trabajar para una empresa o cliente en cualquier parte del mundo, sino que también desde cualquier parte del mundo.',
                  'Gran parte de nuestro alumnado ha optado por esta modalidad de trabajo en remoto, a veces incluso combinándolo con el espíritu de Nómadas Digitales, haciendo del mundo su oficina.'
                ]
              },
              {
                icon: 'arrow-top-right-on-square',
                header: '¿Qué podré hacer al terminar?',
                text: [
                  'Al terminar el Bootcamp tendrás suficientes conocimientos y experiencia para empezar una carrera profesional como freelance o uniéndote a un equipo en una empresa tecnológica. Estos son algunos de los puestos de trabajo que han conseguido alumnos y alumnas del Bootcamp:',
                  `
                  <ul>
                    <li>Desarrollador Web(Front - end, Back - end, Full - Stack)</li>
                    <li>Ingeniero de Software </li>
                    <li>Desarrollador de Apps Móviles</li>
                    <li>Analista de Software</li>
                    <li>Quality Assurance</li>
                    <li>Diseñador UX / UI</li>
                  </ul>`]
              }
            ]
          },
          admision: {
            items: [
              {
                title: 'Aplica',
                text: 'Cuando te inscribas en esta web al bootcamp que deseas hacer, el equipo de admisiones te llamará para conocerte y valorar contigo tu candidatura.'
              },
              {
                title: 'Entrevista personal',
                text: 'Validaremos contigo si encajas con la filosofía del programa y si finalmente es o no una buena opción para tus objetivos personales.'
              },
              {
                title: 'Entrevista técnica',
                text: 'Sin necesidad de conocimientos previos, te enfrentarás a una divertida prueba técnica donde evaluaremos tus habilidades lógicas y tu sensación al terminarla. ¡Para programar hay que disfrutar programando!'
              },
              {
                title: 'Aceptación y reserva de plaza',
                text: 'Si tus entrevistas son exitosas y tu ilusión cada vez es mayor, podrás reservar tu plaza realizando el pago del depósito, y así te daremos la bienvenida oficial a la familia Reboot.'
              },
              {
                title: 'Prework',
                text: 'Te daremos acceso a un curso básico para que vayas preparándote a tu ritmo o refrescando conceptos antes de comenzar el bootcamp, así nos aseguraremos de que todos los alumnos comienzan con los mismos conocimientos.'
              },
              {
                title: '¡Empezamos!',
                text: 'Prepárate para iniciar un crecimiento profesional y personal que no tiene fin. Bienvenido a una experiencia transformadora. ¡Comenzamos!'
              }
            ]
          },
          financiacion: {
            photo: '/course-financiacion.png',
            isa: {
              title: 'ISA BCAS',
              subtitle: 'Estudia ahora y paga después',
              text: 'Accede a la formación del Bootcamp con Reboot Academy y no pagues nada hasta que encuentres trabajo. Bcas asume el coste total del Bootcamp, únicamente tendrás que abonar el importe de la reserva. Hasta que no trabajes no pagarás nada.'
            },
            becas: {
              title: 'Becas',
              text: 'Nuestras becas son limitadas, nuestro equipo de admisiones valorará tu candidatura.',
              discount: 'Women in Tech: -2300€ | Enero: -1800€ | Febrero: -1600€ | Noviembre y Diciembre: -2000€'
            }
          }
        }
      },
      {
        title: 'Digital Product Design',
        editions: [
          {
            title: 'Septiembre 2023',
            start: '1 Septiembre 2023',
            end: '7 Marzo 2024'
          }
        ],
        url: 'digital-product-design',
        mode: 'Streaming / Flipped-Classroom',
        duration: '6 meses',
        hours: 'Martes (entrega) - Jueves 6pm-7pm ',
        description: 'Formación orientada a diseñadores, desarrolladores, product managers, profesionales del marketing, fundadores, emprendedores o CEOs que están creando o quieren mejorar sus productos o servicios, y personas interesadas en procesos con Design Thinking',
        gratis: false,
        skills: ['Design Thinking', 'User Experience Design', 'User Interface Design', 'Interaction Design'],
        info: {
          detalles: {
            items: [
              {
                text: '100% Práctica',
                icon: 'play'
              },
              {
                text: 'Sin conocimientos previos',
                icon: 'light-bulb'
              },
              {
                text: 'Contenido actualizado al mercado',
                icon: 'book-open'
              },
              {
                text: 'Acceso a red de Hiring Partners',
                icon: 'users'
              },
              {
                text: 'Profesorado profesional',
                icon: 'academic-cap'
              },
              {
                text: 'Aprende practicando y por proyectos',
                icon: 'pencil'
              },
              {
                text: 'Formación acelerada',
                icon: 'forward'
              },
              {
                text: 'Experiencia Reboot',
                icon: 'power-icon'
              }
            ]
          },
          contenidos: {
            introduction: {
              text: 'El primer bloque del curso establece una sólida base para idear y construir productos digitales en equipos profesionales, proporcionando una comprensión profunda de metodologías y enfoques clave en el campo del diseño y desarrollo de proyectos tecnológicos y empresariales.',
              bloques: [
                {
                  title: 'Introduction',
                  content: [
                    'Adéntrate en el enfoque del curso basado en flipped classroom, donde los estudiantes adquieren conocimientos en línea antes de las clases presenciales y luego aplican lo aprendido en actividades prácticas en clase. Conéctate con tus compañeros y descubre la plataforma de aprendizaje que se utilizará a lo largo del curso, estableciendo así una base sólida para el trabajo colaborativo y la comunicación efectiva entre los participantes.',
                    'Comienza a explorar el emocionante mundo del diseño de productos digitales y descubre cómo este curso te dotará de las habilidades y herramientas esenciales para prosperar en la industria.'
                  ]
                },
                {
                  title: 'Agile & Lean UX',
                  content: [
                    'Adquiere habilidades en la metodología Agile y Lean UX, fundamentales para la gestión de proyectos de base tecnológica. Aprende de experiencias prácticas y reales de nuestros docentes, quienes compartirán sus conocimientos y vivencias en el campo del diseño y desarrollo ágil.',
                    'Estas metodologías te permitirán adaptarte rápidamente a los cambios, optimizar los recursos y mejorar continuamente tus proyectos, asegurando la entrega de productos de alta calidad que satisfagan las necesidades de los usuarios.'
                  ]
                },
                {
                  title: 'Lean Startup',
                  content: [
                    'Profundiza en Lean Startup como metodología de desarrollo de negocios y productos, diseñada para acortar los ciclos de desarrollo, minimizar los riesgos asociados y obtener retroalimentación rápida de los clientes. Este enfoque te permitirá validar tus ideas rápidamente, aprender de los errores y adaptarte a las necesidades del mercado.',
                    'Al dominar Lean Startup, estarás mejor preparado para enfrentar desafíos empresariales y desarrollar productos innovadores que realmente resuenen con tu audiencia, impulsando el crecimiento y el éxito de tus proyectos.'
                  ]
                },
                {
                  title: 'Design Thinking',
                  content: [
                    'Descubre el Design Thinking, la metodología desarrollada por Ideo y la Universidad de Stanford, que combina empatía, experimentación y colaboración interdisciplinaria. Design Thinking te proporcionará un enfoque centrado en el usuario, fomentando la creatividad y la innovación, y permitiéndote iterar rápida y flexiblemente.',
                    'A través del Design Thinking, serás capaz de comprender mejor las necesidades y deseos de tus usuarios, lo que te permitirá diseñar soluciones que realmente marquen la diferencia. Este enfoque te ayudará a transformar tus ideas en productos exitosos y a marcar el rumbo hacia un futuro lleno de oportunidades en el mundo del diseño y desarrollo de productos digitales.'
                  ]
                }
              ]
            },
            'UX Design': {
              text: 'En el bloque de User Experience Design, adquirirás una sólida comprensión de los fundamentos del diseño de experiencia de usuario (UX). Aprenderás los principios básicos del UX, así como las metodologías más utilizadas para abordar desafíos en el diseño de productos y servicios centrados en el usuario.',
              bloques: [
                {
                  title: 'Introduction',
                  content: [
                    'Adéntrate en el mundo del UX design, comprendiendo las diferencias entre diseño gráfico y UX. Aprende los principios básicos del diseño de experiencia de usuario y las metodologías utilizadas en la industria.',
                    'Descubre la importancia de enmarcar correctamente un problema y cómo abordar las soluciones de manera efectiva. Entiende las ventajas de enfocarse en el problema antes que en la solución, y aprende a utilizar distintos parámetros para diseñar entrevistas efectivas que te permitan obtener información valiosa.'
                  ]
                },
                {
                  title: 'User Experience Research',
                  content: [
                    'Profundiza en técnicas de investigación de experiencia de usuario, como mapas de afinidad, user personas y empathy maps. Aprende cómo analizar entrevistas y crear mapas de afinidad para identificar patrones e hipótesis, así como desarrollar user personas y arquetipos para comprender mejor a quién va dirigido tu producto o servicio.',
                    'Domina el enfoque de Jobs to be Done para identificar requerimientos y necesidades, y utiliza el Value Proposition Canvas para conocer mejor a tus clientes, sus hábitos, problemas y comportamientos. Descubre cómo diseñar Customer Journeys que reflejen la relación de los usuarios con un producto o servicio, permitiéndote diseñar experiencias óptimas y enfocadas en el usuario.'
                  ]
                },
                {
                  title: 'Prototyping & Wireframing',
                  content: [
                    'Explora técnicas para generar un gran volumen de ideas, como el enfoque How Might We y la creación de elevator pitches. Aprende a prototipar y conoce las diferentes tipologías de prototipos, así como las herramientas necesarias para desarrollar prototipos efectivos y los aspectos clave a tener en cuenta durante el proceso.',
                    'Domina el wireframing y el enfoque Crazy Eights para esbozar el diseño de tu producto. Descubre cómo medir el éxito de un test de usabilidad y conoce las diferentes dimensiones, tipologías y tipos de experimentos que puedes utilizar en tus proyectos, como Mystery Shopper, Imposter Judo y la comparación entre enfoques digitales y analógicos.'
                  ]
                }
              ]
            },
            'UI Design': {
              text: 'Adéntrate en el emocionante mundo del diseño de interfaces de usuario con nuestro bloque de UI Design. Aprenderás a utilizar Figma, una herramienta de diseño colaborativo esencial en la industria, y a desarrollar un estilo visual atractivo y coherente para tus proyectos. Domina los fundamentos del diseño, el prototipado y la creación de sistemas de diseño escalables y mantenibles. Este bloque te proporcionará las habilidades y conocimientos necesarios para diseñar interfaces de usuario efectivas, intuitivas y visualmente impactantes.',
              bloques: [
                {
                  title: 'Fundamentos del Diseño',
                  content: [
                    'Este bloque te introduce a Figma, una herramienta de diseño colaborativo ampliamente utilizada en la industria. Aprenderás a diseñar con vectores para crear gráficos escalables y de alta calidad. Además, descubrirás la comunidad de Figma, que ofrece recursos, plantillas y ejemplos para inspirarte y mejorar tus habilidades en diseño de interfaces.',
                    'Nos enfocaremos en definir el estilo de nuestro producto, tomando decisiones de diseño coherentes que reflejen la identidad de la marca y las necesidades del usuario. Exploraremos fuentes de inspiración y revisaremos funcionalidades clave del producto, analizando workflows y arquitectura de información con mapas web. Esto facilitará una experiencia de usuario fluida e intuitiva.'
                  ]
                },
                {
                  title: 'Diseño y Prototipado',
                  content: [
                    'Aprenderás los fundamentos del diseño de interfaces, incluyendo tipografía, color, espaciado, iconografía y radio de las esquinas. Estos aspectos son cruciales para un estilo visual coherente y atractivo. Además, exploraremos la organización de estas unidades básicas en tu diseño.',
                    'Profundizarás en el enfoque Atomic Design y la creación de componentes modulares, lo que te permitirá desarrollar sistemas de diseño escalables y mantenibles. Aprenderás sobre el uso de grids responsive, Autolayout en Figma y plugins esenciales. Posteriormente, te adentrarás en las bases del prototipado, aprendiendo a crear interacciones principales y efectos animados. Además, conocerás cómo compartir tus prototipos con clientes y equipos de manera efectiva.'
                  ]
                },
                {
                  title: 'Sistemas de Diseño y Colaboración',
                  content: [
                    'Aprenderás a escalar tus proyectos de manera eficiente utilizando componentes, estilos y sistemas de diseño, lo que te permitirá mantener la coherencia en tus diseños y facilitar la colaboración con otros miembros del equipo. Además, exploraremos cómo previsualizar tus prototipos en navegadores y dispositivos, y abordaremos el trabajo colaborativo mediante el uso de librerías en Figma.',
                    'Finalmente, aprenderás qué es el proceso de exportación de assets y para qué sirve en el contexto del diseño de interfaces. Descubrirás cómo exportar los diferentes elementos de tu diseño, como imágenes, iconos y tipografías, en los formatos y tamaños adecuados para su implementación en el desarrollo de aplicaciones y sitios web.'
                  ]
                }
              ]
            },
            organization: {
              text: 'En esta sección del curso, nos enfocaremos en la organización y estructura de un proyecto de diseño de producto digital. Abordaremos temas clave como la planificación de productos, la estrategia de marketing y la presentación del proyecto final. Aprenderás habilidades esenciales para llevar tus ideas al siguiente nivel y prepararte para una exitosa carrera en el diseño de productos digitales.',
              bloques: [
                {
                  title: 'Producto',
                  content: [
                    'En este bloque, aprenderás sobre la importancia del roadmap de producto, una guía que describe los pasos a seguir para alcanzar los objetivos de tu producto. Profundizarás en cómo definir, medir y analizar KPIs (indicadores clave de rendimiento) para evaluar y mejorar continuamente la calidad y el rendimiento de tu producto.',
                    'Además, explorarás cómo utilizar estos KPIs para tomar decisiones informadas y mantener a tu equipo alineado con los objetivos generales del proyecto.'
                  ]
                },
                {
                  title: 'Marketing',
                  content: [
                    'En este módulo, aprenderás la importancia de testear y experimentar con tus ideas. Descubrirás cómo medir e iterar sobre los resultados para validar tus hipótesis y mejorar tu producto. Conocerás técnicas y enfoques que te permitirán adaptarte a las necesidades cambiantes del mercado y mantener tu producto relevante y atractivo para los usuarios.',
                    'También, te familiarizarás con herramientas y estrategias de marketing digital para promocionar tu producto y generar interés y compromiso por parte de los usuarios.'
                  ]
                },
                {
                  title: 'Presentacion Proyecto Final',
                  content: [
                    'Llegó el momento de brillar. En este bloque, te prepararás para presentar el proyecto final que has estado construyendo a lo largo del curso. Aprenderás cómo comunicar eficazmente tus ideas y demostrar el valor de tu producto a compañeros, clientes y posibles empleadores.',
                    'Esta presentación es una oportunidad para mostrar tus habilidades y conocimientos adquiridos durante el curso, y prepararte para comenzar una emocionante carrera como profesional en el diseño de productos digitales.'
                  ]
                }
              ]
            }
          },
          profesores: 'digital-product-design',
          salidas: {
            items: [
              {
                icon: 'code-bracket',
                header: 'Especializaciones profesionales',
                text: [
                  'El curso de "Digital Product Design" se centra en el diseño y desarrollo de productos digitales innovadores y atractivos. Al finalizar este curso, los estudiantes adquirirán sólidos conocimientos y habilidades que les permitirán explorar diversas especializaciones y roles profesionales en la industria. Algunas opciones para especializarte después del curso incluyen:',
                  `<ul>
                     <li>UX Designer (Experiencia de usuario, Investigación de usuarios, Diseño de interacción)</li>
                     <li>UI Designer (Diseño de interfaces, Diseño visual, Diseño de sistemas)</li>
                     <li>Product Manager (Estrategia de producto, Roadmaps, Gestión de equipos)</li>
                     <li>UX Researcher (Investigación cualitativa y cuantitativa, Análisis de datos, Pruebas de usabilidad)</li>
                     <li>Interaction Designer (Diseño de interacciones, Prototipado, Diseño centrado en el usuario)</li>
                  </ul>`
                ]
              },
              {
                icon: 'chat-bubble-left-right',
                header: '¿Dónde podré trabajar?',
                text: [
                  'La creciente demanda de profesionales en diseño de productos digitales ofrece una gran variedad de oportunidades laborales en diferentes tipos de empresas, desde startups y agencias de diseño hasta grandes corporaciones y organizaciones sin fines de lucro. La proyección de futuro en esta industria es muy prometedora debido a la constante evolución y adopción de tecnologías digitales en todo el mundo.',
                  'Además de la diversidad de empresas, la flexibilidad es otro aspecto destacado de esta profesión. Los diseñadores de productos digitales tienen la posibilidad de trabajar en modalidades presenciales, en remoto o incluso adoptar un estilo de vida nómada digital. Esta flexibilidad, combinada con la alta demanda y el amplio abanico de oportunidades, hace que el diseño de productos digitales sea una opción de carrera atractiva y gratificante.'
                ]
              },
              {
                icon: 'arrow-top-right-on-square',
                header: '¿Qué podré hacer al terminar?',
                text: [
                  'Al terminar el curso de Digital Product Design, tendrás suficientes conocimientos y experiencia para comenzar una carrera profesional como freelancer o uniéndote a un equipo en una empresa tecnológica. Estos son algunos de los puestos de trabajo que han conseguido alumnos y alumnas del curso:',
                  `
                  <ul>
                    <li>Diseñador de Productos Digitales</li>
                    <li>Diseñador UX/UI</li>
                    <li>Diseñador de Interfaz de Usuario (UI)</li>
                    <li>Diseñador de Experiencia de Usuario (UX)</li>
                    <li>Diseñador de Sistemas de Diseño</li>
                    <li>Investigador UX</li>
                    <li>Diseñador de Interacciones</li>
                  </ul>
                  `]
              }
            ]
          },
          admision: {
            items: [
              {
                title: 'Aplica',
                text: 'Cuando te inscribas en esta web al bootcamp que deseas hacer, el equipo de admisiones te llamará para conocerte y valorar contigo tu candidatura.'
              },
              {
                title: 'Entrevista personal',
                text: 'Validaremos contigo si encajas con la filosofía del programa y si finalmente es o no una buena opción para tus objetivos personales.'
              },
              {
                title: 'Aceptación y reserva de plaza',
                text: 'Si tus entrevistas son exitosas y tu ilusión cada vez es mayor, podrás reservar tu plaza realizando el pago del depósito, y así te daremos la bienvenida oficial a la familia Reboot.'
              },
              {
                title: '¡Empezamos!',
                text: 'Prepárate para iniciar un crecimiento profesional y personal que no tiene fin. Bienvenido a una experiencia transformadora. ¡Comenzamos!'
              }
            ]
          },
          financiacion: {
            photo: '/course-financiacion.png',
            isa: {
              title: 'ISA BCAS',
              subtitle: 'Estudia ahora y paga después',
              text: 'Accede a la formación del Bootcamp con Reboot Academy y no pagues nada hasta que encuentres trabajo. Bcas asume el coste total del Bootcamp, únicamente tendrás que abonar el importe de la reserva. Hasta que no trabajes no pagarás nada.'
            },
            becas: {
              title: 'Becas',
              text: 'Nuestras becas son limitadas, nuestro equipo de admisiones valorará tu candidatura.',
              discount: 'Women in Tech: -2300€ | Enero: -1800€ | Febrero: -1600€ | Noviembre y Diciembre: -2000€'
            }
          }
        }
      },
      {
        title: 'Desarrollo web full-stack & mobile',
        editions: [
          {
            title: 'Junio 2023',
            start: '30 Junio 2023',
            end: '7 Febrero 2024'
          }
        ],
        url: 'full-stack-mobile',
        mode: 'Full-time / Presencial',
        duration: '21 semanas / 672 horas',
        hours: 'L a V 9h30 a 17h30',
        description: 'Formación dirigida a personas entusiasmadas por la tecnología y que tienen interés en  cambiar de sector profesional o complementar su actual trabajo o formación. Exclusivo para personas desempleadas inscritas en el Servicio Canario de Empleo.Se valorará la superación de una prueba técnica para conocer la capacidad de pensamiento lógico, inglés B1 o más, formación previa y buena actitud.',
        gratis: true,
        skills: ['HTML', 'CSS', 'Javascript', 'PHP', 'Laravel', 'MySQL', 'ExpressJS', 'React', 'React Native'],
        info: {
          detalles: {
            items: [
              {
                text: 'Presencial',
                icon: 'map-pin'
              },
              {
                text: '6 meses',
                icon: 'calendar'
              },
              {
                text: 'Lunes a viernes: 9:00-17:00 (GMT)',
                icon: 'clock'
              },
              {
                text: 'Grupos reducidos',
                icon: 'chat-bubble-left-right'
              },
              {
                text: 'Método Bootcamp',
                icon: 'power-icon'
              },
              {
                text: 'Desarrollo web & móvil',
                icon: 'computer-desktop'
              },
              {
                text: 'Plazas limitadas',
                icon: 'information-circle'
              },
              {
                text: 'Gratuito. 100% Financiado',
                icon: 'currency-euro'
              }
            ]
          },
          contenidos: {
            frontend: {
              text: 'El primer bloque te aportará las bases de la programación web y las herramientas que usan profesionales del desarrollo web. Nos centraremos en HTML y CSS para crear páginas web responsive y en aprende los fundamentos del diseño de algoritmos y estructuras de datos con JavaScript. Finalmente, aprenderás a crear sitios interactivos manipulando el DOM.',
              bloques: [
                {
                  title: 'HTML5 y CSS3',
                  content: [
                    'Familiarízate con herramientas de desarrollo mientras aprendes los fundamentos del desarrollo web moderno (HTML/CSS). Aprende a desarrollar diseños web responsive, usables, útiles y atractivos. '
                  ]
                },
                {
                  title: 'JavaScript',
                  content: [
                    'Aprende las bases de Algoritmia y Estructuras de Datos mientras adquieres los conocimientos básicos de desarrollo de apliaciones en JavaScript.',
                    'Una vez sentados los cimientos, aprenderás técnicas y patrones de diseño para ahcer tu código más eficiente, mantenible y reutilizable.'
                  ]
                },
                {
                  title: 'Proyecto del alumno',
                  content: [
                    'Después de un mes a tope con los nuevos conocimientos, los alumnos realizan un videojuego en el navegador usando solamente JavaScript, CSS y el DOM, pero sobretodo usando la creatividad de cada uno para hacer algo divertido y entretenido'
                  ]
                }
              ]
            },
            Backend: {
              text: 'Este módulo te enseñará cómo crear tus propios servidores web desde el cual servirás datos a otras aplicaciones. Aprenderemos lo que es una API REST y cómo generarla tanto en PHP como en JavaScript, además de los fundamentos necesarios de bases de datos para poder desarrollar cualquier aplicación.',
              bloques: [
                {
                  title: 'Bases de Datos SQL',
                  content: ['El primer bloque de este módulo se centra en aprender los conocimientos necesarios para diseñar, implementar y gestionar nuestras propias bases de datos SQL.',
                    'Aprenderás las bases del modelos relacional, cómo realizar consultas utilizando el lenguaje de queries SQL y cómo configurar tu propia base de datos a través de MySQL.']
                },
                {
                  title: 'PHP',
                  content: ['En esta segunda parte usaremos los conocimientos de algoritmia adquiridos en el primer bloque de la formación para adentrarnos en PHP como lenguaje de desarrollo web en el servidor.',
                    'Verás sentencais de control, estructuras de datos y creación y uso de clases utilizando este lenguaje, y cómo realizar consultas a la base de datos y renderizar los datos devueltos en el navegador.']
                },
                {
                  title: 'API REST',
                  content: ['Una vez dominado PHP como lenguaje, comenzarás a introducirte en Laravel, un conjunto de librerías pensando para dar apoyo en el desarrollo de aplicaciones web completas. Veremos cómo usarlo para realizar consultas a la base de datos y renderizarlas en una vista, o bien devolverlas a un cliente a través de una API.',
                    'Finalmente veremos uno de los Stacks más utilizado en el desarrollo del backend de una aplicación. Aprenderás como ejecutar código JavaScript en el ordenador a través de Node y cómo utilizarlo para lanzar un servidor usando Express.'
                  ]
                },
                {
                  title: 'Proyecto del alumno',
                  content: ['¿Qué sería una aplicación web sin su base de datos? Como segunda prueba nuestros alumnos desarrollaran una base de datos como las que te pueden pedir las empresas hoy en dia, haciendo el manejo de varias tablas y múltiples documentos']
                }
              ]
            },
            'Full-Stack & Mobile': {
              text: 'El módulo de negocio te dotará de las habilidades necesarias para entender, diseñar y mejorar modelos de negocio en cualquier organización en la que trabajes. Aprende qué te hace único y cómo sobresalir entregando productos con bajo coste y altos beneficios. Innova diseñando Productos Mínimos Viables (MVP). Aprende a hacer crecer tu negocio con estrategias de Marketing Online.',
              bloques: [
                {
                  title: 'ReactJS',
                  content: ['Aprende ReactJS para crear páginas web basadas en componentes que se comunican con servidores usando APIs. Añade funcionalidades a tu aplicación como autenticación y más. En este módulo crearás aplicaciones impresionantes usando Google Material Design y Material UI.']
                },
                {
                  title: 'React Native',
                  content: ['En el bloque final aprenderás progresivamente los fundamentos de React Native, desde los componentes básicos y cómo manejar los eventos nativos, hasta cómo integrar componentes de terceros, debuggear y testear eficientemente tus aplicaciones e incluso como generar los binarios para subir tus aplicaciones a los App Stores más conocidos(Apple Store, Google Play).']
                },
                {
                  title: 'Proyecto del alumno',
                  content: ['Para finalizar, una vez aprendidos todas las piezas del puzzle, los alumnos crearán una aplicación web desde 0 como proyecto final usando todas las herramientas aprendidas durante el curso demostrando lo que son capaces de hacer.']
                }
              ]
            }
          },
          profesores: 'full-stack-mobile',
          salidas: {
            items: [
              {
                icon: 'code-bracket',
                header: 'La profesión más demandada',
                text: [
                  'Accede a un mercado laboral sin paro: los perfiles de Desarrollo web Full-Stack & Desarrollo Mobile son de los más demandados a nivel global.',
                  'Grandes posibilidades de trabajo en remoto que te permitirán acceder a un mercado internacional desde Canarias o vivir en cualquier parte del mundo.'
                ]
              },
              {
                icon: 'chat-bubble-left-right',
                header: 'Compromiso de contratación',
                text: [
                  'Durante el Bootcamp valoraremos tu desempeño y el avance que has tenido en la formación, y seleccionaremos a 8 personas para que se unan al equipo de Reboot Academy SL.',
                  'Sin embargo, todo el alumnado tendrá acceso a nuestra bolsa de empleo y seguimiento de Hiring post-bootcamp para ayudarte a conseguir tu primer empleo como Programador/a.'
                ]
              },
              {
                icon: 'arrow-top-right-on-square',
                header: '¿Qué podré hacer al terminar?',
                text: [
                  'Al terminar el Bootcamp tendrás suficientes conocimientos y experiencia para empezar una carrera profesional como freelance o uniéndote a un equipo en una empresa tecnológica.', 'Estos son algunos de los puestos de trabajo que han conseguido alumnos y alumnas del Bootcamp:',
                  `
                  <ul>
                    <li>Desarrollador Web(Front - end, Back - end, Full - Stack)</li>
                    <li>Ingeniero de Software </li>
                    <li>Desarrollador de Apps Móviles</li>
                    <li>Analista de Software</li>
                    <li>Quality Assurance</li>
                  </ul>`]
              }
            ]
          },
          admision: {
            items: [
              {
                title: 'Aplica',
                text: 'Inscríbete a través de nuestra web. Nuestro equipo de admisiones te llamará para conocerte y valorar contigo tu candidatura.'
              },
              {
                title: 'Entrevista personal',
                text: 'Nuestro equipo de admisiones te hará una llamada para entender tus necesidades, objetivos profesionales y juntos/as determinarán si nuestro programa es lo que necesitas para pasar al siguiente nivel.'
              },
              {
                title: 'Entrevista técnica',
                text: 'Sin necesidad de conocimientos previos, te enfrentarás a una divertida prueba técnica donde evaluaremos tus habilidades lógicas y tu sensación al terminarla. ¡Para programar hay que disfrutar programando!'
              },
              {
                title: 'Aceptación y reserva de plaza',
                text: 'Si tus entrevistas son exitosas y tu ilusión cada vez es mayor, podrás reservar tu plaza realizando el pago del depósito, y así te daremos la bienvenida oficial a la familia Reboot.'
              },
              {
                title: 'Prework',
                text: 'Te daremos acceso a un curso básico para que vayas preparándote a tu ritmo o refrescando conceptos antes de comenzar el bootcamp, así nos aseguraremos de que todos los alumnos comienzan con los mismos conocimientos.'
              },
              {
                title: '¡Empezamos!',
                text: 'Prepárate para iniciar un crecimiento profesional y personal que no tiene fin. Bienvenido a una experiencia transformadora. ¡Comenzamos!'
              }
            ]
          },
          financiacion: {
            photo: '/course-financiacion.png',
            isa: {
              title: 'ISA BCAS',
              subtitle: 'Estudia ahora y paga después',
              text: 'Accede a la formación del Bootcamp con Reboot Academy y no pagues nada hasta que encuentres trabajo. Bcas asume el coste total del Bootcamp, únicamente tendrás que abonar el importe de la reserva. Hasta que no trabajes no pagarás nada.'
            },
            becas: {
              title: 'Becas',
              text: 'Nuestras becas son limitadas, nuestro equipo de admisiones valorará tu candidatura.',
              discount: 'Women in Tech: -2300€ | Enero: -1800€ | Febrero: -1600€ | Noviembre y Diciembre: -2000€'
            }
          }
        }
      }
    ]
  },
  pages: {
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
    legal: {
      data_security: {
        title: 'POLÍTICA DE PROTECCIÓN DE DATOS',
        texts: [
          'La Dirección / Órgano de Gobierno de <strong>REBOOT ACADEMY, S.L.</strong> (en adelante, el responsable del tratamiento), asume la máxima responsabilidad y compromiso con el establecimiento, implementación y mantenimiento de la presente Política de Protección de Datos, garantizando la mejora continua del responsable del tratamiento con el objetivo de alcanzar la excelencia en relación con el cumplimiento del Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016, relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales y a la libre circulación de estos datos y por el que se deroga la Directiva 95/46/CE (Reglamento general de protección de datos) (DOUE L 119/1, 04-05-2016), y de la normativa española de protección de datos de carácter personal (Ley Orgánica, legislación sectorial específica y sus normas de desarrollo).',
          'La Política de Protección de Datos de <strong>REBOOT ACADEMY, S.L.</strong> descansa en el <u> principio de responsabilidad proactiva </u>, según el cual el responsable del tratamiento es responsable del cumplimiento del marco normativo y jurisprudencial que gobierna dicha Política, y es capaz de demostrarlo ante las autoridades de control competentes.',
          'En tal sentido, el responsable del tratamiento se regirá por los siguientes principios que deben servir a todo su personal como guía y marco de referencia en el tratamiento de datos personales:',
          '1. <u>Protección de datos desde el diseño:</u> el responsable del tratamiento aplicará, tanto en el momento de determinar los medios de tratamiento como en el momento del propio tratamiento, medidas técnicas y organizativas apropiadas, como la seudonimización, concebidas para aplicar de forma efectiva los principios de protección de datos, como la minimización de datos, e integrar las garantías necesarias en el tratamiento.',
          '2. <u>Protección de datos por defecto:</u> el responsable del tratamiento aplicará las medidas técnicas y organizativas apropiadas con miras a garantizar que, por defecto, solo sean objeto de tratamiento los datos personales que sean necesarios para cada uno de los fines específicos del tratamiento.',
          '3. <u> Protección de datos en el ciclo de vida de la información:</u> las medidas que garanticen la protección de los datos personales serán aplicables durante el ciclo completo de la vida de la información.',
          '4. <u> Licitud, lealtad y transparencia: </u> los datos personales serán tratados de manera lícita, leal y transparente en relación con el interesado.',
          '5. <u>Limitación de la finalidad:</u> los datos personales serán recogidos con fines determinados, explícitos y legítimos, y no serán tratados ulteriormente de manera incompatible con dichos fines.',
          '6. <u>Minimización de datos:</u> los datos personales serán adecuados, pertinentes y limitados a lo necesario en relación con los fines para los que son tratados.',
          '7. <u>Exactitud:</u> los datos personales serán exactos y, si fuera necesario, actualizados; se adoptarán todas las medidas razonables para que se supriman o rectifiquen sin dilación los datos personales que sean inexactos con respecto a los fines para los que se tratan.',
          '8. <u>Limitación del plazo de conservación:</u> los datos personales serán mantenidos de forma que se permita la identificación de los interesados durante no más tiempo del necesario para los fines del tratamiento de los datos personales.',
          '9. <u>Integridad y confidencialidad:</u> los datos personales serán tratados de tal manera que se garantice una seguridad adecuada de los datos personales, incluida la protección contra el tratamiento no autorizado o ilícito y contra su pérdida, destrucción o daño accidental, mediante la aplicación de medidas técnicas u organizativas apropiadas.',
          '10. <u>Información y formación:</u> una de las claves para garantizar la protección de los datos personales es la formación e información que se facilite al personal involucrado en el tratamiento de los mismos. Durante el ciclo de vida de la información, todo el personal con acceso a los datos será convenientemente formado e informado acerca de sus obligaciones en relación con el cumplimiento de la normativa de protección de datos.',
          'La Política de Protección de Datos de <strong>REBOOT ACADEMY, S.L.</strong> es comunicada a todo el personal del responsable del tratamiento y puesta a disposición de todas las partes interesadas.',
          'En su consecuencia, la presente Política de Protección de Datos involucra a todo el personal del responsable del tratamiento, que debe conocerla y asumirla, considerándola como propia, siendo cada miembro responsable de aplicarla y de verificar las normas de protección de datos aplicables a su actividad, así como identificar y aportar las oportunidades de mejora que considere oportunas con el objetivo de alcanzar la excelencia en relación con su cumplimiento.',
          'Esta Política será revisada por la Dirección / Órgano de Gobierno de <strong>REBOOT ACADEMY, S.L.</strong>, tantas veces como se considere necesario, para adecuarse, en todo momento, a las disposiciones vigentes en materia de protección de datos de carácter personal.'
        ]
      },
      cookies: {
        title: 'POLÍTICA DE COOKIES',
        texts: [
          {
            title: 'Información en cumplimiento de la normativa de protección de datos personales',
            texts: [
              '<strong>¿Qué son las cookies y para qué las usamos?</strong>',
              'Una cookie o galleta informática es un pequeño archivo de información que se guarda en su navegador cada vez que visita nuestra página web.',
              'La utilidad de las cookies es guardar el historial de su actividad en nuestra página web, de manera que, cuando la visite nuevamente, ésta pueda identificarle y configurar el contenido de la misma en base a sus hábitos de navegación, identidad y preferencias.',
              'Una cookie es inofensiva, no contiene código malicioso o malintencionado (ej. virus, troyanos, gusanos, etc.) que pueda dañar su terminal (ordenador, smartphone, tableta, etc.), pero sí tiene cierto impacto sobre su derecho a la protección de sus datos, pues recoge determinada información concerniente a su persona (hábitos de navegación, identidad, preferencias, etc.).',
              '<strong>¿Qué información guarda una cookie?</strong>',
              'Las cookies no suelen recoger categorías especiales de datos personales (datos sensibles). Los datos que guardan son de carácter técnico, preferencias personales, personalización de contenidos, etc.'
            ]
          },
          {
            title: '¿Qué tipo de cookies existen?',
            texts: [
              'Con carácter general, existen cinco tipos de cookies:',
              '<strong>Cookies técnicas:</strong>',
              'Son las cookies más básicas. Permiten al usuario la navegación a través de una página web, plataforma o aplicación y la utilización de las diferentes opciones o servicios que en ella existan como, por ejemplo, controlar el tráfico y la comunicación de datos, identificar la sesión, acceder a partes de acceso restringido, recordar los elementos que integran un pedido, realizar el proceso de compra de un pedido, realizar la solicitud de inscripción o participación en un evento, utilizar elementos de seguridad durante la navegación, almacenar contenidos para la difusión de videos o sonido o compartir contenidos a través de redes sociales.',
              '<strong>Cookies de personalización:</strong>',
              'Son aquéllas que permiten al usuario acceder al servicio con algunas características de carácter general predefinidas en función de una serie de criterios en el terminal del usuario como por ejemplo serian el idioma, el tipo de navegador a través del cual accede al servicio, la configuración regional desde donde accede al servicio, etc.',
              '<strong>Cookies de análisis:</strong>',
              'Son aquéllas que permiten al responsable de las mismas, el seguimiento y análisis del comportamiento de los usuarios de los sitios web a los que están vinculadas. La información recogida mediante este tipo de cookies se utiliza en la medición de la actividad de los sitios web, aplicación o plataforma y para la elaboración de perfiles de navegación de los usuarios de dichos sitios, aplicaciones y plataformas, con el fin de introducir mejoras en función del análisis de los datos de uso que hacen los usuarios del servicio.',
              '<strong>Cookies publicitarias:</strong>',
              'Son aquéllas que permiten la gestión, de la forma más eficaz posible, de los espacios publicitarios que, en su caso, el responsable haya incluido en una página web, aplicación o plataforma desde la que presta el servicio solicitado en base a criterios como el contenido editado o la frecuencia en la que se muestran los anuncios.',
              '<strong>Cookies de publicidad comportamental:</strong>',
              'Son aquéllas que permiten la gestión, de la forma más eficaz posible, de los espacios publicitarios que, en su caso, el responsable haya incluido en una página web, aplicación o plataforma desde la que presta el servicio solicitado. Estas cookies almacenan información del comportamiento de los usuarios obtenida a través de la observación continuada de sus hábitos de navegación, lo que permite desarrollar un perfil específico para mostrar publicidad en función del mismo.',
              '<strong>¿Qué son las cookies propias y las de terceros?</strong>',
              [
                '<strong>Cookies propias:</strong> Las cookies propias son aquellas que se generan y gestionan por el propio responsable que presta el servicio solicitado por el usuario.',
                '<strong>Cookies de terceros:</strong> Son aquellas que se generan por otras entidades distintas al propio responsable (servicios o proveedores externos, como por ejemplo Google).'
              ],
              '<strong>¿Qué puedo hacer con las cookies?</strong>',
              'Las cookies pueden ser borradas, aceptadas o bloqueadas, según desee, para esto sólo debe configurar convenientemente el navegador web.',
              'En cualquier momento, puede impedir la instalación de cookies (bloqueo) en su equipo mediante la opción correspondiente de su navegador, pero en dicho caso no podremos asegurarle el correcto funcionamiento de las distintas funcionalidades de nuestra página web.',
              'A continuación, le facilitamos los enlaces para la gestión y bloqueo de cookies dependiendo del navegador que utilice:',
              [
                '<strong>Internet Explorer: </strong>http://windows.microsoft.com/es-xl/internet-explorer/delete-manage-cookies#ie=ie-10',
                '<strong>FireFox: </strong>http://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-que-los-sitios-web',
                '<strong>Chrome: </strong>https://support.google.com/chrome/answer/95647?hl=es',
                '<strong>Safari: </strong>https://www.apple.com/legal/privacy/es/cookies/'
              ],
              'También puede borrar las cookies que tenga guardadas en su navegador acudiendo a las opciones de configuración del mismo',
              '<strong>¿Qué tipo de cookies guarda nuestra página web?</strong>',
              'A continuación, procedemos a relacionar el tipo de cookies que guarda nuestra página web y la finalidad de las mismas:'
            ]
          }
        ],
        cookies: [
          {
            name: '_ga',
            time: '2 años',
            use: 'Se usa para distinguir a los usuarios'
          },
          {
            name: '_gid',
            time: '24 horas',
            use: 'Se usa para distinguir a los usuarios'
          },
          {
            name: '_gat',
            time: '1 minuto',
            use: 'Se usa para limitar el porcentaje de solicitudes. Si se ha implementado Google Analytics mediante Google Tag Manager, esta cookie se llamará _dc_gtm_.'
          },
          {
            name: 'fr',
            time: '3 meses',
            use: 'Se usa para gestionar la publicidad de Facebook.'
          },
          {
            name: 'ac_enable_tracking',
            time: '1 mes',
            use: 'Esta cookie está asociada a Active Campaign y se aplica para confirmar que el rastreo de datos ha sido activado para esta web. El rastreo se usa para crear reportes del tráfico de la web y mejorar la experiencia de usuario de la web.'
          },
          {
            name: 'cookielawinfo-checkbox-necessary',
            time: '11 meses',
            use: 'Utilizada para la aceptación de cookies necesarias.'
          },
          {
            name: 'cookielawinfo-checkbox-non-necessary',
            time: '1 año',
            use: 'Cookie que guarda el rastro de las cookies que has aprobado.'
          },
          {
            name: 'PHPSESSID',
            time: 'Sesión',
            use: 'Esta cookie es nativa de PHP y permite a la web guardar datos serializados de estado. En esta web se usa para establecer sesiones de usuario pasando datos de estado a través de una cookie temporal también conocida como Cookie de sesión. La cookie PHPSESSID no tiene caducidad establecida ya que desaparece cuando se cierra la web.'
          },
          {
            name: 'NID',
            time: '6 meses',
            use: 'La cookie NID contiene un ID único que Google utiliza para recordar tus preferencias y otra información, como tu idioma preferido (por ejemplo, el español), el número de resultados de búsqueda que quieres que se muestren por página (por ejemplo, 10 o 20) y si quieres que el filtro SafeSearch de Google esté activado o desactivado.'
          },
          {
            name: 'ANID',
            time: '1 año',
            use: 'Se utiliza para los anuncios que mostramos en toda la web.'
          },
          {
            name: 'DV',
            time: '24 horas',
            use: 'Es utilizada por Google para proveer servicios y extraer información anónima sobre la navegación.'
          },
          {
            name: 'CONSENT',
            time: 'Permanente',
            use: 'Cookie técnica para controlar la aceptación de cookies.'
          },
          {
            name: '1P_JAR',
            time: '1 mes',
            use: 'Para personalizar los anuncios según los intereses del usuario.'
          },
          {
            name: '_cfduid',
            time: '1 año',
            use: 'Es establecida por el servicio de CloudFlare para identificar tráfico web de confianza. No corresponde a ningún id de usuario en la aplicación web, ni guarda ningún dato personal identificable.'
          },
          {
            name: '_fbp',
            time: '3 meses',
            use: 'Utilizada por Facebook para proporcionar una serie de productos publicitarios como pujas en tiempo real de terceros anunciantes.'
          },
          {
            name: 'viewed_cookie_policy',
            time: '1 año',
            use: 'Cookies de uso interno necesaria para el funcionamiento de la visualización de la política de cookies de la web.'
          }
        ]
      },
      privacy_policy: {
        title: 'POLÍTICA DE PRIVACIDAD',
        texts: [
          {
            title: 'Información en cumplimiento de la normativa de protección de datos personales',
            texts: [
              'En Europa y en España existen normas de Protección de Datos pensadas para proteger su información personal de obligado cumplimiento para nuestra entidad.',
              'Por ello, es muy importante para nosotros que entienda perfectamente qué vamos a hacer con los datos personales que le pedimos. Así, seremos transparentes y le daremos el control de sus datos, con un lenguaje sencillo y opciones claras que le permitirán decidir qué haremos con su información personal.',
              'Por favor, si una vez leída la presente información le queda alguna duda, no dude en preguntarnos.',
              'Muchas gracias por su colaboración.'
            ]
          },
          {
            title: '¿Quienes somos?',
            texts: [
              '•  Nuestra denominación: Reboot Academy SL',
              '•  Nuestro CIF / NIF: B-76355965',
              '•  Nuestra actividad principal: Formación no reglada a empresas y consumidores. Servicios de consultoría y desarrollo técnico. Prestación de servicios de aprendizaje a distancia online a través de una plataforma digital. ',
              '•  Nuestra dirección: Avda. Rafael Cabrera 1, 3B CP: 35001 Las Palmas de Gran Canaria, Canarias.',
              '•  Nuestro teléfono de contacto: 722 777 505',
              '•  Nuestra dirección de correo electrónico de contacto:  hi@reboot.academy ',
              '•  Nuestra página web: reboot.academy',
              '•  Para su confianza y seguridad, le informamos que somos una entidad inscrita en el Registro Mercantil de Las Palmas de Gran Canaria el 1 de Octubre de 2019, Tomo 2226, Libro 0, Folio 80, Sección 8, Hoja GC 56076.',
              '•  Dirección de contacto de nuestro Delegado de Protección de Datos: ilopez@grupoaudidat.com',
              'Estamos a su disposición, no dude en contactar con nosotros.'
            ]
          },
          {
            title: '¿Para qué vamos a usar sus datos?',
            texts: [
              'Con carácter general, sus datos personales serán usados para poder relacionarnos con usted y poder prestarle nuestros servicios.',
              'Asimismo, también pueden ser usados para otras actividades, como enviarle publicidad o promocionar nuestras actividades, previo consentimiento por su parte.'
            ]
          },
          {
            title: '¿Por qué necesitamos usar sus datos?',
            texts: [
              'Sus datos personales son necesarios para poder relacionarnos con usted y poder prestarle nuestros servicios. En este sentido, pondremos a su disposición una serie de casillas que le permitirán decidir de manera clara y sencilla sobre el uso de su información personal.'
            ]
          },
          {
            title: '¿Quién va a conocer la información que le pedimos?',
            texts: [
              'Con carácter general, sólo el personal de nuestra entidad que esté debidamente autorizado podrá tener conocimiento de la información que le pedimos.',
              'De igual modo, podrán tener conocimiento de su información personal aquellas entidades que necesiten tener acceso a la misma para que podamos prestarle nuestros servicios. Así por ejemplo, nuestro banco conocerá sus datos si el pago de nuestros servicios se realiza mediante tarjeta o transferencia bancaria.',
              'Asimismo, tendrán conocimiento de su información aquellas entidades públicas o privadas a las cuales estemos obligados a facilitar sus datos personales con motivo del cumplimiento de alguna ley. Poniéndole un ejemplo, la Ley Tributaria obliga a facilitar a la Agencia Tributaria determinada información sobre operaciones económicas que superen una determinada cantidad.',
              'En el caso de que, al margen de los supuestos comentados, necesitemos dar a conocer su información personal a otras entidades, le solicitaremos previamente su permiso a través de opciones claras que le permitirán decidir a este respecto.'
            ]
          },
          {
            title: '¿Cómo vamos a proteger sus datos?',
            texts: [
              'Protegeremos sus datos con medidas de seguridad eficaces en función de los riesgos que conlleve el uso de su información.',
              'Para ello, nuestra entidad ha aprobado una Política de Protección de Datos y se realizan controles y auditorías anuales para verificar que sus datos personales están seguros en todo momento.'
            ]
          },
          {
            title: '¿Enviaremos sus datos a otros países?',
            texts: [
              'En el mundo hay países que son seguros para sus datos y otros que no lo son tanto. Así por ejemplo, la Unión Europea es un entorno seguro para sus datos. Nuestra política es no enviar su información personal a ningún país que no sea seguro desde el punto de vista de la protección de sus datos.',
              'En el caso de que, con motivo de prestarle el servicio, sea imprescindible enviar sus datos a un país que no sea tan seguro como España, siempre le solicitaremos previamente su permiso y aplicaremos medidas de seguridad eficaces que reduzcan los riesgos del envío de su información personal a otro país.'
            ]
          },
          {
            title: '¿Durante cuánto tiempo vamos a conservar sus datos?',
            texts: [
              'Conservaremos sus datos durante nuestra relación y mientras nos obliguen las leyes. Una vez finalizados los plazos legales aplicables, procederemos a eliminarlos de forma segura y respetuosa con el medio ambiente.'
            ]
          },
          {
            title: '¿Cuáles son sus derechos de protección de datos?',
            texts: [
              'En cualquier momento puede dirigirse a nosotros para saber qué información tenemos sobre usted, rectificarla si fuese incorrecta y eliminarla una vez finalizada nuestra relación, en el caso de que ello sea legalmente posible.',
              'También tiene derecho a solicitar el traspaso de su información a otra entidad. Este derecho se llama “portabilidad” y puede ser útil en determinadas situaciones.',
              'Para solicitar alguno de estos derechos, deberá realizar una solicitud escrita a nuestra dirección, junto con una fotocopia de su DNI, para poder identificarle.',
              'Para saber más sobre sus derechos de protección de datos, puede consultar la página web de la Agencia Española de Protección de Datos (www.aepd.es).'
            ]
          },
          {
            title: '¿Puede retirar su consentimiento si cambia de opinión en un momento posterior?',
            texts: [
              'Usted puede retirar su consentimiento si cambia de opinión sobre el uso de sus datos en cualquier momento.',
              'Así por ejemplo, si usted en su día estuvo interesado/a en recibir publicidad de nuestros productos o servicios, pero ya no desea recibir más publicidad, puede hacérnoslo constar a través del formulario de oposición al tratamiento disponible en los mails que reciba.'
            ]
          },
          {
            title: 'En caso de que entienda que sus derechos han sido desatendidos, ¿dónde puede formular una reclamación?',
            texts: [
              'En caso de que entienda que sus derechos han sido desatendidos por nuestra entidad, puede formular una reclamación en la Agencia Española de Protección de Datos, a través de alguno de los medios siguientes:',
              '- Sede electrónica: www.aepd.es',
              '- Dirección postal: Agencia Española de Protección de Datos C/ Jorge Juan, 6, 28001-Madrid',
              '- Vía telefónica: Telf. 901 100 099 – Telf. 91 266 35 17',
              'Formular una reclamación en la Agencia Española de Protección de Datos no conlleva ningún coste y no es necesaria la asistencia de abogado ni procurador.'
            ]
          },
          {
            title: '¿Elaboraremos perfiles sobre usted?',
            texts: [
              'Nuestra política es no elaborar perfiles sobre los usuarios de nuestros servicios.',
              'No obstante, pueden existir situaciones en las que, con fines de prestación del servicio, comerciales o de otro tipo, necesitemos elaborar perfiles de información sobre usted. Un ejemplo pudiera ser la utilización de su historial de compras o servicios para poder ofrecerle productos o servicios adaptados a sus gustos o necesidades.',
              'En tal caso, aplicaremos medidas de seguridad eficaces que protejan su información en todo momento de personas no autorizadas que pretendan utilizarla en su propio beneficio.'
            ]
          },
          {
            title: '¿Usaremos sus datos para otros fines?',
            texts: [
              'Nuestra política es no usar sus datos para otras finalidades distintas a las que le hemos explicado. Si, no obstante, necesitásemos usar sus datos para actividades distintas, siempre le solicitaremos previamente su permiso a través de opciones claras que le permitirán decidir al respecto.'
            ]
          }
        ]
      }
    }
  },
  testimonials: [
    {
      name: 'Rafael Toledo',
      testimony: 'Reboot ha supuesto para mí un aprendizaje acelerado no sólo a nivel técnico sino también a nivel personal. Nunca había visto nada sobre programación, y al principio me parecía un reto enorme. Lo cierto es que con la ayuda y el apoyo de todos los profesores y compañeros he tenido una experiencia buenísima. Ahora me veo preparado para afrontar nuevos retos a nivel profesional.',
      position: 'Desarrollador Web Full Stack',
      photo: 'testimonials/rafa.png'
    },
    {
      name: 'Sara Cruz',
      testimony: 'Venía del mundo audiovisual y no tenía conocimientos previos en programación cuando empecé en Reboot. Es una experiencia enriquecedora que volvería a repetir. Los profesores son muy cercanos y se nota que tienen mucha experiencia. Adquirir el hábito de aprender mediante la práctica es lo mejor que me llevo a parte de todo el conocimiento en poco tiempo. ¡Gracias a Reboot y a todo su equipo!',
      position: 'Desarrolladora Web Full Stack @ Secret Source',
      photo: 'testimonials/sara.jpg',
      home: true
    },
    {
      name: 'Patricia Santana',
      testimony: 'Reboot me ha permitido reciclarme de una forma muy rápida y eficiente en las tecnologías más demandadas en la actualidad, dentro del mercado del desarrollo web. Poder reciclarme al mismo nivel por mi cuenta hubiera supuesto para mí una inversión de tiempo y energía que es muy difícil de encontrar al final de una jornada laboral habitual. ¡Estoy encantada!',
      position: 'Desarrolladora Web Full Stack',
      photo: 'testimonials/patri.jpg'
    },
    {
      name: 'David Cabello',
      testimony: 'Mi paso por Reboot supuso un cambio sustancial en mi vida. Acompañado por un equipo apasionado por la tecnología y la enseñanza, descubrí el mundo de la programación que pasó a convertirse mi hobby y profesión a la vez.',
      position: 'Desarrollador Web Full Stack @ Inditex',
      photo: 'testimonials/david.jpg',
      home: true
    },
    {
      name: 'Vero García',
      testimony: 'Sin duda de las mejores experiencias de mi vida. En sólo tres meses no sólo aprendí programación, sino que también crecí como persona, convirtiéndome en una desarrolladora Full-Stack preparada para el mundo real. ¡Gracias por darme esta oportunidad!',
      position: 'Desarrolladora Web Full Stack',
      photo: 'testimonials/vero.jpg'
    },
    {
      name: 'Bruno Aggierni',
      testimony: 'Luego de haber estado los últimos 9 años conociendo los diferentes continentes que nos ofrece el planeta, he decido que siempre voy a querer hacerlo. Pero no sin antes, apostar por un mundo al que siempre quise entrar y nunca lo hice por miedos al fracaso. Un mundo que te abre las puertas al constante aprendizaje y libertad de movimiento. El mundo de la programación. He afrontado miles de retos a lo largo de mis viajes. Pero este, sin duda, es el más desafiante y emocionante a la vez. Y lo más divertido, es que es un viaje que no tiene fin. ',
      position: 'Desarrollador Web Full Stack',
      photo: 'testimonials/bruno.jpeg',
      home: true
    }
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
      datosSeguros: 'Tus datos seguros',
      terms: 'Términos y Condiciones',
      privacy: 'Politica de Privacidad'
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
  team: {
    heading: {
      titleBlue: 'Equipo',
      titleWhite: 'Reboot',
      desc: 'En  Reboot Academy contamos con un equipo de profesionales con una En  Reboot Academy, contamos con un equipo de profesionales altamente capacitados que están comprometidos en brindar la mejor experiencia de aprendizaje a nuestros estudiantes. Comparten la pasión de ayudar a los Rebooters a conseguir sus metas, dentro y fuera del aula, para alcanzar su máximo potencial en el mundo de la tecnología.',
      imgSrcArr: [
        'reboot3.jpeg',
        'reboot4.jpeg',
        'reboot5.jpeg'
      ]
    },
    members: [
      {
        name: 'Romina Ojeda',
        position: 'Co-Fundadora y Directora',
        img: '/team/romi2.jpeg',
        info: [
          'Tras 12 años de experiencia en el mundo del marketing y ventas, ha sido gestora de grandes cuentas, consultora, formadora de equipos, emprendedora y ha participado en multitud de lanzamientos para productos y servicios médicos y tecnológicos.',
          'Asimismo, es mentora en Inspira STEAM Canarias, un programa en el que los estudiantes reciben 6 sesiones de acompañamiento por mentoras que tienen profesiones STEAM(Science, Tecnology, Engineer, Arts o Math), con el objetivo de crear un espacio de reflexión y acompañamiento para alentar a los chicos y chicas a estudiar la profesión que les apasione con independencia de los sesgo de género o estereotipos.',
          'Como directora creativa y amante de las soluciones innovadoras, tiene como objetivo llegar al corazón de todos aquellos que quieran "reiniciar su vida" y comenzar un feliz y exitoso camino en el mundo tecnológico.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/romina-brillpharma.jpg',
            name: 'brillpharma'
          },
          {
            logo: '/team/logos/romina-cofares.jpg',
            name: 'cofares'
          },
          {
            logo: '/team/logos/romina-enformate.png',
            name: 'enformate'
          },
          {
            logo: '/team/logos/romina-madaus.png',
            name: 'madaus'
          },
          {
            logo: '/team/logos/romina-menarini.png',
            name: 'menarini'
          }
        ],
        tags: ['management', 'founder', 'marketing & admissions'],
        linkedinUrl: 'https://www.linkedin.com/in/romina-ojeda-brito/'
      },
      {
        name: 'Fer Martín',
        position: 'Fundador y Director',
        clases: 'Desarrollo web',
        img: '/team/fer.png',
        summary: 'Emprendedor y tecnólogo con más de 20 años de experiencia en todo el mundo. Ha desempeñado roles como CTO, Development Lead, Project Manager, Product Manager para organizaciones como PCCW Solutions, Citibank, General Assembly, EMC, NTT Research Labs y Telefónica I + D.',
        info: [
          'Emprendedor y tecnólogo con más de 20 años de experiencia en lugares como Europa, Singapur, Japón y Hong Kong. Ha desempeñado roles como CTO, Development Lead, Project Manager, Product Manager o Consultor de Innovación para organizaciones como PCCW Solutions, Citibank, General Assembly, EMC, NTT Research Labs y Telefónica I + D.',
          'Elegido presidente de la Confederación Española de Junior Empresas, ha participado en la creación y el desarrollo exitoso de múltiples startups de Internet, móviles y de e-commerce.',
          'Premiado con distintas becas (Unión Europea, Ministerio de Industria de Japón). Ingeniero en Informática y Máster en Gestión del Conocimiento e Inteligencia de Negocios.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/fer-ironhack.png',
            name: 'ironhack'
          },
          {
            logo: '/team/logos/fer-conector.png',
            name: 'conector'
          },
          {
            logo: '/team/logos/fer-citi.png',
            name: 'city'
          },
          {
            logo: '/team/logos/fer-EMC.jpeg',
            name: 'emc'
          },
          {
            logo: '/team/logos/fer-habbitzz.jpg',
            name: 'habbitzz'
          },
          {
            logo: '/team/logos/fer-ga.jpeg',
            name: 'ga'
          },
          {
            logo: '/team/logos/fer-ntt.png',
            name: 'ntt'
          },
          {
            logo: '/team/logos/fer-telefonica.jpeg',
            name: 'telefonica'
          },
          {
            logo: '/team/logos/fer-habbitzz.jpg',
            name: 'habbitzz'
          }
        ],
        tags: ['instructor', 'tech', 'founder', 'management'],
        linkedinUrl: 'https://www.linkedin.com/in/fermartin/',
        courses: {
          'full-stack': true,
          'full-stack-mobile': true
        }
      },
      {
        name: 'Álvaro García',
        position: 'Profesor De Tech',
        clases: 'Desarrollo web',
        img: '/team/alvaro.jpeg',
        summary: 'Ingeniero Técnico en Informática de Sistemas. Consultor en diferentes agencias boutique participando en proyectos de desarrollo con tecnologías LAMP, MERN y MEVN. Experiencia como asesor tecnológico freelance de multiples empresas.',
        info: [
          'Álvaro es Ingeniero Técnico en Informática de Sistemas. Consultor en diferentes agencias boutique participando en proyectos de desarrollo corporativo con tecnologías LAMP. Experiencia como asesor tecnológico freelance de multiples empresas.',
          'Durante diez años fue responsable del departamento de informática de The British School of Gran Canaria. Responsable de infraestructura de telecomunicaciones, Learning Management Systems, desarrollo web, etc.',
          'Experiencia en varias tecnologías como Joomla, JavaScript, Node, Vue, Google API, etc. Siempre en constante aprendizaje, y firme defensor de la educación como herramienta para mejorar el mundo.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/alvaro-bsgc.png',
            name: 'bsgc'
          },
          {
            logo: '/team/logos/alvaro-icc.jpeg',
            name: 'icc'
          }
        ],
        tags: ['instructor', 'tech'],
        linkedinUrl: 'https://www.linkedin.com/in/alvaro-garc%C3%ADa-fern%C3%A1ndez-94837710/',
        courses: {
          'full-stack': true,
          'full-stack-mobile': true
        }
      },
      {
        name: 'Juan Antonio León',
        position: 'Profesor De Tech',
        clases: 'Desarrollo web',
        img: '/team/juanantonio.jpg',
        summary: 'Después de trabajar en el sector eléctrico decidió afrontar un nuevo reto y reorientar su carrera hacia el mundo de la programación. Ahora es desarrollador Full Stack, con conocimientos de tecnologías como Node, MongoDB, MySQL, Vue, React, etc.',
        info: [
          'Después de 4 años trabajando en el sector eléctrico, decidió afrontar un nuevo reto y reorientar su carrera hacia el mundo de la programación.',
          'Ahora es desarrollador Full Stack, con conocimientos de tecnologías como Node, Vue, MongoDB, etc.',
          'Su capacidad de adaptación y fascinación por este sector le llevan no solo a estar en constante búsqueda de nuevos conocimientos,sino también a transmitir lo que ha aprendido a otros que quieran dar el mismo salto que él.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/juanantonio-ip.jpg',
            name: 'IP'
          },
          {
            logo: '/team/logos/juanantonio-moellercanarias.jpg',
            name: 'Moeller Canarias'
          }
        ],
        tags: ['instructor', 'tech'],
        linkedinUrl: 'https://www.linkedin.com/in/juan-antonio-leon-ojeda/',
        courses: {
          'full-stack': true,
          'full-stack-mobile': true
        }
      },
      {
        name: 'Iratze Eizaguirre',
        position: 'Profesora De Tech',
        img: '/team/iratze.jpg',
        summary: 'Habiendo dedicado prácticamente toda su vida a la enseñanza, siempre tuvo muy clara la importancia del aprendizaje continuo y la capacidad de adaptación en un mundo tan cambiante. Considera fundamental el desarrollo del espíritu crítico y el autoaprendizaje.',
        info: [
          'Habiendo dedicado prácticamente toda su vida a la enseñanza, siempre tuvo muy clara la importancia del aprendizaje continuo y la capacidad de adaptación en un mundo tan cambiante. Considera fundamental el desarrollo del espíritu crítico y el autoaprendizaje.',
          'Su capacidad de análisis y razonamiento lógico junto con el afán de superación y su gusto por la enseñanza constituyen los pilares que le han permitido abrirse paso hasta aquí y ayudar a otros Rebooters a iniciar su propio camino.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/ira-complutense.jpg',
            name: 'universidad complutense'
          }
        ],
        tags: ['instructor', 'tech'],
        linkedinUrl: 'https://www.linkedin.com/in/iratze-eizaguirre/',
        courses: {
          'full-stack': true,
          'full-stack-mobile': true
        }
      },
      {
        name: 'Yeray Peñate',
        position: 'Profesor De Tech',
        img: '/team/yeray.jpg',
        summary: 'Con más de 20 años de experiencia administrando redes y sistemas informáticos decide reorientar su carrera profesional y centrarse en el área de la programación web con tecnologías como React, Vue, Node, Mongo, SQL, JavaScript, PHP, entre otras.',
        info: [
          'Con más de 20 años de experiencia administrando redes y sistemas informáticos decide reorientar su carrera profesional y centrarse en el área de la programación web con tecnologías como React, Vue, Node, Mongo, SQL, JavaScript, PHP, entre otras.',
          'Apasionado de las tecnologías está en constante evolución tratando de mejorar y aprender nuevas tecnologías para seguir creciendo.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/yeray-ministeriodefensa.jpg',
            name: 'minnisterio de defensa'
          }
        ],
        tags: ['instructor', 'tech'],
        linkedinUrl: 'https://www.linkedin.com/in/yeraype%C3%B1ate/',
        courses: {
          'full-stack': true,
          'full-stack-mobile': true
        }
      },
      {
        name: 'Maica Amador',
        position: 'Marketing Manager',
        img: '/team/maica.jpg',
        summary: 'Diseñadora y mercadóloga digital con experiencia en el sector de la educación, moda e investigación. Como diseñadora ha realizado varios proyectos de rebranding, branding, diseño web (Wordpress), diseño corporativo y contenido para redes sociales. Asimismo, ha conseguido aumentar el beneficio neto de las campañas en las que ha participado creando y desarrollando estrategias publicitarias y marketing.',
        info: [
          'Diseñadora y mercadóloga digital con experiencia en el sector de la educación, moda e investigación. Como diseñadora ha realizado varios proyectos de rebranding, branding, diseño web (Wordpress), diseño corporativo y contenido para redes sociales. Asimismo, ha conseguido aumentar el beneficio neto de las campañas en las que ha participado creando y desarrollando estrategias publicitarias y marketing.',
          'Premiada por su colaboración en el proyecto Innovación Abierta 2017 organizado por Instituto Tecnológico de Canarias y la Universidad de Las Palmas de Gran Canaria. Su proyecto final de carrera, Trabajo Fin de Grado, fue seleccionado en la cuarta edición de Boxlab',
          'Diseño de Moda, Posgrado en Gerencia del Comercio Urbano, Especialista en Transformación Digital, Máster en Marketing & Comercio Internacional y Doctoranda en Marketing de Videojuegos & Moda.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/maica-ceperic.jpg',
            name: 'ceperic'
          },
          {
            logo: '/team/logos/maica-ulpgc.jpg',
            name: 'ulpgc'
          }
        ],
        tags: ['marketing & admissions'],
        linkedinUrl: 'https://www.linkedin.com/in/maica-a-57a041186/'
      },
      {
        name: 'Rut Sananes',
        position: 'Hiring Manager',
        img: '/team/rut.jpg',
        summary: 'Con más de 8 años en el sector del marketing y las ventas, Rut es encargada de las campañas de publicidad en redes sociales, producción de eventos internos y externos, y todo lo relacionado a la empleabilidad en Reboot Academy (Reboot Talent). Ella es la encargada del contacto con las empresas de cara a insertar a los alumnos en puestos laborales adecuados al perfil demandado, tras terminar el bootcamp.',
        info: [
          'Con más de 8 años en el sector del marketing y las ventas, Rut es encargada de las campañas de publicidad en redes sociales, producción de eventos internos y externos, y todo lo relacionado a la empleabilidad en Reboot Academy (Reboot Talent). Ella es la encargada del contacto con las empresas de cara a insertar a los alumnos en puestos laborales adecuados al perfil demandado, tras terminar el bootcamp',
          'écnico Superior de Social Media and C.M, Administración y Dirección de Empresas y Posgrado de Marketing for Events, Hospitality and Tourism. Creatividad, organización, rapidez, dotes comerciales.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/rut-curcuma.jpg',
            name: 'curcuma'
          },
          {
            logo: '/team/logos/rut-universitybirmingham.jpg',
            name: 'university college birmingham'
          },
          {
            logo: '/team/logos/rut-laspalmas.jpg',
            name: 'las palmas'
          },
          {
            logo: '/team/logos/rut-brotheradschool.jpg',
            name: 'brother ad school'
          }
        ],
        tags: ['marketing & admissions'],
        linkedinUrl: 'https://www.linkedin.com/in/rutsananeszrihen/'
      },
      {
        name: 'Ale Cabrera',
        position: 'Profesor de Negocio',
        img: '/team/ale.png',
        summary: 'Ale es Consultor Transformador de Negocio en Cabrera Management Consultants, experto en Transformación Ágil, Aceleración de Ventas y Nuevos entornos de Trabajo. Ha trabajado y dirigido equipos de venta para grandes empresas como Google o Microsoft.',
        info: [
          "Desde hace unos años y hasta hoy, Ale es Consultor Transformador de Negocio en Cabrera Management Consultants, experto en Transformación Ágil, Aceleración de Ventas y Nuevos entornos de Trabajo. Comenzó su carrera profesional en una startup de software en Berlín. Más tarde se unió a la 'Academia de Ventas' de Cisco Systems en Amsterdam. Cuando Webex fue comprada por Cisco en 2007, profundizó en la importancia del Software como Modelo de Servicio y comenzó su andadura en Google, en Madrid, para vender las soluciones de Google Cloud. Más adelante, Ale desarrolló las ventas de Google Apps en distribuidores de gran escala en Dublín. A la misma vez formó parte del programa de Marketing Digital de Google en la Universidad de Duke. Además, ha sido director de un extenso equipo de especialistas en ventas y consultores técnicos en Microsoft, responsables de la creación de soluciones digitales y mejores prácticas de adopción en torno a la colaboración, la movilidad y la seguridad cibernética."
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/alecabrera-google.png',
            name: 'google'
          },
          {
            logo: '/team/logos/alecabrera-microsoft.png',
            name: 'microsoft'
          },
          {
            logo: '/team/logos/alecabrera-cisco.png',
            name: 'cisco'
          },
          {
            logo: '/team/logos/alecabrera-duke.jpeg',
            name: 'duke'
          },
          {
            logo: '/team/logos/alecabrera-esade.jpeg',
            name: 'esade'
          },
          {
            logo: '/team/logos/alecabrera-sun.png',
            name: 'sun'
          },
          {
            logo: '/team/logos/alecabrera-windelivery.jpg',
            name: 'windelivery'
          },
          {
            logo: '/team/logos/alecabrera-cabreramc.jpg',
            name: 'cabreramc'
          }
        ],
        tags: ['instructor'],
        linkedinUrl: 'https://www.linkedin.com/in/cabreraale/',
        courses: {
          'full-stack': true
        }
      },
      {
        name: 'Silvia Langa',
        position: 'Profesora de Diseño UX/UI',
        img: '/team/silvia.jpg',
        summary: 'Líder de proyectos desde el concepto hasta la producción, coordinadora de equipos con distintos perfiles. Primeramente dedicada a la producción de diseño, UX & UI y diseño de marca.',
        info: [
          'Líder de proyectos desde el concepto hasta la producción, coordinadora de equipos con distintos perfiles. Primeramente dedicada a la producción de diseño, UX & UI y diseño de marca.',
          'Jefa de Diseño en Innocells, Venture Builder del Banco Sabadell y desarrolló Nomo Banking. Durante su carrera, ha creado trabajos relevantes para marcas globales como IDEO, H&M, Designit UK, Banco Sabadell, Cynergy Connect, SCPF, Mr John Sample, 080 Fashion Week Bcn, Gencat, Loctite, Privalia y Vente Privée.',
          'Ha sido líder de proyectos desde el concepto hasta la producción, coordinadora de equipos con distintos perfiles. Primeramente dedicada a la producción de diseño, UX & UI y diseño de marca.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/silvia-slv.png',
            name: 'slv'
          },
          {
            logo: '/team/logos/silvia-guindastudio.png',
            name: 'guindastudio'
          },
          {
            logo: '/team/logos/silvia-nomo.png',
            name: 'nomo'
          },
          {
            logo: '/team/logos/silvia-innocells.png',
            name: 'innocells'
          },
          {
            logo: '/team/logos/silvia-thewallery.png',
            name: 'thewallery'
          },
          {
            logo: '/team/logos/silvia-privalia.png',
            name: 'privalia'
          },
          {
            logo: '/team/logos/silvia-tedxyouth.png',
            name: 'tedxyouth'
          },
          {
            logo: '/team/logos/silvia-elisava.png',
            name: 'elisava'
          }
        ],
        tags: ['instructor'],
        linkedinUrl: 'https://www.linkedin.com/in/silvialanga/',
        courses: {
          'full-stack': true,
          'digital-product-design': true
        }
      },
      {
        name: 'Arantza Montero',
        position: 'Profesora de Diseño UX/UI',
        img: '/team/arantza.jpeg',
        summary: 'Gracias a sus años de experiencia, ha conseguido trabajar en diferentes áreas como banca, cultura, salud, automoción y más con diferentes marcas, incluyendo: La Caixa, Banc Sabadell, MNAC, OSHA & CEDEFOP (Por la Comisión Europea), Novartis, Moventia, Privalia, Decathlon, Sanytol y muchos más.',
        info: [
          'Gracias a sus años de experiencia, ha conseguido trabajar en diferentes áreas como banca, cultura, salud, automoción y más con diferentes marcas, incluyendo: La Caixa, Banc Sabadell, MNAC, OSHA & CEDEFOP (Por la Comisión Europea), Novartis, Moventia, Privalia, Decathlon, Sanytol y muchos más.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          }, {
            logo: '/team/logos/arantza-mitto.jpg',
            name: 'mitto'
          },
          {
            logo: '/team/logos/arantza-guindastudio.jpg',
            name: 'guindastudio'
          },
          {
            logo: '/team/logos/arantza-innocells.jpg',
            name: 'innocells'
          },
          {
            logo: '/team/logos/arantza-privalia.jpg',
            name: 'privalia'
          },
          {
            logo: '/team/logos/arantza-eunoia.jpg',
            name: 'eunoia'
          },
          {
            logo: '/team/logos/arantza-kingeclient.jpg',
            name: 'kingeclient'
          }
        ],
        tags: ['instructor'],
        linkedinUrl: 'https://www.linkedin.com/in/arantza-montero/',
        courses: {
          'digital-product-design': true
        }
      },
      {
        name: 'Ivan Bruque',
        position: 'Profesor de Diseño UX/UI',
        img: '/team/ivan.jpeg',
        summary: 'Posee una sólida formación tecnológica, centrada en crear y ofrecer grandes productos y experiencias a los clientes de forma ágil. Actualmente, es jefe de tecnología en Nomo Bank, Iván tiene una larga trayectoria liderando equipos en empresas como Mitto, Innocells, Billy Mobile, TedX o UPC.',
        info: [
          'Posee una sólida formación tecnológica, centrada en crear y ofrecer grandes productos y experiencias a los clientes de forma ágil. Actualmente, es jefe de tecnología en Nomo Bank, Iván tiene una larga trayectoria liderando equipos en empresas como Mitto, Innocells, Billy Mobile, TedX o UPC.',
          'Especializado en Figma, Mixpanel, Google Analytics, Metabase o Tableau, y en lenguajes de programación, como Node.js, Java, React, React Native or SQL, entre otros.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/ivan-mitto.jpg',
            name: 'mitto'
          },
          {
            logo: '/team/logos/ivan-innocells.jpg',
            name: 'innocells'
          },
          {
            logo: '/team/logos/ivan-telenom.jpg',
            name: 'telenom'
          },
          {
            logo: '/team/logos/ivan-billy.jpg',
            name: 'billy'
          },
          {
            logo: '/team/logos/ivan-tedxyouth.jpg',
            name: 'tedxyouth'
          }
        ],
        tags: ['instructor'],
        linkedinUrl: 'https://www.linkedin.com/in/ibruque/',
        courses: {
          'digital-product-design': true
        }
      },
      {
        name: 'Antonio Guadalupi',
        position: 'Profesor de Marketing',
        img: '/team/antonio.png',
        summary: 'Con más de 10 años de experiencia en Marketing, Estrategia y Negocios Digitales, es el fundador de Markitella, una empresa de consultoría en estrategia de marketing digital. Antonio ha ayudado a organizar las acciones de marketing en compañías como AXA y Kraft Foods.',
        info: [
          'Con más de 10 años de experiencia en Marketing, Estrategia y Negocios Digitales trabajando para Multinacionales, es el fundador de Markitella, una empresa de consultoría de marketing centrada en la estrategia, la planificación y el marketing digital para ayudar a organizaciones a crear y desarrollar su estrategia de marketing digital. Antes de Markitella, Antonio trabajó para compañías multinacionales como AXA y Kraft Foods, ayudando a organizar su estrategia y acciones de marketing. Además, es miembro de la organización del Nomad City.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/antonio-markitella.png',
            name: 'markitella'
          },
          {
            logo: '/team/logos/antonio-automatiking.jpg',
            name: 'automatiking'
          },
          {
            logo: '/team/logos/antonio-axa.png',
            name: 'axa'
          },
          {
            logo: '/team/logos/antonio-kraft.png',
            name: 'kraft'
          },
          {
            logo: '/team/logos/antonio-citi.jpg',
            name: 'citi'
          },
          {
            logo: '/team/logos/antonio-astra.jpg',
            name: 'astra'
          },
          {
            logo: '/team/logos/antonio-nomadcity.png',
            name: 'nomadcity'
          }
        ],
        tags: ['instructor'],
        linkedinUrl: 'https://www.linkedin.com/in/antonio-guadalupi/',
        courses: {
          'full-stack': true
        }
      },
      {
        name: 'Fermín Monzón',
        position: 'Confundador y Profesor de Negocio',
        img: '/team/fermin.png',
        summary: 'Ingeniero industrial especializado en Marketing y Management, complementó su formación con habilidades de Lean Startup y Machine Learning en el MIT. Durante sus 13 años en el Grupo Domingo Alonso lideró diferentes proyectos digitales de innovación.',
        info: [
          "Como ingeniero industrial especializado en Marketing y Management, complementó su formación con habilidades de emprendedor Lean Startup y Machine Learning en bootcamps impartidos por el Massachusets Institute of Technology. Durante sus 13 años en el Grupo Domingo Alonso dirigió diferentes áreas hasta su responsabilidad en la nueva “Digital Transformation Office”, donde lideró innovadores proyectos 'digitales': Digital Showrooms, Ecommerce platforms, Smart Mobility… empleando metodologías ágiles de diseño y desarrollo."
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/fermin-domingoalonso.png',
            name: 'domingoalonso'
          },
          {
            logo: '/team/logos/fermin-mit.png',
            name: 'mit'
          },
          {
            logo: '/team/logos/fermin-alisio.png',
            name: 'alisio'
          },
          {
            logo: '/team/logos/fermin-evm.jpg',
            name: 'evm'
          },
          {
            logo: '/team/logos/fermin-idda.jpg',
            name: 'idda'
          }
        ],
        tags: ['instructor', 'founder'],
        linkedinUrl: 'https://www.linkedin.com/in/ferminmonzon/'
      },
      {
        name: 'Nisa Santana',
        position: 'Responsable RRHH y Administración',
        img: '/team/nisa.jpg',
        info: [
          'Posee una amplia experiencia en la implementación y supervisión de políticas y procedimientos de recursos humanos: selección y reclutamiento de personal, relaciones laborales, capacitación y desarrollo, entre otros.',
          'Asimismo, tiene conocimientos especializados en el área contable y financiera(impuestos, auditorías, contabilidad de costos, etcétera).Gracias a su perfil profesional, puede coordinar ambas áreas para garantizar una gestión integral y eficiente de los recursos de la empresa. ',
          'Comunicación efectiva, habilidad para trabajar con números y sistemas financieros y muy buena organización. '
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/nisa-concilium.jpg',
            name: 'concilium'
          },
          {
            logo: '/team/logos/nisa-hecansa.png',
            name: 'hecansa'
          }
        ],
        tags: ['marketing & admissions'],
        linkedinUrl: 'https://www.linkedin.com/in/nisa-santana-socorro-1365101b0/'
      },

      {
        name: 'Bentagai Umpiérrez',
        position: 'Profesor de Diseño UX/UI',
        img: '/team/bentagai.png',
        summary: 'Diseñador UX/UI con más de XX año de experiencia. Enfocado en proyectos de desarrollo web y diseño digital. Actualmente desarrolla su actividad profesional como cofundador de Bipolab, un estudio de diseño de producto digital y desarrollo web Full Stack.',
        info: [
          'Diseñador UX/UI con más de XX año de experiencia. Enfocado en proyectos de desarrollo web y diseño digital. Actualmente desarrolla su actividad profesional como cofundador de Bipolab, un estudio de diseño de producto digital y desarrollo web Full Stack.',
          'Enfocado en proyectos de desarrollo web y diseño digital, usa el lenguaje computacional para explorar la combinación entre tecnología y comunicación visual, con el objetivo de crear experiencias digitales cautivadoras, marcas y productos accesibles centrados en las personas.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/bentagai-bioderma.png',
            name: 'bioderma'
          },
          {
            logo: '/team/logos/bentagai-dbarcelona.png',
            name: 'diputación barcelona'
          },
          {
            logo: '/team/logos/bentagai-fjb.png',
            name: 'fundacion jaume bofill'
          },
          {
            logo: '/team/logos/bentagai-labasad.png',
            name: 'labasad'
          },
          {
            logo: '/team/logos/bentagai-pajara.png',
            name: 'pajara'
          },
          {
            logo: '/team/logos/bentagai-uterque.png',
            name: 'uterqüe'
          }
        ],
        tags: ['instructor'],
        linkedinUrl: 'https://www.linkedin.com/in/bentagai/',
        courses: {
          'full-stack': true
        }
      },

      {
        name: 'Alfonso García',
        position: 'Profesor De Tech',
        clases: 'Desarrollo Web',
        img: '/team/fon.jpg',
        summary: 'Desarrollador web con más de 20 años de experiencia a sus espaldas. CEO y co-fundador de Sirokko Open Source Solutions, una empresa de desarrollo de softwareen la que se manejan tecnologías tan dispares como Ruby on Rails, Laravel, NodeJS, Angular, Ionic, Vue o Flutter.',
        info: [
          'Desarrollador web con casi 20 años de experiencia a sus espaldas, es CEO y co-fundador de Sirokko Open Source Solutions, una pequeña empresa de desarrollo de software, en la que se manejan tecnologías tan dispares como Ruby on Rails, Laravel, NodeJS, Angular, Ionic, Vue o Flutter. Durante este tiempo ha liderado y desarrollado más de 100 proyectos de diversas casuísticas y diversos sectores.',
          'Entre sus clientes destacan empresas como Lopesan, Pronatec, CIB o Ardent, el Ministerio de Turismo de Ecuador, PROEXCA, la ULPGC o colegios profesionales como el Colegio Oficial de Arquirectos de Gran Canaria y el Colegio Oficial de Veterinarios de Las Palmas. Actualmente, centra su trabajo en enseñar e introducir a los nuevos desarrolladores en el mundo real del desarrollador.',
          'Enamorado de su trabajo y siempre atento a la novedad del sector, nunca para de aprender para enseñar a otros.'
        ],
        imgList: [
          {
            logo: '/team/logos/all-reboot.png',
            name: 'reboot'
          },
          {
            logo: '/team/logos/foncho-sirokko.png',
            name: 'sirokko'
          },
          {
            logo: '/team/logos/foncho-ceje.png',
            name: 'ceje'
          },
          {
            logo: '/team/logos/foncho-excelencia.png',
            name: 'excelencia'
          },
          {
            logo: '/team/logos/foncho-ulpgc.png',
            name: 'ulpgc'
          }
        ],
        tags: ['instructor'],
        linkedinUrl: 'https://www.linkedin.com/in/foncho/',
        courses: {
          'full-stack': true
        }
      }
    ]
  },
  faqs: [
    {
      title: '¿Por qué elegir Reboot Academy?',
      text: [
        'Sé parte de la revolución tecnológica, aprenderás lo que realmente importa sin necesidad de conocimientos previos.',
        'Todos nuestros instructores tienen una extensa experiencia internacional en los contenidos que enseñamos en Reboot Academy. Comparten la pasión de ayudar a los estudiantes a conseguir sus metas, dentro y fuera del aula. Además, para cada tipo de curso contamos con ponentes expertos invitados que imparten masterclases, lo cual genera un contenido aún más completo, con ejemplo de casos reales y muy útiles para cada materia. Además, en Reboot Academy no solo impartimos los horarios de clase con los profesores conectados en directo, sino también horarios para tutorías personalizadas para que nuestros alumnos saquen el mayor partido al curso.'
      ],
      pageBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Recibo un certificado al finalizar mis estudios?',
      text: [
        'Nuestra filosofía es muy práctica, literalmente: creemos que el valor está en lo que eres capaz de hacer y no lo que ponga en un papel. Entonces, daremos muchísima importancia a que al final del bootcamp tengas un portfolio de proyectos profesional a la altura de lo que las empresas del sector demandan. Igualmente, siempre damos un título que certifica que has cumplido con éxito los objetivos del bootcamp y que estás preparado para entrar al mercado laboral como desarrollador web Full-Stack. Este certificado podrás ponerlo en tu perfil de portales como LinkedIn, InfoJobs, etc.'
      ],
      pageBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cuántos alumnos hay por clase?',
      text: [
        'Apostamos por las clases con grupos reducidos de entre 6 y 12 personas, pues es muy importante dedicar tiempo individualizado y exclusivo a todos y cada uno de los alumnos. Esto es así, sobretodo, en la semana de proyectos, donde es clave la labor de coaching y orientación técnica por parte de los profesores para sacar adelante los trabajos de cada uno, pues van a formar parte de su portfolio final.'
      ],
      pageBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Qué diferencia hay entre bootcamps, powercamps y summercamps?',
      text: [
        'El bootcamp es un curso intensivo que te ayuda a formarte como profesional del desarrollo web con el objetivo claro de conseguir un empleo.',
        'Los powercamp son cursos cortos para adquirir nuevas habilidades muy demandadas hoy en día, como el powercamp de Growth Marketing, o para especializarse en materias más complejas dentro de un perfil determinado, como el powercamp de React Native.',
        'Los summercamp son cursos cortos de programación para jóvenes donde podrán aprender desde cero las bases de la programación y crear su propio videojuego.'
      ],
      pagePowercamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿En qué se diferencian los powercamps de los cursos que encuentro en el mercado?',
      text: [
        'A diferencia de los cursos convencionales, los powercaps estan basados en la metodología Bootcamp. Un novedoso metodo educativo americano que permite a los alumnos aprender de forma acelerada e intensiva, de forma totalmente práctica y utilizando metodologías ágiles. Los powercamps, al igual que los bootcamps, tienen un curriculum diseñado por ingeniería inversa, es decir, se crea a partir de las habilidades necesarias para trabajar en el mundo real y está constantemente actualizado al mercado.',
        'Todos nuestros instructores tienen una extensa experiencia internacional en los contenidos que enseñamos en Reboot Academy. Comparten la pasión de ayudar a los estudiantes a conseguir sus metas, dentro y fuera del aula. Ya solo con nuestro equipo interno el valor añadido del curso es enorme. Además, para cada tipología de curso contamos con ponentes invitados que imparten masterclasses, lo cual genera un contenido aún más completo, con ejemplo de casos reales y muy útiles para cada materia. Además, en Reboot Academy no solo impartimos los horarios de clase con los profesores conectados en directo, sino también horarios para tutorías personalizadas para que nuestros alumnos saquen el mayor partido al curso.'
      ],
      pagePowercamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿En qué idioma se imparten las clases?',
      text: [
        'La comunicación con los profesores de todos los powercamps es en español. Sin embargo, en los powercamp de especialización como el de React Native, como los lenguajes de programación son en inglés, los materiales utilizados durante todo el programa son en inglés. Es por ello que requerimos un mínimo de conocimientos del idioma al comenzar el proceso de admisiones.'
      ],
      pagePowercamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Qué material necesito para los cursos?',
      text: [
        'Necesitas tener tu propio ordenador. Después de los cursos queremos que todas las herramientas y proyectos que hayas creado te acompañen para siempre. Puedes trabajar con sistemas operativos de Mac, Windows y Linux, siempre que tengan  al menos 6 GB de memoria.'
      ],
      pagePowercamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cómo es el proceso de admisión?',
      text: [
        'Todos los programas deben comenzar con el envío de un formulario de solicitud. Tras revisarlo te convocamos para una entrevista personal y técnica. Si eres apto podrás realizar el depósito inicial y al momento recibirás el prework, para practicar unas 60h antes de comenzar el bootcamp. Así ya estarás list@ para empezar.'
      ],
      pageFaqsAdmissions: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cuánto dura el proceso de admisión y cuándo sabré la respuesta?',
      text: [
        'El proceso de solicitud puede durar una semana o más. Tras la entrevista, la mayoría de los candidatos reciben una respuesta dentro de los siguientes 5 días hábiles.'
      ],
      pageFaqsAdmissions: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Se requieren conocimientos previos para ser admitido?',
      text: [
        'Si bien un título en informática o experiencia en programación es realmente útil, no es necesario para nuestros programas. Los solicitantes sin experiencia previa a menudo han pasado un tiempo considerable aprendiendo por su cuenta, se han dado cuenta de que les encanta y están listos para llevar su aprendizaje al siguiente nivel con tutoría y orientación.',
        'Tengas o no experiencia en programación, prepárate para trabajar muy duro durante nuestros bootcamp, crecerás personalmente y profesionalmente.'
      ],
      pageFaqsAdmissions: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Necesito un portátil? ¿Qué material tengo que llevar a clase?',
      text: [
        'Sí. Necesitas traer tu propio ordenador portátil a la clase. Después de todo, serás un desarrollador, por lo que queremos que todas las herramientas y proyectos que hayas creado te acompañen después del bootcamp. Admitimos máquinas basadas en Mac, Windows y Linux, pero recomendamos al menos 6 GB de memoria. Necesitarás auriculares para acceder al contenido de video dentro de nuestra plataforma de aprendizaje. Nosotros proporcionamos todo lo que necesitarás: sillas cómodas, áreas de trabajo individuales y monitores externos, soportes y, por supuesto, café y fruta durante todo el programa.'
      ],
      pageFaqsAdmissions: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Aceptan alumnos que no sean de Canarias?',
      text: [
        '¡Por supuesto! No solo ofrecemos la modalidad Part Time en streaming. También contamos con partners que ofrecen co-livings con un sinfín de opciones de alojamiento en la isla si no eres residente aquí. Podrás elegir habitaciones individuales o compartidas con zonas comunes para vivir, convivir y trabajar. El valor añadido de este tipo de alojamientos es que todos los que se quedan son personas trabajadoras o emprendedoras con disposición a generar sinergias para sus proyectos y crear una red de contactos.'
      ],
      pageFaqsAdmissions: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Se imparten diferentes lenguajes de programación?',
      text: [
        'Sí, principalmente Java Script, HTML y CSS. Y por supuesto, dentro de cada una se imparten sus diferentes variantes. Por ejemplo, Node JS, Express JS, Mongoose, Vue JS, entre otras.'
      ],
      pageFaqsBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Si algún alumno se queda atrás es expulsado?',
      text: [
        'Hacemos todo lo posible para apoyar a los estudiantes que se están quedando atrás con ayuda adicional y tutorías para que estén al día. Queremos que todos los alumnos alcancen el éxito y trabajaremos muy duro para apoyarles a través del programa.'
      ],
      pageFaqsBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cuántos alumnos hay por clase?',
      text: [
        'Apostamos por las clases con grupos reducidos de entre 6 y 12 personas, pues es muy importante dedicar tiempo individualizado y exclusivo a todos y cada uno de los alumnos. Esto es así, sobretodo, en la semana de proyectos, donde es clave la labor de coaching y orientación técnica por parte de los profesores para sacar adelante los trabajos de cada uno, pues van a formar parte de su portfolio final.'
      ],
      pageFaqsBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿En qué idioma se imparten las clases?',
      text: [
        'Aunque las clases se adaptan a las necesidades de cada grupo de alumnos, los materiales utilizados durante todo el programa son 100% en inglés.'
      ],
      pageFaqsBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿En cuántos proyectos y ejercicios trabajaré durante el curso?',
      text: [
        'Esto variará según el programa. Pero como tenemos un plan de estudios basado en proyectos, ¡te garantizamos que comenzarás a codificar desde el primer día! A lo largo del bootcamp de codificación, desarrollarás más de 15 prácticas tecnológicas y 4 proyectos reales.'
      ],
      pageFaqsBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cuándo es la graduación?',
      text: [
        'El último día del bootcamp, llevaremos a cabo una ceremonia de graduación para todos los alumnos. Este evento está destinado a celebrar los logros, perseverancia y crecimiento profesional. Después de meses de codificación, es un soplo de aire fresco y el momento idóneo para dar el salto al mercado laboral, que es un nuevo desafío en sí mismo. El día de la graduación se llevará a cabo durante la última semana del bootcamp.',
        'Los alumnos tendrán la oportunidad de mostrar los proyectos que han construido desde cero durante el curso frente a sus compañeros de clase, amigos, familiares e invitados especiales como empresas reputadas en busca de talento.'
      ],
      pageFaqsBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Hay un examen final?',
      text: [
        'No. Lo que sí realizarás será un proyecto final que desarrollarás a lo largo de todo el bootcamp.'
      ],
      pageFaqsBootcamps: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Ofrecen opciones de financiación?',
      text: [
        'En Reboot Academy estamos comprometidos a ofrecer la mayor ayuda posible para que todos los candidatos puedan convertirse en alumnos de nuestros cursos. Nos hemos asociado con instituciones financieras de alto nivel para ofrecer a los candidatos calificados préstamos con tasas de interés muy bajas.'
      ],
      pageFaqsFinancing: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Ofrecen becas?',
      text: [
        'Sí. Reboot Academy cree que todo el mundo debe tener acceso a cursos del más alto nivel educativo en el planeta. Por eso ofrecemos becas generales de apoyo económico, y a veces, muchas empresas deciden invertir en la formación de Reboot Academy y ofrecemos becas especiales. ¡Infórmate de las becas que hay actualmente y hazte con la tuya!'
      ],
      pageFaqsFinancing: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Puedo solicitar más de una beca?',
      text: [
        'Sí puedes solicitar más de una beca, pero estas no serán acumulables. Debido a la financiación limitada en nuestro fondo de becas, los estudiantes están limitados a una beca por persona.'
      ],
      pageFaqsFinancing: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cuándo es el plazo de presentación de becas?',
      text: [
        'Debido a la alta demanda y la financiación limitada, alentamos a los estudiantes a solicitar sus becas lo antes posible.'
      ],
      pageFaqsFinancing: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: 'Si me otorgan una beca, ¿cómo la recibiré?',
      text: [
        'Nuestro departamento de contabilidad deducirá directamente su beca del pago total de la matrícula.'
      ],
      pageFaqsFinancing: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cuándo debo pagar la matrícula?',
      text: [
        'Las cantidades y fechas de pago variarán según el programa. Ten en cuenta que para todos los bootcamps, el primer pago del depósito es lo que desbloquea el prework antes de comenzar el curso.'
      ],
      pageFaqsFinancing: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cómo crearé mi red de contactos profesional?',
      text: [
        'Tus objetivos son nuestros también. Es por eso por lo que hemos construido una red de empresas colaboradoras tanto locales como internacionales, así como seleccionadores técnicos, que se asegurarán de que recibas una gran variedad de oportunidades laborales al finalizar el curso.'
      ],
      pageFaqsCurriculum: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '13 o 20  semanas es muy poco tiempo, ¿cuánto aprenderé realmente?',
      text: [
        'Podemos decir que, al principio, casi todos nuestros alumnos dudan de lo que pueden lograr al final del programa. Sin embargo, a medida que avanza el bootcamp, nuestros estudiantes ganan confianza rápidamente a medida que se ven resolviendo problemas reales, creando aplicaciones web avanzadas y pensando como verdaderos desarrolladores de software.',
        'Si dedicas el tiempo, trabajas duro y estás absolutamente hambriento por aprender y desarrollarte personal y profesionalmente, te garantizamos que encontrarás el éxito dentro del bootcamp que elijas.'
      ],
      pageFaqsCurriculum: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Qué tipo de proyectos desarrollan los estudiantes?',
      text: [
        'Animamos a los alumnos a que presenten ideas de proyectos porque generalmente trabajan más duro en las cosas que les apasiona. Si no tienes una idea, no te preocupes. Te ayudaremos a decidir una.',
        'Cada proyecto se revisa para garantizar que no sea demasiado fácil ni demasiado difícil, y que refleje adecuadamente lo que vas a aprender. Cada proyecto se construirá en aproximadamente una semana, desde la etapa de diseño / maquetación y escalar la base de datos, hasta conectar el back-end para una funcionalidad completa.'
      ],
      pageFaqsCurriculum: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Ofrecen apoyo después de finalizar el bootcamp?',
      text: [
        'Nuestro equipo se asegurará de que tengas un currículum digno de ver, desarrollaremos tu propia marca personal y la trabajaremos con tus perfiles en redes sociales. Esto implica también identificar qué puestos y empresas se alinean con el trabajo con el que sueñas. ¿Quieres unirte a una empresa local o formar parte de un gran equipo? ¿Quieres trabajar en remoto y ser un nómada digital? ¿Preparado para ir a Asia? ¡Estamos contigo!',
        'Tras finalizar el bootcamp recibirás consejos prácticos sobre cómo aprovechar tu propia red social y construir relaciones fuertes y duraderas que te acompañarán toda la vida. Ya sea en persona o de forma remota, para prepararse una entrevista o para impulsar un negocio, todos nuestros alumnos tienen acceso a nuestros servicios de apoyo profesional.'
      ],
      pageFaqsGeneral: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Cuánto tardaré después del bootcamp en conseguir trabajo?',
      text: [
        'Esto depende de cada uno. Sin embargo, en general, se estima que de dos a tres meses es lo que se puede tardar en encontrar un trabajo dentro del sector después del bootcamp. Este tiempo es el considerado necesario para generar o mejorar el CV, para iniciar el contacto con la red profesional creada durante el bootcamp para concertar entrevistas, seguir practicando para mejorar lo aprendido, etc.'
      ],
      pageFaqsGeneral: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Ofrecen bootcamps a tiempo parcial?',
      text: [
        '¡Sí! Ofrecemos bootcamps a tiempo parcial como alternativa al full-time, porque entendemos que muchas personas tienen que compaginar sus estudios con otras responsabilidades. Estos son: Full-Stack Web Developer, Data Scientist, Marketing Growth Haching, UX/UI Design.'
      ],
      pageFaqsGeneral: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿De qué van las masterclasses?',
      text: [
        'Hemos alineado un impresionante grupo de ponentes, líderes de tecnología en empresas punteras, que vendrán al campus para enseñarte lo que significa trabajar en tecnología de verdad. #SinFiltros #SinRollos Aprenderás cómo trabajan desarrolladores tanto en sociedades multinacionales como en startups distribuidas, cómo es un día típico para sus ingenieros o qué buscan estas empresas en desarrolladores que entran al mercado.'
      ],
      pageFaqsGeneral: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Existe un código de conducta para alumnos y staff?',
      text: [
        'Sí. Existen unas normas que se deben cumplir para una buena convivencia entre alumnos, staff, y resto de personas del edificio.'
      ],
      pageFaqsGeneral: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Qué es Reboot Academy?',
      text: [
        'Reboot Academy imparte un bootcamp de programación único en el mundo, que integra Tecnología, Diseño y Negocio de forma holística. Es el primer bootcamp de Canarias con alcance mundial. Mediante un programa intensivo y multidisciplinar, tiene como objetivo formar a personas con talento y convertirlos en los programadores del futuro.'
      ],
      pageFaqsReboot: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Por qué nace Reboot Academy?',
      text: [
        'Tras más de 20 años dirigiendo equipos tecnológicos en multinacionales y startups de Europa y Asia, el director de Reboot Academy, Fer Martín, ha podido ver como hay un mercado que demanda cada vez más puestos tecnológicos, con profesiones de prestigio con sueldos por encima de la media. Por eso nace Reboot Academy, para formar los que serán los desarrolladores más demandados del futuro, capaces de trabajar en remoto para empresas internacionales.'
      ],
      pageFaqsReboot: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Son necesarios conocimientos previos?',
      text: [
        'Se asumirá que los alumnos tienen conocimientos básicos de SEO y SEM, así como experiencia básica con las herramientas Google Analytics, Google Ads, Facebook Ads, Search Console y alguna otra específica (Semrush, Ahrefs, Sistrix, Screaming frog, etc).',
        'Además, se necesita experiencia previa en desarrollo de campañas de Marketing Digital.'
      ],
      pageGrowth: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Necesito tener algo instalado en el ordenador?',
      text: [
        'Se utilizará el navegador Chrome y otro con base Chromium para la instalación de extensiones.',
        'Se trabajará sobre herramientas en la nube sin necesidad de tener software de terceros instalados en el equipo.'
      ],
      pageGrowth: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Será un curso práctico o teórico?',
      text: [
        'El powercamp tendrá un modelo híbrido. El objetivo será que aprendan y para ello lo mejor es practicar y aplicar los conceptos, partiendo inicialmente de una parte teórica que permita conocer las bases fundamentales.'
      ],
      pageGrowth: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    },
    {
      title: '¿Se realizará algún proyecto final?',
      text: [
        'El alumno podrá trabajar sobre un proyecto propio si así lo desea, pero el curso se centrará en trabajar sobre diferentes casos prácticos y escenarios para tener una visión más global.'
      ],
      pageGrowth: true,
      pageBootcampFS: true,
      pageHome: true,
      pageBootcampSCE: true,
      pageBootcampUXUI: true
    }
  ]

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
