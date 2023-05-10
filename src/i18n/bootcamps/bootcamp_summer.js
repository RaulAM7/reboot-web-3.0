const bootcamp = {
  title: 'Summer CodeCamp',
  editions: [
    {
      title: 'Junio 2023',
      start: '26 Junio',
      end: '14 Julio',
      activeKey: 56,
      stageKey: 453,
      stageSyllabus: 464
    }
    //, {
    //   title: 'Julio 2023',
    //   start: '17 Julio',
    //   end: '04 Agosto',
    //   activeKey: 56,
    //   stageKey: 454,
    //   stageSyllabus: 464
    // }
  ],
  imgSrcArr: [
    '/summer2.jpeg',
    '/offices.png',
    '/summer3.jpeg',
    '/summer1.png',
    '/summer4.jpeg',
    '/summer5.jpeg'
  ],
  url: 'summer-codecamp',
  faq_key: 'pageSummer',
  mode: 'Presencial',
  duration: '3 semanas / 60 horas',
  hours: 'L a V - 9h a 13h',
  description: 'Formación dirigida a jóvenes entre 14-18 años que quieran entrar en el apasionante mundo de la programación creando videojuegos en vez de consumirlos y entender la tecnología. Desarrolla tu pensamiento computacional, domina JavaScript y lánzate a desarrollar tus ideas!',
  gratis: false,
  skills: ['Javascript', 'Programación', 'Realidad Virtual', 'Realidad Aumentada', 'Inteligencia Artificial', 'Emprendimiento', 'Innovación', 'Creatividad'],
  info: {
    detalles: {
      items: [
        {
          text: 'Presencial (Campus Reboot Academy)',
          icon: 'map-pin'
        },
        {
          text: '3 Semanas en Verano',
          icon: 'calendar'
        },
        {
          text: 'Lunes a Viernes: 09:00 - 13:00',
          icon: 'clock'
        },
        {
          text: 'Grupos reducidos',
          icon: 'chat-bubble-left-right'
        },
        {
          text: 'Profesores Expertos',
          icon: 'power-icon'
        },
        {
          text: 'Sin conocimientos previos',
          icon: 'academic-cap'
        },
        {
          text: 'Aprende por proyectos',
          icon: 'computer-desktop'
        },
        {
          text: '750€',
          icon: 'currency-euro'
        }
      ]
    },
    contenidos: {
      javascript: {
        text: 'En la primera semana, los estudiantes se adentrarán en el mundo de la programación, aprendiendo desde conceptos básicos de JavaScript hasta la creación de experiencias interactivas utilizando herramientas de Realidad Virtual. A través del trabajo en equipo y la colaboración, comenzarán a desarrollar habilidades esenciales en programación, sentando las bases para un futuro brillante en tecnología.',
        bloques: [
          {
            title: 'Block-based coding',
            content: [
              'Los primeros dias aprenderán las bases de la lógica de programación utilizando programación basada en bloques. Este enfoque visual e intuitivo les permitirá comprender fácilmente conceptos fundamentales como variables, condicionales y bucles.',

              'La programación basada en bloques facilita la comprensión de conceptos complejos para los principiantes, y también ayuda a desarrollar habilidades de resolución de problemas y pensamiento lógico. Además, este enfoque permite a los estudiantes concentrarse en la lógica y estructura de sus programas, sentando las bases para un aprendizaje más profundo y una transición exitosa hacia lenguajes de programación más avanzados como JavaScript.'
            ]
          },
          {
            title: 'JavaScript',
            content: [
              'Una vez que los estudiantes del Summer codeCamp de Reboot Academy hayan establecido una sólida base en la programación basada en bloques, comenzarán a hacer la transición hacia el aprendizaje de algoritmos utilizando JavaScript. Esta transición se logra a través de una metodología de enseñanza cuidadosamente diseñada que integra conceptos previamente aprendidos con la nueva sintaxis y estructura de JavaScript, permitiendo a los estudiantes aplicar su conocimiento previo a medida que avanzan en el lenguaje de programación.',

              'El enfoque en algoritmos en esta etapa del campamento es fundamental para el desarrollo de habilidades de programación más avanzadas. Los algoritmos son la base de cualquier solución de programación y, al aprender a construirlos en JavaScript, los estudiantes estarán mejor equipados para abordar problemas más complejos y desafiantes en el futuro. Esta transición de bloques a algoritmos con JavaScript proporciona a los estudiantes la oportunidad de aplicar lo que han aprendido y continuar construyendo su confianza y habilidades en el mundo de la programación.'
            ]
          }
        ]
      },
      'videogame Design': {
        text: 'Nuestro módulo de Diseño de Videojuegos te sumerge en el fascinante mundo de la creación de mundos 3D y experiencias interactivas. A lo largo de la semana, aprenderás a diseñar un mundo 3D utilizando modelos, entornos y escenas, y en la segunda etapa, agregarás animaciones e interactividad a tus proyectos, experimentando con gravedad y colisiones.',

        bloques: [
          {
            title: 'Diseño de mundos 3D',
            content: [
              'En este bloque, los estudiantes aprenderán cómo diseñar un mundo 3D utilizando modelos, entornos y escenas. Se explorarán técnicas de modelado y texturizado, así como la creación de entornos realistas y convincentes que sumergirán a los jugadores en la experiencia del videojuego.',
              'Los estudiantes también aprenderán sobre la importancia de la iluminación y la atmósfera en la creación de un mundo 3D inmersivo, y cómo usar herramientas y técnicas de diseño para lograr una experiencia de juego envolvente y atractiva.'
            ]
          },
          {
            title: 'Animaciones e interactividad',
            content: [
              'En la segunda etapa, los estudiantes aprenderán a agregar animaciones e interactividad a sus proyectos de diseño de videojuegos. Se enseñarán conceptos clave como la animación de personajes, objetos y escenas, así como la implementación de interacciones del jugador y eventos en el juego.',
              'Además, se explorarán aspectos como la gravedad y las colisiones para mejorar la experiencia de juego. Los estudiantes aprenderán a ajustar estos elementos para crear desafíos y obstáculos emocionantes, lo que resultará en una experiencia de juego más profunda y memorable para los usuarios.'
            ]
          }
        ]
      },
      'videogame Creation': {
        text: 'Esta semana les permitirá aplicar todo lo aprendido en un entorno práctico y enriquecedor, mientras exploran nuevas áreas de interés y adquieren conocimientos adicionales para su futuro profesional.',
        bloques: [
          {
            title: 'Creación de videojuegos',
            content: [
              'Durante la tercera semana del curso, los alumnos tendrán la oportunidad de poner en práctica todo lo aprendido durante las dos primeras semanas, diseñando y creando sus propios videojuegos en 3D con realidad virtual y aumentada.',
              'Los estudiantes podrán experimentar y sumergirse en la creación de videojuegos clásicos como Nokia Snake, Flappy Bird y el multijugador Tic-Tac-Toe, utilizando las técnicas y herramientas aprendidas anteriormente en el curso.',
              'Durante este módulo, los estudiantes tendrán la oportunidad de dar rienda suelta a su creatividad y poner a prueba sus habilidades de diseño y programación para crear sus propios juegos únicos.']
          },
          {
            title: 'Masterclasses',
            content: [
              'Para impulsar aún más su creatividad y aprendizaje, el programa contará con participaciones de expertos que vienen a la escuela para compartir su experiencia y conocimientos con los alumnos.',
              'Cada día disfrutarán con inspiradoras masterclasses sobre temas apasionantes como emprendimiento, inteligencia artificial, el marketing digital y las últimas tendencias en tecnología, para fomentar su creatividad e impulsar sus habilidades en el desarrollo de videojuegos.']
          }
        ]
      }
    },
    profesores: 'summer-codecamp',
    admision: {
      items: [
        {
          title: 'Inscríbete',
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
    }
  }
}

export default bootcamp
