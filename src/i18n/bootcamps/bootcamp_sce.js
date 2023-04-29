const bootcamp = {
  title: 'Desarrollo web full-stack & mobile',
  editions: [
    {
      title: 'Junio 2023',
      start: '30 Junio 2023',
      end: '7 Febrero 2024',
      activeKey: 37,
      stageKey: 378
    }
  ],
  imgSrc: '/page_header1.jpeg',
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

export default bootcamp
