const bootcamp = {
  title: 'Inteligencia Artificial y Análisis de Datos',
  editions: [
    {
      title: 'Próximamente',
      start: 'A concretar',
      end: 'A concretar',
      activeKey: 70,
      stageKey: 666,
      eventStageKey: 665,
      stageSyllabus: 622
    }
    // {
    //   title: 'Febrero 2025',
    //   start: '17 Febrero 2025',
    //   end: '04 Agosto 2025',
    //   activeKey: 70,
    //   stageKey: 666,
    //   eventStageKey: 665,
    //   stageSyllabus: 622
    // }
  ],
  des: 'Conviértete en un experto en IA y análisis de datos. Aprende a procesar, interpretar y modelar datos con inteligencia artificial y machine learning. Domina las herramientas clave para extraer insights valiosos y transformar datos en decisiones estratégicas.',
  imgSrc: '/students/ai.jpg',
  background: '/landing_images/headerIA.jpg',
  url: 'ia',
  mode: 'Full-time / Presencial',
  duration: '760 horas',
  hours: 'L a V 9h00 a 16h00',
  description:
    'Formación dirigida a personas entusiasmadas por la tecnología y que tienen interés en cambiar de sector profesional o complementar su actual trabajo o formación. Exclusivo para personas desempleadas inscritas en el Servicio Canario de Empleo. Se valorará la superación de una prueba técnica para conocer la capacidad de pensamiento lógico, inglés B1 o más, formación previa y buena actitud.',
  gratis: true,
  fundedCourse: {
    funded: true,
    subsidisedIcons: [
      {
        src: '/logo_sce_white.png',
        alt: 'Logo del Servicio Canario de Empleo'
      }
    ],
    subsidisedText: 'Subvencionado por el Servicio Canario de Empleo'
  },
  skills: [
    'Excel',
    'Python',
    'Analisis de datos',
    'Tensorflow',
    'Jupyter',
    'AWS Sagemaker',
    'Keras'
  ],
  info: {
    detalles: {
      items: [
        {
          text: 'Presencial',
          icon: 'map-pin'
        },
        {
          text: 'Método Bootcamp',
          icon: 'graduate'
        },
        {
          text: '6 meses',
          icon: 'calendar'
        },
        {
          text: 'Grupos reducidos',
          icon: 'users'
        },
        /* {
          text: 'Formación actualizada al mercado',
          icon: 'acelerated-learning'
        }, */
        {
          text: 'Lunes a Viernes: 9:00 - 16:00 (GMT)',
          icon: 'clock'
        },
        /* {
          text: 'Desarrollo IA',
          icon: 'computer-desktop'
        }, */
        {
          text: 'Gratuito. 100% Financiado',
          icon: 'coinIcon'
        }
        /*  {
          text: 'Portfolio: 3 proyectos',
          icon: 'fileCode'
        } */
      ]
    },
    contenidos: {
      'Hojas de Cálculo': {
        text: 'Este bloque está diseñado para proporcionar una formación integral en el análisis de datos, combinando herramientas esenciales como hojas de cálculo, bases de datos SQL y Google Looker Studio para preparar a los estudiantes en el manejo de datos en entornos profesionales. Se adquirirán las bases fundamentales para dominar las hojas de cálculo, desde habilidades básicas como el manejo de fórmulas, formato de celdas y referencias, hasta técnicas avanzadas como análisis de datos, conexión con bases de datos, creación de gráficos y tablas dinámicas, así como la importación y exportación de archivos CSV. Asimismo, se explorarán los conceptos clave para organizar y visualizar datos utilizando SQL, manteniendo la precisión e integridad de los mismos, y gestionándolos eficazmente. Finalmente, se integrará Google Looker Studio como una herramienta para la creación de dashboards interactivos, permitiendo transformar datos en visualizaciones dinámicas y comprensibles, mejorando la toma de decisiones basada en datos. Se desarrollarán habilidades prácticas para enfrentar desafíos reales y mejorar la eficiencia en la gestión y presentación de datos.',
        bloques: [
          {
            title: 'Hojas de cálculo',
            content: [
              'Aprenderemos a manejar la interfaz de una aplicación de hojas de cálculo, gestionar libros y hojas de cálculo, introducir y editar datos, utilizar fórmulas y funciones básicas, dar formato a celdas, manejar referencias relativas y absolutas, y configurar la impresión y gestión de páginas. Este bloque proporcionará las habilidades fundamentales necesarias para utilizar Excel de manera eficiente en el entorno laboral.'
            ]
          },
          {
            title: 'Hojas de cálculo para Análisis de Datos',
            content: [
              'En este bloque nos enfocaremos en el uso de funciones avanzadas y fórmulas complejas, el análisis de datos con funciones estadísticas, la creación y personalización de gráficos, el uso de tablas dinámicas para análisis de datos, la conexión y manejo de bases de datos externas, la importación y exportación de archivos CSV, y la automatización de tareas con macros básicas. Este bloque está diseñado para equiparte con técnicas avanzadas necesarias para el análisis de datos en el entorno profesional.'
            ]
          }
        ]
      },
      'Bases de Datos': {
        text: `Comenzaremos explorando conceptos fundamentales para organizar y visualizar datos de manera clara, utilizando SQL como herramienta principal. Progresaremos aprendiendo a mantener la precisión y la integridad de los datos, empleando SQL para actualizar y gestionar información de manera efectiva.
                       Profundizaremos en técnicas avanzadas para manejar operaciones complejas y realizar ajustes precisos en las estructuras de datos. Desarrollando habilidades para administrar y mantener bases de datos complejas, preparadas para enfrentar desafíos reales en entornos profesionales y mejorar la eficiencia en la gestión de datos.`,
        bloques: [
          {
            title: 'Teoría de Bases de Datos',
            content: [
              'Comenzaremos explorando conceptos fundamentales para organizar y visualizar datos de manera clara. Aprenderemos sobre los diferentes modelos de bases de datos, esquemas y el diseño de bases de datos, proporcionando una base sólida para comprender cómo estructurar y organizar la información de manera eficiente.'
            ]
          },
          {
            title: 'SQL',
            content: [
              'Utilizaremos SQL como herramienta principal para gestionar bases de datos. Aprenderemos a realizar consultas básicas, insertar, actualizar y eliminar datos, así como a mantener la precisión y la integridad de los datos. Este bloque nos permitirá gestionar la información de manera efectiva y precisa.'
            ]
          },
          {
            title: 'SQL avanzado',
            content: [
              'En este bloque profundizaremos en técnicas avanzadas para manejar operaciones complejas y realizar ajustes precisos en las estructuras de datos. Aprenderemos sobre joins avanzados, subconsultas, funciones de agregación y optimización de consultas, desarrollando habilidades necesarias para administrar y mantener bases de datos complejas en entornos profesionales.'
            ]
          },
          {
            title: 'Proyecto Estudiantil',
            content: [
              'Por último aplicaremos todo lo aprendido en un proyecto práctico desarrollando un proyecto realista que implique la creación, gestión y optimización de una base de datos, preparándonos para enfrentar desafíos reales y mejorar la eficiencia en la gestión de datos en el entorno profesional.'
            ]
          }
        ]
      },
      Python: {
        text: `Nos centraremos en los principios básicos de la programación en Python para análisis de datos, partiendo de los conceptos fundamentales avanzando hacia técnicas más especializadas.
                       A medida que progresemos, nos centraremos en optimizar tu enfoque hacia la resolución de problemas y la organización de soluciones de una manera más estructurada y eficiente. Realizando implementaciones más sofisticadas y escalables. Este enfoque te permitirá manejar estructuras de datos complejas y optimizar la limpieza y mantenibilidad del código, al mismo tiempo que nos familiarizamos con estrategias efectivas para la gestión de recursos y datos.`,
        bloques: [
          {
            title: 'Python básico',
            content: [
              'Nos centraremos en los principios fundamentales de la programación en Python. Aprenderemos sobre variables, tipos de datos, estructuras de control, funciones y manejo de errores, proporcionando una base sólida para el desarrollo en Python.'
            ]
          },
          {
            title: 'Python Avanzado',
            content: [
              'Una vez vistos los conceptos básicos, exploraremos conceptos más avanzados como programación orientada a objetos, manejo de excepciones, y estructuras de datos avanzadas. Este bloque está diseñado para optimizar tu enfoque hacia la resolución de problemas y la organización de soluciones de manera más estructurada y eficiente.'
            ]
          },
          {
            title: 'Python para el Análisis de Datos',
            content: [
              'Nos centraremos en el uso de Python para la manipulación y análisis de datos. Aprenderemos a utilizar bibliotecas como Pandas, NumPy y Matplotlib para manejar estructuras de datos complejas, realizar análisis estadísticos, y crear visualizaciones informativas mediante Seaborn y HuggingFace.'
            ]
          },
          {
            title: 'Proyecto Estudiantil',
            content: [
              'Desarrollaremos un proyecto realista que implique el análisis de datos, optimizando la limpieza y mantenibilidad del código, y gestionando recursos y datos de manera efectiva. Este enfoque nos preparará para enfrentar desafíos reales en el entorno profesional.'
            ]
          }
        ]
      },
      IA: {
        text: `En este último bloque llegamos al mundo de la inteligencia artificial con Python. Habiendo
        afianzado las bases del análisis de datos en bloques anteriores, nos enfocaremos en la
        gestión y visualización de grandes volúmenes de información aplicada al desarrollo de
        modelos de IA. Continuaremos con el aprendizaje automático, dominando técnicas para
        desarrollar y entrenar modelos predictivos, tanto supervisados como no supervisados, y
        exploraremos la automatización en el desarrollo de estos modelos para optimizar proyectos
        de IA.
        Concluiremos investigando modelos de lenguaje avanzados en donde utilizaremos las
        herramientas necesarias para abordar retos en entornos profesionales, equipándonos con
        un conocimiento práctico profundo sobre la implementación efectiva de la inteligencia
        artificial.`,
        bloques: [
          {
            title: 'Python para Machine Learning',
            content: [
              'En este bloque aprenderemos los conceptos básicos de machine learning, incluyendo tipos de aprendizaje y técnicas de procesamiento de datos como escalado y normalización. Utilizaremos Scikit-learn para construir y evaluar modelos de aprendizaje supervisado y no supervisado, abordando regresión, clasificación, clustering y reducción de dimensionalidad. También veremos la validación de modelos y el ajuste de hiperparámetros.'
            ]
          },
          {
            title: 'Auto Machine Learning',
            content: [
              'Con los concepto básicos de Machine Learning ya asentados, aprenderemos a automatizar el desarrollo y la optimización de modelos de aprendizaje automático. Exploraremos herramientas y técnicas que permiten la selección automática de características, la búsqueda de hiperparámetros y la evaluación de modelos, facilitando el proceso de creación de modelos predictivos efectivos sin intervención manual constante.'
            ]
          },
          {
            title: 'Introducción a las Redes Neuronales y Aprendizaje profundo',
            content: [
              'Nos adentraremos en los fundamentos de las redes neuronales y las técnicas de aprendizaje profundo. Aprenderemos a construir, entrenar y evaluar redes neuronales utilizando bibliotecas populares como TensorFlow y Keras. Este bloque nos permitirá abordar problemas complejos y desarrollar modelos avanzados de IA.'
            ]
          },
          {
            title: 'Python para IA Generativa y Automatización',
            content: [
              'En este bloque exploraremos los fundamentos de la Inteligencia Artificial Generativa, desde la implementación en código hasta la automatización de procesos mediante plataformas como Make. Aprenderemos a utilizar modelos generativos como redes generativas adversarias (GANs), modelos de difusión y transformers para crear imágenes, texto, audio y otros tipos de contenido. Además, veremos cómo integrar estos modelos en flujos de trabajo automatizados, optimizando su uso en aplicaciones como la generación de contenido, síntesis de datos y personalización de experiencias. También abordaremos los desafíos éticos y técnicos de la IA Generativa en diferentes industrias.'
            ]
          },
          {
            title: 'Proyecto Estudiantil',
            content: [
              'Desarrollaremos un proyecto realista que implique el análisis de datos, la implementación de modelos de machine learning y deep learning, y la utilización de técnicas avanzadas de IA. Este proyecto nos preparará para enfrentar desafíos reales en entornos profesionales y nos equipará con un conocimiento práctico profundo sobre la implementación efectiva de la inteligencia artificial.'
            ]
          }
        ]
      }
    },
    // docentes: 'bootcamp-ia',
    salidas: {
      items: [
        {
          icon: 'code-bracket',
          header: 'La profesión más demandada',
          text: [
            'Formarse en inteligencia artificial brinda una sólida base para ingresar a un mercado laboral en constante expansión. La creciente demanda de profesionales en IA es evidente en una amplia gama de sectores, desde la salud hasta el comercio electrónico. Esta tecnología se ha convertido en un componente fundamental para empresas que buscan mejorar la eficiencia, la toma de decisiones y la experiencia del usuario. La versatilidad de la inteligencia artificial permite a los expertos en este campo explorar diversas oportunidades laborales y aplicar sus conocimientos en entornos globales, independientemente de su ubicación física.'
          ]
        },
        {
          icon: 'chat-bubble-left-right',
          header: 'Compromiso de contratación',
          text: [
            'Durante el Bootcamp valoraremos tu desempeño y el avance que has tenido en la formación, y seleccionaremos a algunas personas para que se unan al equipo de Reboot Academy SL.',
            'Sin embargo, todo el alumnado tendrá acceso a nuestra bolsa de empleo y seguimiento de Hiring post-bootcamp para ayudarte a conseguir tu primer empleo como Programador/a.'
          ]
        },
        {
          icon: 'arrow-top-right-on-square',
          header: '¿Qué podré hacer al terminar?',
          text: [
            'Al terminar el Bootcamp tendrás suficientes conocimientos y experiencia para empezar una carrera profesional como freelance o uniéndote a un equipo en una empresa tecnológica.',
            'Estos son algunos de los puestos de trabajo a los que puedes optar después del Bootcamp:',
            `
            <ul>
              <li>Desarrollador/a de Software</li>
              <li>Científico de Datos</li>
              <li>Analista de Datos</li>
              <li>Analista de Inteligenia de Negocios</li>
              <li>Desarrollador de Machine Learning / AI </li>
              <li>Desarrollador Backend</li>
              <li>Especialita en Automatización de Procesos</li>
              <li>Educador en Tecnología</li>
            </ul>`
          ]
        }
      ]
    },
    requisitos: {
      text: [
        'Los requisitos para poder acceder a este Bootcamp son estar en posesión o tener al menos uno de estos títulos:',
        `
          <ul>
            <li>Título de Técnico Superior (FP Grado Superior) o equivalente</li>
            <li>Haber superado la prueba de acceso a Ciclos Formativos de Grado Superior</li>
            <li>Haber superado cualquier prueba oficial de acceso a la universidad</li>
            <li>Certificado de profesionalidad de nivel 3</li>
            <li>Título de Grado o equivalente</li>
            <li>Título de Postgrado (Máster) o equivalente</li>
          </ul>`
      ]
    },
    admision: {
      items: [
        {
          title: 'Aplica',
          text: 'Cuando te inscribas en esta web al bootcamp que deseas hacer, el equipo de admisiones te llamará para conocerte y valorar contigo tu candidatura.'
        },
        {
          title: 'Entrevista técnica',
          text: 'Sin necesidad de conocimientos previos, te enfrentarás a una divertida prueba técnica donde evaluaremos tus habilidades lógicas y tu sensación al terminarla. ¡Para programar hay que disfrutar programando!'
        },
        {
          title: 'Entrevista personal',
          text: 'Nuestro equipo de admisiones contactará para validar contigo si encajas con la filosofía del programa y si finalmente es o no una buena opción para tus objetivos personales.'
        },
        {
          title: 'Confirmación de tu plaza',
          text: 'Si cumples con los requisitos y tus entrevistas son exitosas, recibirás la confirmación de tu aceptación al programa. ¡Bienvenido a la familia Reboot!'
        },
        {
          title: 'Prework',
          text: 'Te daremos acceso a un curso básico para que vayas preparándote a tu ritmo o refrescando conceptos antes de comenzar el bootcamp, así nos aseguraremos de que cada estudiante comienza con los mismos conocimientos.'
        },
        {
          title: '¡Empezamos!',
          text: 'Prepárate para iniciar un crecimiento profesional y personal que no tiene fin. Bienvenido a una experiencia transformadora.',
          subtext: 'Comenzamos'
        }
      ]
    }
  }
}

export default bootcamp
