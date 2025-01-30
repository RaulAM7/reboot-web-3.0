/* eslint-disable */
const faqs = [
  {
    title: '¿Recibo un certificado al finalizar mis estudios?',
    text: [
      'Nuestra filosofía es muy práctica, literalmente: creemos que el valor está en lo que eres capaz de hacer y no lo que ponga en un papel. Entonces, daremos muchísima importancia a que al final del bootcamp tengas un portfolio de proyectos profesional a la altura de lo que las empresas del sector demandan. Igualmente, siempre damos un título que certifica que has cumplido con éxito los objetivos del bootcamp y que estás preparado/a para entrar al mercado laboral como desarrollador/a web Full-Stack. Este certificado podrás ponerlo en tu perfil de portales como LinkedIn, InfoJobs, etc.'
    ],
    includedIn: [
      'general'
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿Qué diferencia hay entre bootcamps, powercamps y summercamps?',
    text: [
      'El bootcamp es un curso intensivo que te ayuda a formarte como profesional del desarrollo web con el objetivo claro de conseguir un empleo.',
      'Los powercamp son cursos cortos para adquirir nuevas habilidades muy demandadas hoy en día, como el powercamp de Growth Marketing, o para especializarse en materias más complejas dentro de un perfil determinado, como el powercamp de React Native.',
      'Los summercamp son cursos cortos de programación para jóvenes donde podrán aprender desde cero las bases de la programación y crear su propio videojuego.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      'summer-codecamp'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title:
      '¿En qué se diferencian los powercamps de los cursos que encuentro en el mercado?',
    text: [
      'A diferencia de los cursos convencionales, los powercamps estan basados en la metodología Bootcamp. Un novedoso metodo educativo americano que permite a los/as estudiantes aprender de forma acelerada e intensiva, de forma totalmente práctica y utilizando metodologías ágiles. Los powercamps, al igual que los bootcamps, tienen un curriculum diseñado por ingeniería inversa, es decir, se crea a partir de las habilidades necesarias para trabajar en el mundo real y está constantemente actualizado al mercado.',
      'Todos nuestros instructores tienen una extensa experiencia internacional en los contenidos que enseñamos en Reboot Academy. Comparten la pasión de ayudar a cada estudiante a conseguir sus metas, dentro y fuera del aula. Ya solo con nuestro equipo interno el valor añadido del curso es enorme. Además, para cada tipología de curso contamos con ponentes invitados que imparten masterclasses, lo cual genera un contenido aún más completo, con ejemplo de casos reales y muy útiles para cada materia. Además, en Reboot Academy no solo impartimos los horarios de clase con docentes conectados en directo, sino también horarios para tutorías personalizadas para que el estudiente saque el mayor partido al curso.'
    ],
    includedIn: [
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿En qué idioma se imparten las clases?',
    text: [
      'La comunicación con el equipo docente de todos los bootcamps es en español. Sin embargo, como los lenguajes de programación son en inglés, los materiales utilizados durante todo el programa son en inglés.'
    ],
    includedIn: [
      'general',
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      'summer-codecamp'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿Qué material necesito para los cursos?',
    text: [
      'Necesitas tener tu propio ordenador. Después de los cursos queremos que todas las herramientas y proyectos que hayas creado te acompañen para siempre. Puedes trabajar con sistemas operativos de Mac, Windows y Linux, siempre que tengan  al menos 6 GB de memoria.'
    ],
    includedIn: ['full-stack', 'full-stack-ocupados'],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿Cómo es el proceso de admisión?',
    text: [
      'Para inscribirte en cualquiera de nuestros programas, primero debes enviar un formulario de solicitud. Luego de revisarlo, te invitaremos a una entrevista técnica y, posteriormente, a una personal. Si resultas seleccionadx y aceptas la plaza, recibirás el prework (unas 60 horas de contenido) para que practiques antes de iniciar el bootcamp. De esta manera, llegarás bien preparadx para el comienzo.'
    ],
    includedIn: [
      'general',
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      'summer-codecamp'
    ],
    category: 'Admisiones'
  },
  {
    title: '¿Cuánto dura el proceso de admisión y cuándo sabré la respuesta?',
    text: [
      'El proceso de solicitud puede durar una semana o más. Tras la entrevista, la mayoría de candidatos/as reciben una respuesta dentro de los siguientes 5 días hábiles.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Admisiones'
  },
  {
    title: '¿Se requieren conocimientos previos para ser admitido?',
    text: [
      'Nuestro bootcamp está diseñado para ser accesible tanto para principiantes como para personas con experiencia en programación. No es necesario tener conocimientos previos, pero sí una gran motivación y compromiso. Prepárate para un aprendizaje intensivo, donde desarrollarás habilidades técnicas y crecerás tanto personal como profesionalmente.'
    ],
    includedIn: [
      'full-stack',
      'full-stack-desempleados',
      'full-stack-ocupados',
      'wise',
      'e-commerce'
    ],
    category: 'Admisiones'
  },
  {
    title:
      '¿Qué conocimientos previos necesito para inscribirme en el curso de Inteligencia Artificial?',
    text: [
      'Nuestro programa está diseñado para ser accesible incluso para aquellos sin experiencia previa en IA. Sin embargo, es recomendable tener una comprensión básica de matemáticas y programación para aprovechar al máximo el contenido del curso.'
    ],
    includedIn: ['ia'],
    category: 'Admisiones'
  },
  {
    title: '¿Qué certificación obtendré al finalizar el curso?',
    text: [
      'Al completar con éxito el curso, recibirás un certificado que acredita tus competencias en el bootcamp cursado, respaldado por Reboot Academy.'
    ],
    includedIn: ['ia', 'full-stack-desempleados', 'e-commerce'],
    category: 'Admisiones'
  },
  {
    title: '¿Qué tipo de soporte recibiré durante el curso?',
    text: [
      'Contarás con el apoyo de instructores experimentados, acceso a recursos en línea y la oportunidad de participar en grupos de estudio para facilitar tu aprendizaje.'
    ],
    includedIn: ['ia', 'full-stack-desempleados', 'e-commerce'],
    category: 'Admisiones'
  },
  {
    title:
      '¿Qué oportunadades laborales tendré el finalizar el bootcamp de Inteligencia Artificial?',
    text: [
      'Al finalizar, estarás preparado para desempeñar roles como Desarrollador de Software, Científico de Datos, Analista de Datos, entre otros. Además, tendrás acceso a nuestra bolsa de empleo y seguimiento post-bootcamp para ayudarte a conseguir tu primer empleo en el sector tecnológico.'
    ],
    includedIn: ['ia'],
    category: 'Admisiones'
  },
  {
    title:
      '¿Qué oportunidades laborales tendré al finalizar el curso de E-commerce?',
    text: [
      'Al completar el bootcamp, estarás preparado para desempeñar roles como Desarrollador Web para eCommerce y  Full-Stack Developer para tiendas online. Aprenderás a crear y optimizar plataformas de venta digital, integrando soluciones de pago, gestión de productos y experiencia de usuario para maximizar conversiones.'
    ],
    includedIn: ['e-commerce'],
    category: 'Admisiones'
  },
  {
    title: '¿Qué oportunidades laborales tendré al finalizar el curso?',
    text: [
      'Al completar el bootcamp, estarás preparado para desempeñar roles como Desarrollador Web Full-Stack, Frontend Developer o Backend Developer. Aprenderás las tecnologías más demandadas en el sector, lo que te permitirá trabajar tanto en startups como en grandes empresas.'
    ],
    includedIn: ['full-stack-desempleados'],
    category: 'Admisiones'
  },
  {
    title: '¿Qué diferencia a este curso de otros programas disponibles?',
    text: [
      'Nuestro enfoque práctico, combinado con instructores experimentados y una sólida red de empleadores, te brinda una formación integral y orientada al mercado laboral actual.'
    ],
    includedIn: ['ia', 'full-stack-desempleados', 'e-commerce'],
    category: 'Admisiones'
  },
  {
    title: '¿Necesito un portátil? ¿Qué material tengo que llevar a clase?',
    text: [
      'Sí. Necesitas traer tu propio ordenador portátil a la clase. Después de todo, serás un desarrollador/a, por lo que queremos que todas las herramientas y proyectos que hayas creado te acompañen después del bootcamp. Admitimos máquinas basadas en Mac, Windows y Linux, pero recomendamos al menos 6 GB de memoria. Necesitarás auriculares para acceder al contenido de video dentro de nuestra plataforma de aprendizaje. Nosotros proporcionamos todo lo que necesitarás: sillas cómodas, áreas de trabajo individuales y monitores externos.'
    ],
    includedIn: ['full-stack', 'full-stack-ocupados'],
    category: 'Admisiones'
  },
  {
    title: '¿Necesito un portátil? ¿Qué material tengo que llevar a clase?',
    text: [
      'No, le proporcionamos todo lo que necesita: ordenador portátil, sillas cómodas, zonas de trabajo individuales y monitores externos.'
    ],
    includedIn: ['full-stack', 'full-stack-desempleados', 'e-commerce', 'ia'],
    category: 'Admissions'
  },
  {
    title: '¿Aceptan estudiantes que no sean de Canarias?',
    text: [
      'Los cursos privados están abiertos a personas de cualquier procedencia. Sin embargo, para acceder a los cursos subvencionados, es esencial que los candidatos residan en Canarias.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-desempleados',
      // 'full-stack-ocupados',
      // 'ia',
      // 'e-commerce'
      // 'digital-product-design'
    ],
    category: 'Admisiones'
  },
  {
    title: '¿Se imparten diferentes lenguajes de programación?',
    text: [
      'Como lenguaje de programación se imparte Javascript, aunque también se ven otros tipos de lenguaje como HTML y CSS. Y por supuesto, dentro de cada una se imparten sus diferentes variantes. Por ejemplo, Node JS, Express JS, Sequelize, React, entre otras.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿Si algún estudiante se queda atrás es expulsado?',
    text: [
      'Hacemos todo lo posible para apoyar a cada estudiantes que se esté quedando atrás con ayuda adicional y tutorías para que esté al día. Queremos que todos/as alcancen el éxito y trabajaremos muy duro para apoyarles a través del programa.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿Cuántos/as estudiantes hay por clase?',
    text: [
      'Apostamos por las clases con grupos reducidos de entre 6 y 12 personas, pues es muy importante dedicar tiempo individualizado y exclusivo a cada uno de los/as estudiantes. Esto es así, sobretodo, en la semana de proyectos, donde es clave la labor de coaching y orientación técnica por parte de los/as docentes para sacar adelante los trabajos de cada uno, pues van a formar parte de su portfolio final.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿En cuántos proyectos y ejercicios trabajaré durante el curso?',
    text: [
      'Esto variará según el programa. Pero como tenemos un plan de estudios basado en proyectos, ¡te garantizamos que comenzarás a programar desde el primer día! A lo largo del bootcamp de programación, desarrollarás más de 15 prácticas tecnológicas y 4 proyectos reales.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-desempleados',
      // 'full-stack-ocupados',
      // 'ia',
      // 'e-commerce'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿Cuándo es la graduación?',
    text: [
      'El último día del bootcamp, llevaremos a cabo una ceremonia de graduación para los/as estudiantes. Este evento está destinado a celebrar los logros, perseverancia y crecimiento profesional. Después de meses de programación, es un soplo de aire fresco y el momento idóneo para dar el salto al mercado laboral, que es un nuevo desafío en sí mismo. El día de la graduación se llevará a cabo durante la última semana del bootcamp.',
      'Los estudiantes tendrán la oportunidad de mostrar los proyectos que han construido desde cero durante el curso frente a sus compañeros/as de clase, amigos, familiares e invitados especiales como empresas reputadas en busca de talento.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿Hay un examen final?',
    text: [
      'No. Lo que sí realizarás será un proyecto final que desarrollarás a lo largo de todo el bootcamp.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'summer-codecamp'
      'wise'
    ],
    category: 'Sobre los bootcamps'
  },
  {
    title: '¿Ofrecen opciones de financiación?',
    text: [
      'En Reboot Academy estamos comprometidas/os a ofrecer la mayor ayuda posible para que todos/as los/as candidatos/as puedan convertirse en estudiantes de nuestros cursos. Nos hemos asociado con instituciones financieras de alto nivel para ofrecer a los/as aspirantes calificados/as préstamos con tasas de interés muy bajas.'
    ],
    includedIn: [
      // 'general'
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financiación y becas'
  },
  {
    title: '¿Ofrecen becas?',
    text: [
      'Sí. Reboot Academy cree que todo el mundo debe tener acceso a cursos del más alto nivel educativo en el planeta. Por eso ofrecemos becas generales de apoyo económico, y a veces, muchas empresas deciden invertir en la formación de Reboot Academy y ofrecemos becas especiales. ¡Infórmate de las becas que hay actualmente y hazte con la tuya!'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financiación y becas'
  },
  {
    title: '¿Puedo solicitar más de una beca?',
    text: [
      'Sí puedes solicitar más de una beca, pero estas no serán acumulables. Debido a la financiación limitada en nuestro fondo de becas, los/as estudiantes están limitados a una beca por persona.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financiación y becas'
  },
  {
    title: '¿Cuándo es el plazo de presentación de becas?',
    text: [
      'Debido a la alta demanda y la financiación limitada, alentamos a los/as estudiantes a solicitar sus becas lo antes posible.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financiación y becas'
  },
  {
    title: 'Si me otorgan una beca, ¿cómo la recibiré?',
    text: [
      'Nuestro departamento de contabilidad deducirá directamente su beca del pago total de la matrícula.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financiación y becas'
  },
  {
    title: '¿Cuándo debo pagar la matrícula?',
    text: [
      'Las cantidades y fechas de pago variarán según el programa. Ten en cuenta que para todos los bootcamps, el primer pago del depósito es lo que desbloquea el prework antes de comenzar el curso.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Financiación y becas'
  },
  {
    title: '¿Cómo crearé mi red de contactos profesional?',
    text: [
      'Tus objetivos son nuestros también. Es por eso por lo que hemos construido una red de empresas colaboradoras tanto locales como internacionales, así como seleccionadores técnicos, que se asegurarán de que recibas una gran variedad de oportunidades laborales al finalizar el curso.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'Sobre el currículum'
  },
  {
    title: '13 o 20  semanas es muy poco tiempo, ¿cuánto aprenderé realmente?',
    text: [
      'Podemos decir que, al principio, la mayoria de nuestros/as estudiantes dudan de lo que pueden lograr al final del programa. Sin embargo, a medida que avanza el bootcamp, nuestros/as estudiantes ganan confianza rápidamente a medida que se ven resolviendo problemas reales, creando aplicaciones web avanzadas y pensando como verdaderos desarrolladores de software.',
      'Si dedicas el tiempo, trabajas duro y estás absolutamente hambriento por aprender y desarrollarte personal y profesionalmente, te garantizamos que encontrarás el éxito dentro del bootcamp que elijas.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'Sobre el currículum'
  },
  {
    title: '¿Qué tipo de proyectos desarrollan los estudiantes?',
    text: [
      'Animamos a los/as estudiantes a que presenten ideas de proyectos porque generalmente trabajan más duro en las cosas que les apasiona. Si no tienes una idea, no te preocupes. Te ayudaremos a decidir una.',
      'Cada proyecto se revisa para garantizar que no sea demasiado fácil ni demasiado difícil, y que refleje adecuadamente lo que vas a aprender. Cada proyecto se construirá en aproximadamente una semana, desde la etapa de diseño / maquetación y escalar la base de datos, hasta conectar el back-end para una funcionalidad completa.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre el currículum'
  },
  {
    title: '¿Ofrecen apoyo después de finalizar el bootcamp?',
    text: [
      'Nuestro equipo se asegurará de que tengas un currículum digno de ver, desarrollaremos tu propia marca personal y la trabajaremos con tus perfiles en redes sociales. Esto implica también identificar qué puestos y empresas se alinean con el trabajo con el que sueñas. ¿Quieres unirte a una empresa local o formar parte de un gran equipo? ¿Quieres trabajar en remoto y ser un nómada digital? ¿Preparado para ir a Asia? ¡Estamos contigo!',
      'Tras finalizar el bootcamp recibirás consejos prácticos sobre cómo aprovechar tu propia red social y construir relaciones fuertes y duraderas que te acompañarán toda la vida. Ya sea en persona o de forma remota, para prepararse una entrevista o para impulsar un negocio, nuestros/as estudiantes tienen acceso a nuestros servicios de apoyo profesional.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'Sobre el currículum'
  },
  {
    title: '¿Cuánto tardaré después del bootcamp en conseguir trabajo?',
    text: [
      'Esto depende de cada uno. Sin embargo, en general, se estima que de dos a tres meses es lo que se puede tardar en encontrar un trabajo dentro del sector después del bootcamp. Este tiempo es el considerado necesario para generar o mejorar el CV, para iniciar el contacto con la red profesional creada durante el bootcamp para concertar entrevistas, seguir practicando para mejorar lo aprendido, etc.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design'
    ],
    category: 'General'
  },
  {
    title: '¿Ofrecen bootcamps a tiempo parcial?',
    text: [
      '¡Sí! Ofrecemos bootcamps a tiempo parcial como alternativa al full-time, porque entendemos que muchas personas tienen que compaginar sus estudios con otras responsabilidades. Estos son: Full-Stack Web Developer, Data Scientist, Marketing Growth Haching, UX/UI Design.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design'
    ],
    category: 'General'
  },
  {
    title: '¿De qué van las masterclasses?',
    text: [
      'Hemos alineado un impresionante grupo de ponentes, líderes de tecnología en empresas punteras, que vendrán al campus para enseñarte lo que significa trabajar en tecnología de verdad. #SinFiltros #SinRollos Aprenderás cómo trabajan desarrolladores tanto en sociedades multinacionales como en startups distribuidas, cómo es un día típico para sus ingenieros o qué buscan estas empresas en desarrolladores que entran al mercado.'
    ],
    includedIn: [
      // 'full-stack',
      // 'digital-product-design'
    ],
    category: 'General'
  },
  {
    title: '¿Existe un código de conducta para estudiantes y staff?',
    text: [
      'Sí. Existen unas normas que se deben cumplir para una buena convivencia entre estudiantes, staff, y resto de personas del edificio.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'General'
  },
  {
    title: '¿Por qué elegir Reboot Academy?',
    text: [
      'Sé parte de la revolución tecnológica, aprenderás lo que realmente importa sin necesidad de conocimientos previos.',
      'Todos nuestros instructores tienen una extensa experiencia internacional en los contenidos que enseñamos en Reboot Academy. Comparten la pasión de ayudar a los/as estudiantes a conseguir sus metas, dentro y fuera del aula. Además, para cada tipo de curso contamos con ponentes expertos/as que imparten masterclases, lo cual genera un contenido aún más completo, con ejemplo de casos reales y muy útiles para cada materia. Además, en Reboot Academy no solo impartimos los horarios de clase con los/as docentes conectados en directo, sino también horarios para tutorías personalizadas para que cada estudiante saque el mayor partido al curso.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre Reboot Academy'
  },
  {
    title: '¿Qué es Reboot Academy?',
    text: [
      'Reboot Academy imparte un bootcamp de programación único en el mundo, que integra Tecnología, Diseño y Negocio de forma holística. Es el primer bootcamp de Canarias con alcance mundial. Mediante un programa intensivo y multidisciplinar, tiene como objetivo formar a personas con talento y convertirlos en los programadores del futuro.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre Reboot Academy'
  },
  {
    title: '¿Por qué nace Reboot Academy?',
    text: [
      'Tras más de 20 años dirigiendo equipos tecnológicos en multinacionales y startups de Europa y Asia, el director de Reboot Academy, Fer Martín, ha podido ver como hay un mercado que demanda cada vez más puestos tecnológicos, con profesiones de prestigio con sueldos por encima de la media. Por eso nace Reboot Academy, para formar a quienes serán los desarrolladores y las desarrolladoras más demandadas del futuro, capaces de trabajar en remoto para empresas internacionales.'
    ],
    includedIn: [
      // 'full-stack',
      // 'full-stack-mobile',
      // 'digital-product-design',
      // 'summer-codecamp'
    ],
    category: 'Sobre Reboot Academy'
  },
  {
    title: '¿Son necesarios conocimientos previos?',
    text: [
      'Se asumirá que los/as estudiantes tienen conocimientos básicos de SEO y SEM, así como experiencia básica con las herramientas Google Analytics, Google Ads, Facebook Ads, Search Console y alguna otra específica (Semrush, Ahrefs, Sistrix, Screaming frog, etc).',
      'Además, se necesita experiencia previa en desarrollo de campañas de Marketing Digital.'
    ],
    includedIn: ['digital-product-design'],
    category: 'Bootcamp Digital Product Desing'
  },
  {
    title: '¿Necesito tener algo instalado en el ordenador?',
    text: [
      'Se utilizará el navegador Chrome y otro con base Chromium para la instalación de extensiones.',
      'Se trabajará sobre herramientas en la nube sin necesidad de tener software de terceros instalados en el equipo.'
    ],
    includedIn: ['digital-product-design'],
    category: 'Bootcamp Digital Product Desing'
  },
  {
    title: '¿Será un curso práctico o teórico?',
    text: [
      'El powercamp tendrá un modelo híbrido. El objetivo será que aprendan y para ello lo mejor es practicar y aplicar los conceptos, partiendo inicialmente de una parte teórica que permita conocer las bases fundamentales.'
    ],
    includedIn: ['digital-product-design'],
    category: 'Bootcamp Digital Product Desing'
  },
  {
    title: '¿Se realizará algún proyecto final?',
    text: [
      'El/la estudiante podrá trabajar sobre un proyecto propio si así lo desea, pero el curso se centrará en trabajar sobre diferentes casos prácticos y escenarios para tener una visión más global.'
    ],
    includedIn: ['digital-product-design'],
    category: 'Bootcamp Digital Product Desing'
  },
  {
    title: '¿Qué es el Kit Digital?',
    text: [
      'Kit Digital es una iniciativa del Gobierno de España gestionada por Red.es que tiene como objetivo promover la digitalización de pequeñas empresas, microempresas y autónomos, con ayudas para la adopción de soluciones digitales que aumenten su competitividad y contribuir a modernizar el tejido productivo español. El programa está dotado con un presupuesto de 3.067 millones de euros, financiado por la Unión Europea a través de los fondos NextGenerationEU, en el marco del Plan de Recuperación, Transformación y Resiliencia, la agenda España Digital 2025 y el Plan de Digitalización de Pymes 2021 - 2025, y tiene el objetivo de digitalizar a pymes y autónomos de todos los sectores productivos en todo el territorio nacional durante los próximos tres años.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: '¿Quiénes pueden ser benficiaros del Kit Digital?',
    text: [
      'La ayuda Kit Digital va dirigida a pequeñas empresas, microempresas y trabajadores autónomos de cualquier sector que quieran o necesiten unirse al cambio digital para mejorar y agilizar las tareas diarias de su empresa.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: '¿Puedo contratar varias soluciones de digitalización?',
    text: [
      'Sí, una vez concedida la ayuda del Kit Digital, la empresa beneficiaria tiene 6 meses para gastarla en hasta 5 servicios de 1 año de duración. La idea del programa es financiar varias soluciones digitales, siempre que no superen el importe máximo de la ayuda.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: '¿Caduca el bono del Kit Digital?',
    text: [
      'Si, cada bono tiene una fecha de caducidad. Si eres empresa beneficiaria del Kit Digital, tienes 6 meses para canjearlo desde el momento en que se te concede..'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: '¿Es posible escoger más de una solución tecnolóica por categoría?',
    text: [
      'No, pero se pueden seleccionar diversas soluciones digitales de categorías diferentes. Además, un Agente Digitalizador puede formar parte de diferentes categorías de soluciones según los servicios que ofrezca. En cambio, sí que puede solicitar el bono digital para varias soluciones de digitalización de diferentes categorías, por ejemplo: renovar la página web, poner en marcha una tienda online, implantar un CRM y contratar copias de seguridad en la nube (4 categorías distintas) siempre teniendo en cuenta que el importe máximo del bono digital es de 12.000 €.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: '¿Puedo mejorar una solución o servicio del que ya dispongo?',
    text: [
      'Puedes canjear tu bono digital para adquirir un nuevo servicio digital que no tenías previamente o para mejorar un servicio digital ya implementado, siempre y cuando suponga una «mejora funcional», vinculada a «que la solución sustituida no cumpliera con alguno de los requisitos mínimos exigidos», según indica la convocatoria.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title:
      'Si tengo más de una empresa, ¿puedo solicitar un bono para cada una de ellas?',
    text: [
      'Si eres autónomo, solo puedes presentar un único bono. Pero, si tienes varias empresas, puedes solicitar un bono para cada una de ellas.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: '¿Es posible ser beneficiario y agente digitalizador?',
    text: [
      'Esta es una de las preguntas frecuentes sobre el Kit Digital que más escuchamos. No, no es posible ser empresa beneficiaria y agente digitalizador.'
    ],
    includedIn: ['kit-digital'],
    category: 'Kit Digital'
  },
  {
    title: '¿A quién va dirigida esta formación?',
    text: [
      'Esta edición es exclusivamente para mujeres en situación de desempleo.'
    ],
    includedIn: ['wise'],
    category: 'Sobre los bootcamps'
  }
]

export default faqs
