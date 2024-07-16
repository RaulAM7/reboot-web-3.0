const bootcamp = {
  title: 'Desarrollo web full-stack Desempleadas',
  editions: [
    {
      title: 'Septiembre 2024',
      start: '16 Septiembre 2024',
      end: '18 Diciembre 2024',
      activeKey: 69,
      stageKey: 653,
      stageSyllabus: 371
    }
  ],
  imgSrc: '/wiseImg.jpg',
  url: 'wise', // la redirección está hecha realmente a '/contacto' en el botón 'Más Info',
  logos: [
    '/ministerioeducacion.png',
    '/planrecuperacion.png',
    '/financiadoEU.png',
    '/inetel_logo.png'
  ],
  faq_key: 'pageBootcamps',
  mode: 'Full-time / Presencial',
  duration: '480 horas',
  hours: 'L a J 9h00 a 17h00 - V de 9h00 a 13h00',
  description: 'Formación dirigida a mujeres entusiasmadas por la tecnología y que tienen interés en cambiar de sector profesional o complementar su actual formación. Exclusivo para mujeres desempleadas inscritas en el Servicio Canario de Empleo. Se valorará la superación de una prueba técnica para conocer la capacidad de pensamiento lógico, inglés B1 o más, formación previa y buena actitud.',
  gratis: true,
  skills: ['HTML', 'CSS', 'Javascript', 'NodeJS', 'MySQL', 'ExpressJS', 'React'],
  info: {
    detalles: {
      items: [
        {
          text: 'Presencial',
          icon: 'map-pin'
        },
        {
          text: '3 meses',
          icon: 'calendar'
        },
        {
          text: 'Lunes a jueves: 9:00-17:00 / Viernes: 9:00 - 13:00 (GMT)',
          icon: 'clock'
        },
        {
          text: 'Solo mujeres desempleadas',
          icon: 'users'
        },
        {
          text: 'Método Bootcamp',
          icon: 'power-icon'
        },
        {
          text: 'Desarrollo web',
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
      tech: {
        text: 'Dominarás el diseño profesional de páginas web desde cero, utilizando las mismas herramientas que usan los mejores equipos de desarrollo del mundo. Aprenderás cómo trabajar con bases de datos, añadir autenticación segura, procesar pagos, crear galerías, mapas, conectar tu aplicación con APIs y muchas cosas más.',
        bloques: [
          {
            title: 'Introduccion JS y Front-End',
            content: [
              'Familiarizate con herramientas de desarrollo mientras aprendes los fundamentos del desarrollo web moderno (HTML/CSS). Aprende a desarrollar diseños web responsive, usables, útiles y atractivos. Solidifica tu conocimiento de JavaScript mientras aprendes los fundamentos de Algoritmia, Estructuras de Datos y Control de Versiones.',
              '<strong>Proyecto Estudiantil:</strong> Después de un mes a tope con los nuevos conocimientos, afrontarás el desafío de realizar un videojuego en el navegador usando solamente JavaScript, CSS y el DOM, pero sobretodo usando la creatividad individual, animándote a utilizar el ingenio y originalidad para elaborar algo que sea tanto entretenido como atractivo'
            ]
          },
          {
            title: 'Backend',
            content: [
              'Este módulo te enseñará cómo crear tus propios servidores web con NodeJS, SQL y Express. Integra tu aplicación con bases de datos SQL (MySQL y Sequelize). Aprende los fundamentos del diseño de APIs. Añade autenticación para tus usuarios con email/password o sus redes sociales.',
              '<strong>Proyecto Estudiantil:</strong> ¿Qué sería una aplicación web sin su base de datos? Como segunda prueba desarrollaras una base de datos como las que te pueden pedir las empresas hoy en dia, haciendo el manejo de varias tablas y múltiples documentos.'
            ]
          },
          {
            title: 'Full-Stack',
            content: [
              'Aprende ReactJS para crear páginas web basadas en componentes que se comunican con servidores usando APIs. Añade funcionalidades a tu aplicación como autenticación y más. En este módulo crearás aplicaciones impresionantes usando Google Material Design y Material UI.',
              '<strong>Proyecto Estudiantil:</strong> Para finalizar, una vez aprendidas todas las piezas del puzzle, crearás una aplicación web desde cero como proyecto final usando todas las herramientas vistas durante el curso permitiéndote mostrar de lo que eres capaz y cómo puedes aplicar el aprendizaje en un contexto real y tangible.'
            ]
          }
        ]
      }
    },
    // docentes: 'bootcamp-wise',
    salidas: {
      items: [
        {
          icon: 'code-bracket',
          header: 'Especializaciones profesionales',
          text: [
            'Si bien el Bootcamp Full-Stack se centra en el Desarrollo Web, las sólidas bases que aprenderás en el curso hacen que una especialización posterior sea más sencilla y efectiva. Algunas opciones para especializarte después del Bootcamp incluyen',
            `<ul>
                    <li>AI Engineer (Data science, Machine learning, Artificial intelligence)</li>
                    <li>Infrastructure Engineer (DevOps)</li>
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
            'Al terminar el Bootcamp tendrás suficientes conocimientos y experiencia para empezar una carrera profesional como freelance o uniéndote a un equipo en una empresa tecnológica. Estos son algunos de los puestos de trabajo que han conseguido estudiantes del Bootcamp:',
            `
                  <ul>
                    <li>Desarrolladora Web (FrontEnd, BackEnd, Full-Stack)</li>
                    <li>Ingeniera de Software </li>
                    <li>Desarrolladora de Apps Móviles</li>
                    <li>Analista de Software</li>
                    <li>Quality Assurance</li>
                  </ul>`]
        }
      ]
    },
    requisitos: {
      text: [
        `Esta edición de bootcamp es exclusiva para <strong>mujeres desempleadas</strong>.<br/>
        Los colectivos preferentes son los siguientes:`,
        `<ul>
            <li>Menores de 25 años</li>
            <li>Mayores de 50 años</li>
            <li>Personas con baja cualificación profesional</li>
            <li>Personas con discapacidad</li>
            <li>Paradas de larga duración</li>
            <li>Personas en situación de ERTE</li>
            <li>Pertenecientes a hogares monoparentales</li>
            <li>Víctimvas de violencia de género</li>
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
