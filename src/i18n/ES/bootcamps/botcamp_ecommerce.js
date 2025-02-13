const bootcamp = {
  title: 'E-commerce',
  editions: [
    {
      title: 'Próximamente',
      start: 'A concretar',
      end: 'A concretar',
      activeKey: 71,
      stageKey: 668,
      eventStageKey: 669,
      stageSyllabus: 633
    }
  ],
  imgSrc: '/students/ecommerce.jpg',
  des: 'En este bootcamp se integran tres disciplinas que te permitirán convertirte en un/a desarrollador/a más completo/a que cualquier otro curso del mercado. El currículum está diseñado de manera progresiva, con un enfoque eminentemente práctico y actualizado, centrándonos en lo que realmente importa para ser un/a gran desarrolladorx.',
  background: '/landing_images/HeroEcommerce.webp',
  url: 'e-commerce',
  mode: 'Full-time / Presencial',
  duration: '760 horas',
  hours: 'L a V 9h00 a 17h00',
  description:
    'Domina el comercio digital con un enfoque práctico y estratégico.Aprende a crear, gestionar y optimizar tiendas online desde cero con las mejores herramientas y estrategias del mercado. Conviértete en un experto en comercio electrónico y haz crecer negocios digitales con éxito.',
  // gratis: true,
  fundedCourse: {
    funded: false,
    subsidisedIcons: [
      {
        src: '/logo_sce.png',
        alt: 'Logo del Servicio Canario de Empleo'
      }
    ],
    subsidisedText: 'Subvencionado por el Servicio Canario de Empleo'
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
          text: 'Lunes a Viernes: 9:00 - 17:00 (GMT)',
          icon: 'clock'
        },
        /* {
          text: 'Desarrollo E-commerce',
          icon: 'computer-desktop'
        }, */
        {
          text: 'Gratuito. 100% Financiado',
          icon: 'coinIcon'
        }
        /* {
          text: 'Portfolio: 3 proyectos',
          icon: 'fileCode'
        } */
      ]
    },
    contenidos: {
      frontend: {
        text: 'El primer bloque te aportará las bases de la programación web y las herramientas que usan profesionales del desarrollo web. Nos centraremos en HTML y CSS para crear páginas web responsive y en aprender los fundamentos del diseño de algoritmos y estructuras de datos con JavaScript. Finalmente, aprenderás a crear sitios interactivos manipulando el DOM. Por último, en este bloque también aprenderás a utilizar herramientas profesionales como Git/Github, VSCode y a trabajar desde la terminal.',
        bloques: [
          {
            title: 'HTML5 y CSS3',
            content: [
              'Familiarízate con herramientas de desarrollo mientras aprendes los fundamentos del desarrollo web moderno (HTML/CSS). Aprende a desarrollar diseños web responsives usables, útiles y atractivos. '
            ]
          },
          {
            title: 'JavaScript',
            content: [
              'Aprende las bases de Algoritmia y Estructuras de Datos mientras adquieres los conocimientos básicos de desarrollo de apliaciones en JavaScript.',
              'Una vez sentados los cimientos, avanzarás hacia el aprendizaje de técnicas y patrones de diseño avanzados. Estos conocimientos te permitirán hacer tu código más eficiente, mantenible y reutilizable.'
            ]
          },
          {
            title: 'Proyecto Estudiantil',
            content: [
              'Después de un mes a tope con los nuevos conocimientos, afrontarás el desafío de realizar un videojuego en el navegador usando solamente JavaScript, CSS y el DOM, pero sobretodo usando la creatividad individual, animándote a utilizar el ingenio y originalidad para elaborar algo que sea tanto entretenido como atractivo'
            ]
          }
        ]
      },
      'Full-Stack': {
        text: `Durante este bloque, te sumergirás en el mundo del desarrollo web, aprendiendo sobre la programación con PHP y la gestión de bases de datos con MySQL.
                        Avanzarás hacia el mundo del desarrollo web moderno con Symfony y Tailwind CSS y aprenderás a construir aplicaciones web completas y funcionales, desde el diseño de bases de datos hasta la implementación de lógica de negocio. 
                        Además, dominarás el arte del diseño de interfaces de usuario con Tailwind CSS, una herramienta potente y versátil para crear interfaces modernas y atractivas.`,
        bloques: [
          {
            title: 'PHP',
            content: [
              `En este bloque, nos enfocaremos en los fundamentos de PHP, un lenguaje de programación ampliamente utilizado en el desarrollo web. 
         Aprenderemos a configurar el entorno de desarrollo, entender la sintaxis básica y estructuras de control, y explorar la programación orientada a objetos en PHP. 
         También nos adentraremos en la gestión de formularios, validación de datos, y el manejo de archivos y sesiones, proporcionando las bases necesarias para construir aplicaciones web dinámicas.`
            ]
          },
          {
            title: 'MySQL',
            content: [
              `Este bloque se centra en MySQL, un sistema de gestión de bases de datos relacional crucial para el almacenamiento y gestión de datos en aplicaciones web. 
         Comenzaremos con los conceptos básicos de bases de datos y SQL, y progresaremos hacia el diseño y normalización de bases de datos. 
         Aprenderemos a realizar consultas básicas y avanzadas, manipular datos, y gestionar usuarios y permisos en MySQL. 
         Además, cubriremos técnicas de optimización y mantenimiento de bases de datos para asegurar un rendimiento eficiente.`
            ]
          },
          {
            title: 'Symfony',
            content: [
              `En este bloque, exploraremos Symfony, un framework de PHP que facilita el desarrollo de aplicaciones web robustas y escalables. 
         Comenzaremos con una introducción a Symfony y su ecosistema, seguido de la configuración y estructura de proyectos. 
         Aprenderemos a crear controladores y rutas, trabajar con plantillas Twig, y gestionar bases de datos utilizando Doctrine ORM. 
         También abordaremos la implementación de formularios y validación, la seguridad y gestión de usuarios, y las mejores prácticas para el despliegue y mantenimiento de aplicaciones Symfony.`
            ]
          },
          {
            title: 'Proyecto Estudiantil',
            content: [
              `Después de un mes a tope con los nuevos conocimientos, afrontarás el desafío de realizar un sitio web de ecommerce utilizando Symfony. 
          Este proyecto implicará todo, desde la configuración de la base de datos con MySQL. 
          El enfoque estará en aplicar tus nuevos conocimientos de manera creativa y práctica, animándote a utilizar tu ingenio y originalidad para construir una plataforma de ecommerce funcional y visualmente atractiva.`
            ]
          }
        ]
      },
      'e-commerce': {
        text: `Después de adquirir una sólida base en PHP, MySQL, Symfony y Tailwind CSS, explorarás el mundo del comercio electrónico. En este bloque, te sumergirás en el desarrollo de tiendas online con dos de las plataformas más potentes y populares: Prestashop y Magento 2.
                       Con Prestashop y Magento 2, aprenderás a construir tiendas en línea rápidas, escalables y altamente personalizables. Dominarás la configuración de productos, la gestión de pedidos y la personalización de temas para crear experiencias de compra únicas y atractivas para tus clientes. Además, explorarás el desarrollo de extensiones personalizadas y optimizarás el rendimiento de tu tienda.`,
        bloques: [
          {
            title: 'Wordpress y WooCommerce',
            content: [
              `En este bloque, aprenderás a utilizar WordPress junto con WooCommerce para crear y gestionar tiendas en línea. 
         Comenzaremos con la instalación y configuración de WordPress, seguido de la integración de WooCommerce. 
         Exploraremos la gestión de productos, la configuración de métodos de pago y envío, y la personalización de la tienda mediante temas y plugins. 
         Además, aprenderás a optimizar tu tienda para mejorar el rendimiento y la experiencia del usuario.`
            ]
          },
          {
            title: 'PrestaShop',
            content: [
              `Este bloque se centra en PrestaShop, una plataforma de comercio electrónico robusta y flexible. 
         Aprenderás a instalar y configurar PrestaShop, a gestionar productos y categorías, y a personalizar la apariencia de la tienda mediante temas. 
         También exploraremos la gestión de pedidos, la configuración de pagos y envíos, y la optimización de la tienda para mejorar el rendimiento y la seguridad. 
         Además, te adentrarás en el desarrollo de módulos personalizados para añadir funcionalidades específicas a tu tienda.`
            ]
          },
          {
            title: 'Magento 2',
            content: [
              `En este bloque, exploraremos Magento 2, una de las plataformas de comercio electrónico más poderosas y escalables. 
         Comenzaremos con la instalación y configuración de Magento 2, seguido de la gestión de productos, clientes y pedidos. 
         Aprenderás a personalizar temas y a utilizar extensiones para añadir funcionalidades a tu tienda. 
         Además, nos enfocaremos en la optimización del rendimiento, la seguridad y la escalabilidad de la tienda. 
         También cubrirás el desarrollo de módulos personalizados y la integración con otros sistemas.`
            ]
          },
          {
            title: 'Proyecto Estudiantil',
            content: [
              `Después de un mes de intensa formación en comercio electrónico, enfrentarás el desafío de crear una tienda en línea utilizando Wordpress, Prestashop o Magento 2. 
          Este proyecto incluirá todo, desde la configuración de productos hasta la personalización de temas y la integración de métodos de pago. 
          El objetivo es aplicar tus nuevos conocimientos de manera práctica y creativa, desarrollando una tienda en línea funcional y atractiva que esté lista para lanzarse al mercado.`
            ]
          }
        ]
      }
    },
    // docentes: 'bootcamp-ecommerce',
    salidas: {
      items: [
        {
          icon: 'code-bracket',
          header: 'La profesión más demandada',
          text: [
            'Accede a un mercado laboral sin paro: los perfiles de Desarrollo y Gestión de E-commerce son de los más demandados a nivel global.',
            'Grandes posibilidades de trabajo en remoto que te permitirán acceder a un mercado internacional desde Canarias o vivir en cualquier parte del mundo.'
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
            'El bootcamp de Desarrollo E-commerce te brinda la oportunidad de especializarte y trabajar en diversas áreas del desarrollo digital, ya sea como freelance o integrándote en equipos profesionales',
            `
            <ul>
              <li>Desarrollador de aplicaciones web con Symfony y PHP</li>
              <li>Ingeniero de bases de datos MySQL</li>
              <li>Analista de datos de ecommerce</li>
              <li>Administrador de plataformas de ecommerce</li>
              <li>Experto en desarrollo de ecommerce con Prestashop y Magento 2</li>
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
            <li>Título de Bachiller o equivalente</li>
            <li>Título de Técnico Superior (FP Grado Superior) o equivalente</li>
            <li>Haber superado la prueba de acceso a Ciclos Formativos de Grado Superior</li>
            <li>Haber superado cualquier prueba oficial de acceso a la universidad</li>
            <li>Certificado de profesionalidad de nivel 3</li>
            <li>Título de Grado o equivalente</li>
            <li>Título de Postgrado (Máster) o equivalente</li>
            <li>Técnico Auxiliar (FP 1) o equivalente</li>
          </ul>`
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
          title: 'Aceptación',
          text: 'Si tus entrevistas son exitosas y tu ilusión cada vez es mayor, te daremos la bienvenida oficial a la familia Reboot.'
        },
        {
          title: 'Prework',
          text: 'Te daremos acceso a un curso básico para que vayas preparándote a tu ritmo o refrescando conceptos antes de comenzar el bootcamp, así nos aseguraremos de que cada estudiante comienza con los mismos conocimientos.'
        },
        {
          title: '¡Empezamos!',
          text: 'Prepárate para iniciar un crecimiento profesional y personal que no tiene fin. Bienvenido a una experiencia transformadora. ¡Comenzamos!'
        }
      ]
    }
  }
}

export default bootcamp
