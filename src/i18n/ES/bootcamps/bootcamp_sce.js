const bootcamp = {
  title: 'Desarrollo web Full-Stack',
  editions: [
    // {
    //   title: 'Marzo 2024',
    //   start: '8 Marzo 2024',
    //   end: '3 Mayo 2024',
    //   activeKey: 63,
    //   stageKey: 584,
    //   stageSyllabus: 584
    // }
    // {
    //   title: 'Enero 2024',
    //   start: '15 Enero 2024',
    //   end: '6 Marzo 2024',
    //   activeKey: número del pipeline en Active Campaign (valor que aparece en la url de la página),
    //   stageKey: número del stage dentro de ese pipeline en Active Campaign (su valor lo puedes encontrar en Zapier),
    //   stageSyllabus: mismo que el stageKey pero en caso de quererlos en stages distintos
    // },
    {
      title: 'Próximamente',
      start: 'A concretar',
      end: 'A concretar',
      activeKey: 65,
      stageKey: 605,
      stageSyllabus: 605
    }
  ],
  des: 'Conviértete en un desarrollador web Full-Stack desde cero. Aprende a construir aplicaciones web completas con las tecnologías más demandadas del mercado. Domina tanto el frontend como el backend con un enfoque práctico y proyectos reales que te prepararán para el mundo laboral.',
  imgSrc: '/page_header1.jpeg',
  url: 'full-stack-desempleados',
  mode: 'Full-time / Presencial',
  background: '/landing_images/heroFS.webp',
  duration: '760 horas',
  hours: 'L a V 9h00 a 17h00',
  description:
    'Formación dirigida a personas entusiasmadas por la tecnología y que tienen interés en cambiar de sector profesional o complementar su actual trabajo o formación. Exclusivo para personas desempleadas inscritas en el Servicio Canario de Empleo. Se valorará la superación de una prueba técnica para conocer la capacidad de pensamiento lógico, inglés B1 o más, formación previa y buena actitud.',
  gratis: false,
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
    'ExpressJS',
    'React'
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
        {
          text: 'Lunes a Viernes: 9:00 - 16:00 (GMT)',
          icon: 'clock'
        },
        {
          text: 'Gratuito. 100% Financiado',
          icon: 'coinIcon'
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
      Backend: {
        text: 'Este módulo te enseñará cómo crear tus propios servidores web desde el cual servirás datos a otras aplicaciones. Aprenderemos lo que es una API REST y cómo generarla tanto en PHP como en JavaScript, además de los fundamentos necesarios de bases de datos para poder desarrollar cualquier aplicación.',
        bloques: [
          {
            title: 'Bases de Datos SQL',
            content: [
              'El primer bloque de este módulo se enfoca en proporcionar los conocimientos necesarios para diseñar, implementar y gestionar bases de datos SQL propias. Aprenderás los fundamentos del modelo relacional, cómo realizar consultas utilizando el lenguaje de queries SQL, y la configuración de bases de datos usando MySQL'
            ]
          },
          {
            title: 'PHP',
            content: [
              'En esta segunda parte usaremos los conocimientos de algoritmia adquiridos en el primer bloque de la formación para adentrarnos en PHP como lenguaje de desarrollo web en el servidor. Verás sentencias de control, estructuras de datos y creación y uso de clases utilizando este lenguaje, y cómo realizar consultas a la base de datos y renderizar los datos obtenidos en el navegador.'
            ]
          },
          {
            title: 'API REST',
            content: [
              'Una vez dominado PHP como lenguaje, comenzarás a introducirte en Laravel, un conjunto de librerías diseñadas para dar apoyo en el desarrollo de aplicaciones web completas. Veremos cómo usarlo para realizar consultas a la base de datos y renderizarlas en una vista, o bien devolverlas a un cliente a través de una API.',
              'El módulo concluye con uno de los Stacks más utilizados en el desarrollo de backends de aplicaciones: aprenderás a ejecutar código JavaScript en el ordenador usando Node y a lanzar un servidor con Express'
            ]
          }
          // {
          //   title: 'Proyecto Estudiantil',
          //   content: ['¿Qué sería una aplicación web sin su base de datos? Como segunda prueba desarrollaras una base de datos como las que te pueden pedir las empresas hoy en dia, haciendo el manejo de varias tablas y múltiples documentos.']
          // }
        ]
      },
      'Full-Stack': {
        text: 'En este módulo, te formarás en desarrollo Full-Stack con un enfoque práctico en la creación de Productos Mínimos Viables (MVP). A través de ReactJS, desarrollarás habilidades para construir páginas web dinámicas. El módulo integra estas habilidades técnicas con un enfoque en innovación y desarrollo de MVP.',
        bloques: [
          {
            title: 'ReactJS',
            content: [
              'Aprende ReactJS para crear páginas web basadas en componentes que se comunican con servidores usando APIs. Añade funcionalidades a tu aplicación como autenticación y más. En este módulo crearás, desarrolarás aplicaciones utilizando principios de diseño moderno..'
            ]
          },
          // {
          //   title: 'React Native',
          //   content: ['En el bloque final aprenderás progresivamente los fundamentos de React Native, desde los componentes básicos y cómo manejar los eventos nativos, hasta cómo integrar componentes de terceros, debuggear y testear eficientemente tus aplicaciones e incluso como generar los binarios para subir tus aplicaciones a los App Stores más conocidos(Apple Store, Google Play).']
          // },
          {
            title: 'Proyecto Estudiantil',
            content: [
              'Para finalizar, una vez aprendidas todas las piezas del puzzle, crearás una aplicación web desde cero como proyecto final usando todas las herramientas vistas durante el curso permitiéndote mostrar de lo que eres capaz y cómo puedes aplicar el aprendizaje en un contexto real y tangible.'
            ]
          }
        ]
      }
    },
    docentes: 'full-stack-mobile',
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
            'Al terminar el Bootcamp tendrás suficientes conocimientos y experiencia para empezar una carrera profesional como freelance o uniéndote a un equipo en una empresa tecnológica.',
            'Estos son algunos de los puestos de trabajo que han conseguido estudiantes del Bootcamp:',
            `
            <ul>
              <li>Desarrollador/a Web (FrontEnd, BackEnd, Full-Stack)</li>
              <li>Ingeniero/a de Software </li>
              <li>Desarrollador/a de Apps Móviles</li>
              <li>Analista de Software</li>
              <li>Quality Assurance</li>
            </ul>`
          ]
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
