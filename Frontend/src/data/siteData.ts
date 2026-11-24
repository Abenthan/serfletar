/* Contenido extraido del sitio actual serfletar.com y adaptado al nuevo diseno.
   Cifras de flota, cobertura y experiencia confirmadas por el cliente el 2026-11-20.
   Textos de las 9 landings y los 5 articulos aprobados por el cliente el 2026-11-20. */

export const COMPANY = {
  name: 'Serfletar',
  legalName: 'Serfletar S.A.S.',
  slogan: 'Transporte y Logística Empresarial',
  whatsapp: '+57 301 385 06 85',
  email: 'comercial@serfletar.com',
  address: 'Medellín, Antioquia, Colombia',
  addressFull: 'Carrera 46 #32-90, Medellín, Antioquia, Colombia',
  siteUrl: 'https://serfletar.com',
  experienceYears: 15,
} as const;

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const HERO = {
  title: 'Movemos tu negocio con confianza',
  subtitle:
    'Transporte de carga terrestre a nivel nacional: masivo, semi masivo y distribución urbana para empresas en Colombia.',
  ctaPrimary: 'Solicitar servicio',
  ctaSecondary: 'Conocer nuestros servicios',
} as const;

export const SERVICES = [
  {
    id: 1,
    slug: 'transporte-carga-masiva',
    title: 'Transporte de Carga Masiva',
    description:
      'Traslado de grandes volúmenes de mercancía a nivel nacional con flota propia y fidelizada, garantizando disponibilidad y cumplimiento.',
    icon: 'masivo',
  },
  {
    id: 2,
    slug: 'distribucion-corporativa',
    title: 'Distribución Corporativa de Mercancías',
    description:
      'Distribución urbana y metropolitana de mercancías con rutas eficientes y entregas puntuales en la zona de influencia de tu empresa.',
    icon: 'distribucion',
  },
  {
    id: 3,
    slug: 'desembalaje-contenedores-itr',
    title: 'Desembalaje de Contenedores (ITR)',
    description:
      'Operaciones especializadas de desembalaje y nacionalización de contenedores de importación con personal capacitado.',
    icon: 'contenedor',
  },
  {
    id: 4,
    slug: 'modalidad-dta',
    title: 'Transporte de Mercancías Modalidad DTA',
    description:
      'Traslado seguro de mercancías bajo la modalidad de Distribución de Tránsito Aduanero, cumpliendo la normativa vigente.',
    icon: 'dta',
  },
  {
    id: 5,
    slug: 'servicios-integrales-carga',
    title: 'Servicios Integrales a la Carga',
    description:
      'Soluciones logísticas completas para tu operación: coordinación, control y seguimiento de la carga de principio a fin.',
    icon: 'integral',
  },
  {
    id: 6,
    slug: 'contenedores-vacios',
    title: 'Transporte de Contenedores Vacíos',
    description:
      'Movilización de contenedores vacíos entre patios, puertos y clientes, con disponibilidad oportuna para tu operación.',
    icon: 'contenedor_vacio',
  },
  {
    id: 7,
    slug: 'vehiculo-con-conductor',
    title: 'Suministro de Vehículo de Carga con Conductor',
    description:
      'Vehículos de toda denominación con conductor calificado para atender la demanda específica de tu operación logística.',
    icon: 'vehiculo',
  },
  {
    id: 8,
    slug: 'modalidad-otm',
    title: 'Transporte de Mercancías Modalidad OTM',
    description:
      'Operación de Tránsito Multicultural para el movimiento de mercancías con control aduanero y trazabilidad integral.',
    icon: 'otm',
  },
  {
    id: 9,
    slug: 'poliza-amparo-mercancias',
    title: 'Póliza para Amparo de tus Mercancías',
    description:
      'Protección específica para tu carga durante el transporte, garantizando la tranquilidad de tu operación.',
    icon: 'poliza',
  },
] as const;

export const SERVICE_CONTENT = {
  'transporte-carga-masiva': {
    metaTitle: 'Transporte de Carga Masiva a Nivel Nacional | Serfletar',
    metaDescription:
      'Traslado de grandes volúmenes de mercancía a nivel nacional con flota propia y fidelizada, disponibilidad y cumplimiento en cada despacho.',
    h1: 'Transporte de carga masiva que acompaña el ritmo de tu negocio',
    subtitle:
      'Movemos grandes volúmenes de mercancía a nivel nacional con flota propia y fidelizada, garantizando disponibilidad y cumplimiento.',
    paragraphs: [
      'Cuando tu operación mueve volúmenes altos, cada despacho cuenta. En Serfletar coordinamos el traslado de carga masiva a nivel nacional con un parque automotor propio y una amplia flota fidelizada, de modo que tu mercancía tenga vehículo disponible cuando lo necesita.',
      'Trabajamos bajo mejoramiento continuo, seguridad en el transporte y calidad de la información en cada operación. Con más de 15 años de experiencia y cobertura en todo el territorio colombiano, tu carga avanza con un aliado que responde.',
    ],
    benefits: [
      'Flota propia y fidelizada de toda denominación.',
      'Cobertura nacional con +100 vehículos disponibles.',
      'Más de 15 años prestando servicio a empresas del país.',
    ],
  },
  'distribucion-corporativa': {
    metaTitle: 'Distribución Corporativa de Mercancías | Serfletar',
    metaDescription:
      'Distribución urbana y metropolitana con rutas eficientes y entregas puntuales en la zona de influencia de tu empresa.',
    h1: 'Distribución corporativa que llega cuando tu cliente la espera',
    subtitle:
      'Distribución urbana y metropolitana de mercancías con rutas eficientes y entregas puntuales en la zona de influencia de tu empresa.',
    paragraphs: [
      'La última milla es la cara visible de tu operación. Organizamos la distribución corporativa con rutas eficientes para que tus entregas lleguen puntuales y tu empresa mantenga la promesa que hace a sus clientes.',
      'Operamos distribución urbana en el área metropolitana del Valle de Aburrá y cobertura nacional en el resto del país, con profesionales integrales en logística y vehículos adaptados a cada necesidad de carga.',
    ],
    benefits: [
      'Rutas eficientes y entregas puntuales.',
      'Distribución urbana en el Valle de Aburrá y cobertura nacional.',
      'Mejoramiento continuo y calidad de la información en cada entrega.',
    ],
  },
  'desembalaje-contenedores-itr': {
    metaTitle: 'Desembalaje de Contenedores (ITR) | Serfletar',
    metaDescription:
      'Operaciones especializadas de desembalaje y nacionalización de contenedores de importación con personal capacitado.',
    h1: 'Desembalaje de contenedores con personal capacitado',
    subtitle:
      'Operaciones especializadas de desembalaje y nacionalización de contenedores de importación con personal capacitado.',
    paragraphs: [
      'Tu importación no termina cuando el contenedor llega. En Serfletar realizamos el desembalaje y la nacionalización con personal capacitado, cuidando la integridad de la mercancía y el orden de la operación desde el primer momento.',
      'Es un servicio que se integra con nuestras modalidades de transporte, para que el contenido del contenedor continúe su recorrido sin reprocesos ni pérdida de información.',
    ],
    benefits: [
      'Personal capacitado para operaciones especializadas.',
      'Coordinación con el transporte de la carga.',
      'Seguridad y calidad de la información en cada operación.',
    ],
  },
  'modalidad-dta': {
    metaTitle: 'Transporte Modalidad DTA | Serfletar',
    metaDescription:
      'Traslado seguro de mercancías bajo la modalidad de Distribución de Tránsito Aduanero, cumpliendo la normativa vigente.',
    h1: 'Transporte en modalidad DTA con cumplimiento y seguridad',
    subtitle:
      'Traslado seguro de mercancías bajo la modalidad de Distribución de Tránsito Aduanero, cumpliendo la normativa vigente.',
    paragraphs: [
      'Las mercancías bajo modalidad DTA demandan un traslado ordenado y apegado a la normativa vigente. En Serfletar atendemos este movimiento con procesos de seguridad en el transporte y trazabilidad de la información que acompaña cada operación.',
      'Nuestros profesionales integrales en logística coordinan el servicio para que el cumplimiento no se convierta en un cuello de botella para tu cadena de suministro.',
    ],
    benefits: [
      'Cumplimiento de la normativa vigente.',
      'Seguridad en el transporte y mejoramiento continuo.',
      'Más de 15 años de experiencia en carga terrestre.',
    ],
  },
  'servicios-integrales-carga': {
    metaTitle: 'Servicios Integrales a la Carga | Serfletar',
    metaDescription:
      'Soluciones logísticas completas: coordinación, control y seguimiento de tu carga de principio a fin.',
    h1: 'Una sola coordinación para toda tu operación de carga',
    subtitle:
      'Soluciones logísticas completas para tu operación: coordinación, control y seguimiento de la carga de principio a fin.',
    paragraphs: [
      'Cuando intervienen varios servicios, lo más costoso suele ser la coordinación. Nuestros servicios integrales reúnen la planeación, el control y el seguimiento de tu carga en un solo aliado, de principio a fin.',
      'Apoyamos la operación con profesionales integrales en logística, flota propia y fidelizada y calidad de la información, para que tengas visibilidad y continuidad en cada tramo del recorrido.',
    ],
    benefits: [
      'Coordinación, control y seguimiento en un solo punto.',
      'Flota de toda denominación según la necesidad.',
      'Mejoramiento continuo y seguridad en cada operación.',
    ],
  },
  'contenedores-vacios': {
    metaTitle: 'Transporte de Contenedores Vacíos | Serfletar',
    metaDescription:
      'Movilización de contenedores vacíos entre patios, puertos y clientes con disponibilidad oportuna.',
    h1: 'Contenedores vacíos en movimiento, sin frenar tu operación',
    subtitle:
      'Movilización de contenedores vacíos entre patios, puertos y clientes, con disponibilidad oportuna para tu operación.',
    paragraphs: [
      'El retorno y la reposición de contenedores vacíos impactan directamente tus tiempos. Movilizamos unidades entre patios, puertos y clientes con la disponibilidad que tu programación requiere.',
      'Contamos con vehículos de toda denominación y una flota fidelizada que nos permite responder a ventanas de operación ajustadas, dentro de nuestra cobertura nacional.',
    ],
    benefits: [
      'Disponibilidad oportuna de vehículos.',
      'Flota propia y fidelizada de toda denominación.',
      'Cobertura en todo el territorio colombiano.',
    ],
  },
  'vehiculo-con-conductor': {
    metaTitle: 'Vehículo de Carga con Conductor | Serfletar',
    metaDescription:
      'Vehículos de toda denominación con conductor calificado para la demanda específica de tu operación logística.',
    h1: 'El vehículo y el conductor que tu operación necesita',
    subtitle:
      'Vehículos de toda denominación con conductor calificado para atender la demanda específica de tu operación logística.',
    paragraphs: [
      'No todas las operaciones requieren el mismo vehículo. Ponemos a tu disposición motorizados, van de carga, turbo, sencillo, doble troque, mini mula y tractomula, con conductor calificado, para ajustarnos a la demanda específica de tu operación.',
      'Es una alternativa flexible para atender picos de actividad o necesidades puntuales, con el respaldo de más de 15 años de experiencia en transporte de carga terrestre.',
    ],
    benefits: [
      'Vehículos de toda denominación.',
      'Conductor calificado incluido.',
      'Flota propia y fidelizada con disponibilidad.',
    ],
  },
  'modalidad-otm': {
    metaTitle: 'Transporte Modalidad OTM | Serfletar',
    metaDescription:
      'Operación de Tránsito Multicultural para el movimiento de mercancías con control aduanero y trazabilidad integral.',
    h1: 'Modalidad OTM con control y trazabilidad integral',
    subtitle:
      'Operación de Tránsito Multicultural para el movimiento de mercancías con control aduanero y trazabilidad integral.',
    paragraphs: [
      'Atendemos el movimiento de mercancías en modalidad OTM con control aduanero y trazabilidad integral, para que la información acompañe a la carga durante todo el recorrido.',
      'La calidad de la información y la seguridad en el transporte son parte de nuestro servicio desde hace más de 15 años, y se reflejan en la forma en que registramos y controlamos cada operación.',
    ],
    benefits: [
      'Control aduanero y trazabilidad integral.',
      'Calidad de la información en cada tramo.',
      'Profesionales integrales en logística.',
    ],
  },
  'poliza-amparo-mercancias': {
    metaTitle: 'Póliza para Amparo de tus Mercancías | Serfletar',
    metaDescription:
      'Protección específica para tu carga durante el transporte, para la tranquilidad de tu operación.',
    h1: 'Tu carga protegida durante todo el transporte',
    subtitle:
      'Protección específica para tu carga durante el transporte, garantizando la tranquilidad de tu operación.',
    paragraphs: [
      'Además de mover tu mercancía, puedes contar con una protección específica para ella durante el transporte. Es una capa adicional de tranquilidad para tu operación mientras la carga está en camino.',
      'Se integra con nuestros servicios de transporte para que la cobertura y la logística avancen de la mano, con la seguridad y el mejoramiento continuo que aplicamos a cada servicio.',
    ],
    benefits: [
      'Protección específica para la carga en tránsito.',
      'Integración con el servicio de transporte.',
      'Seguridad y calidad de la información en cada operación.',
    ],
  },
} as const;

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: 'Experiencia Comprobada',
    description: 'Más de 15 años prestando servicios de transporte de carga terrestre a empresas de todo el país.',
    value: '+15',
    unit: 'años',
  },
  {
    id: 2,
    title: 'Flota Propia y Fidelizada',
    description: 'Parque automotor propio y amplia flota aliada de toda denominación, disponible en todo momento.',
    value: '+100',
    unit: 'vehículos',
  },
  {
    id: 3,
    title: 'Cobertura Nacional',
    description: 'Operamos en todo el territorio colombiano, con distribución urbana en el Valle de Aburrá.',
    value: '100%',
    unit: 'territorio',
  },
  {
    id: 4,
    title: 'Servicio Seguro y Confiable',
    description: 'Seguridad en el transporte, mejoramiento continuo y calidad de la información en cada operación.',
    value: '24/7',
    unit: 'operación',
  },
] as const;

export const COVERAGE_CITIES = [
  'Medellín', 'Bogotá', 'Cali', 'Barranquilla', 'Bucaramanga', 'Pereira',
  'Manizales', 'Ibagué', 'Neiva', 'Santa Marta', 'Cartagena', 'Cúcuta', 'Otra ciudad',
] as const;

export const COVERAGE_MAP_POINTS = [
  { city: 'Medellín', lat: 6.2442, lon: -75.5812, hub: true },
  { city: 'Bogotá', lat: 4.711, lon: -74.0721, hub: false },
  { city: 'Cali', lat: 3.4516, lon: -76.532, hub: false },
  { city: 'Barranquilla', lat: 10.9685, lon: -74.7813, hub: false },
  { city: 'Bucaramanga', lat: 7.1193, lon: -73.1228, hub: false },
  { city: 'Pereira', lat: 4.8143, lon: -75.6946, hub: false },
  { city: 'Manizales', lat: 5.0689, lon: -75.5174, hub: false },
  { city: 'Ibagué', lat: 4.4389, lon: -75.2322, hub: false },
  { city: 'Neiva', lat: 2.9273, lon: -75.2889, hub: false },
  { city: 'Santa Marta', lat: 11.2408, lon: -74.199, hub: false },
  { city: 'Cartagena', lat: 10.391, lon: -75.4794, hub: false },
  { city: 'Cúcuta', lat: 7.8939, lon: -72.5039, hub: false },
] as const;

export const ABOUT = {
  title: 'Sobre Serfletar',
  paragraph1:
    'Serfletar S.A.S. es una empresa con más de 15 años de experiencia en la prestación de servicios de transporte de carga terrestre a nivel nacional, en las modalidades masiva, semi masiva y distribución urbana en el área metropolitana del Valle de Aburrá.',
  paragraph2:
    'Nuestro servicio se basa en el mejoramiento continuo, la seguridad en el transporte y la calidad de la información. Para ello contamos con profesionales integrales en logística y un parque automotor propio con amplia flota fidelizada, que garantiza disponibilidad de vehículos de toda denominación: motorizados, van de carga, turbo, sencillo, doble troque, mini mula y tractomula.',
  paragraph3:
    'Nuestra misión es consolidarnos como el aliado logístico de las empresas colombianas, ofreciendo soluciones integrales que contribuyan al éxito de cada operación y construyendo relaciones de largo plazo basadas en la confianza.',
  mission:
    'Prestamos servicios de transporte de carga terrestre en todas sus modalidades, ofreciendo soluciones integrales que garanticen seguridad, puntualidad, eficiencia y economía en cada operación, contribuyendo al éxito logístico de nuestros clientes.',
  vision:
    'Consolidarnos como una solución integral a las necesidades logísticas del país, ofreciendo servicios de transporte de carga terrestre en todas sus modalidades: confiables, eficientes y adaptados a las exigencias del mercado.',
  values: [
    { title: 'Confianza', description: 'Cada envío es tratado con la máxima responsabilidad.' },
    { title: 'Seguridad', description: 'Estrictos protocolos para proteger tu mercancía.' },
    { title: 'Puntualidad', description: 'Cumplimos con los tiempos acordados.' },
    { title: 'Transparencia', description: 'Información clara y comunicación constante.' },
  ],
} as const;

export const CTA = {
  title: '¿Necesitas transporte para tu empresa?',
  subtitle: 'Contáctanos hoy y recibe una propuesta personalizada para tus necesidades logísticas.',
  ctaText: 'Solicitar cotización',
} as const;

export const SERVICE_LANDING = {
  label: 'Servicios',
  primaryCta: 'Solicitar cotización',
  secondaryCta: 'Ver todos los servicios',
  benefitsTitle: 'Por qué con Serfletar',
  othersTitle: 'Otros servicios',
  notFoundTitle: 'Servicio no encontrado',
  notFoundDescription: 'El servicio que buscas no existe o ha cambiado de ubicación.',
} as const;

export const NOSOTROS = {
  title: 'Nosotros | Serfletar S.A.S.',
  description:
    'Serfletar S.A.S.: más de 15 años de experiencia en transporte de carga terrestre a nivel nacional. Conoce nuestra historia, misión, visión y valores.',
} as const;

export const CONTACT = {
  title: 'Contacto',
  subtitle: 'Estamos listos para atender tu consulta o solicitud de servicio.',
  consentLabel: 'Autorizo el tratamiento de mis datos personales',
  consentLinkLabel: 'Política de tratamiento de datos',
  consentLink: 'https://serfletar.com/wp-content/uploads/2026/02/POLITICA-DE-TRATAMIENTO-DE-DATOS.pdf',
  consentRequired: 'Debes autorizar el tratamiento de datos para enviar el mensaje.',
  sendingText: 'Enviando tu mensaje…',
  successTitle: '¡Mensaje enviado!',
  successText: 'Gracias por escribirnos. Te responderemos pronto a tu correo.',
  errorText: 'No pudimos enviar el mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.',
  form: {
    nameLabel: 'Nombre completo',
    namePlaceholder: 'Tu nombre',
    companyLabel: 'Empresa',
    companyPlaceholder: 'Nombre de tu empresa',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'correo@empresa.com',
    phoneLabel: 'Teléfono',
    phonePlaceholder: '+57 ...',
    messageLabel: 'Mensaje',
    messagePlaceholder: 'Describe tu necesidad de transporte o logística...',
    submitText: 'Enviar mensaje',
  },
} as const;

export const DENUNCIAS = {
  title: 'Canal de denuncias | Serfletar S.A.S.',
  description:
    'Canal de denuncias de Serfletar S.A.S.: reporta presuntas irregularidades de forma anónima o confidencial y consulta el estado de tu reporte con el radicado.',
  label: 'Canal de denuncias',
  heading: 'Canal de denuncias',
  intro:
    'Conocemos, tramitamos y damos respuesta a presuntas irregularidades relacionadas con nuestra operación. Tu reporte se trata con estricta reserva.',
  responsibleLabel: 'Responsable del canal',
  responsible: 'victor.vasquez@serfletar.com',
  noticeTitle: 'Aviso de confidencialidad y tratamiento de datos',
  notice: [
    'Serfletar S.A.S. recibe este reporte con la finalidad exclusiva de conocer, tramitar y dar respuesta a presuntas irregularidades relacionadas con su operación. El canal está a cargo del coordinador administrativo, único responsable autorizado para acceder a la información; el tratamiento se realiza con estricta reserva y no se comparte con terceros salvo obligación legal.',
    'Puede presentar su reporte de forma anónima. Si decide aportar datos de contacto, éstos se usarán únicamente para comunicarle el trámite y se conservarán con medidas de seguridad adecuadas. Al enviar, autoriza de forma previa, informada y expresa el tratamiento de sus datos personales conforme a la Ley 1581 de 2012 y nuestra Política de tratamiento de datos. Puede ejercer los derechos de conocer, actualizar, rectificar, suprimir o revocar la autorización escribiendo a la dirección del responsable del canal.',
    'La información se conservará durante 12 meses contados desde el cierre del caso; vencido ese plazo se suprime el contenido y los adjuntos, manteniéndose únicamente el registro de auditoría sin datos personales. Al enviar recibirá un radicado con el que podrá consultar el estado de su reporte. Serfletar no adoptará represalias contra quien reporte de buena fe.',
  ],
  types: [
    'Presunta irregularidad operativa',
    'Incumplimiento del código de ética',
    'Tratamiento de datos personales',
    'Otro',
  ],
  statusLabels: {
    recibido: 'Recibido',
    en_revision: 'En revisión',
    cerrado: 'Cerrado',
    anonimizado: 'Anonimizado',
  } as Record<string, string>,
  form: {
    title: 'Presentar un reporte',
    typeLabel: 'Tipo de reporte',
    typePlaceholder: 'Selecciona una opción',
    descriptionLabel: 'Descripción del reporte',
    descriptionPlaceholder: 'Describe los hechos de forma clara, sin incluir datos personales de terceros.',
    anonymousLabel: 'Presentar este reporte de forma anónima',
    anonymousHint: 'Si marcas esta opción no solicitaremos tus datos de contacto.',
    nameLabel: 'Nombre completo',
    emailLabel: 'Correo electrónico',
    phoneLabel: 'Teléfono',
    attachmentsLabel: 'Adjuntos (opcional)',
    attachmentsHint: 'Hasta 3 archivos de 2 MB: PDF, DOCX, TXT, PNG, JPG o WEBP.',
    consentLabel: 'Autorizo el tratamiento de mis datos personales',
    consentLinkLabel: 'Política de tratamiento de datos',
    consentLink: CONTACT.consentLink,
    consentRequired: 'Debes autorizar el tratamiento de datos para enviar el reporte.',
    submitText: 'Enviar reporte',
    sendingText: 'Enviando tu reporte…',
  },
  successTitle: 'Reporte radicado',
  successText: 'Guarda este radicado. Te permitirá consultar el estado de tu reporte.',
  errorText: 'No pudimos radicar el reporte. Inténtalo de nuevo más tarde.',
  lookupTitle: 'Consultar el estado de un reporte',
  lookupLabel: 'Número de radicado',
  lookupPlaceholder: 'DEN-2026-000001',
  lookupSubmit: 'Consultar',
  lookupEmpty: 'No encontramos un reporte con ese radicado.',
  lookupError: 'No se pudo consultar el estado. Inténtalo de nuevo más tarde.',
  lookupResultTitle: 'Estado del reporte',
  lookupCreated: 'Fecha de radicación',
  lookupUpdated: 'Última actualización',
} as const;

export const BLOG = {
  indexTitle: 'Blog',
  indexSubtitle: 'Contenido práctico sobre transporte de carga, logística y operación en Colombia.',
  indexDescription:
    'Artículos de Serfletar sobre transporte de carga terrestre, distribución, modalidades aduaneras y gestión de flota para empresas en Colombia.',
  readMore: 'Leer artículo',
  backText: 'Volver al blog',
  postLabel: 'Blog',
  relatedTitle: 'Sigue leyendo',
  tagsLabel: 'Temas',
  coverLabel: 'Imagen de portada',
  loadingText: 'Cargando contenido…',
  errorText: 'No se pudo cargar el contenido. Inténtalo de nuevo más tarde.',
  emptyText: 'Aún no hay artículos publicados.',
  notFoundTitle: 'Artículo no encontrado',
  notFoundDescription: 'El artículo que buscas no existe o ha cambiado de ubicación.',
} as const;

export const FOOTER = {
  description:
    'Serfletar S.A.S. — Transporte de carga terrestre a nivel nacional en las modalidades masiva, semi masiva y distribución urbana. Más de 15 años de experiencia y seguridad en cada operación.',
  quickLinks: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contacto', href: '#contacto' },
  ],
  servicesLinks: [
    { label: 'Transporte de Carga Masiva', href: '/servicios/transporte-carga-masiva' },
    { label: 'Distribución Corporativa', href: '/servicios/distribucion-corporativa' },
    { label: 'Desembalaje de Contenedores (ITR)', href: '/servicios/desembalaje-contenedores-itr' },
    { label: 'Modalidad DTA', href: '/servicios/modalidad-dta' },
    { label: 'Servicios Integrales a la Carga', href: '/servicios/servicios-integrales-carga' },
    { label: 'Contenedores Vacíos', href: '/servicios/contenedores-vacios' },
    { label: 'Vehículo con Conductor', href: '/servicios/vehiculo-con-conductor' },
    { label: 'Modalidad OTM', href: '/servicios/modalidad-otm' },
    { label: 'Póliza de Amparo', href: '/servicios/poliza-amparo-mercancias' },
  ],
  legal: [
    { label: 'SARLAFT', href: 'https://serfletar.com/wp-content/uploads/2026/02/SARLAFT.pdf', external: true },
    { label: 'Código de ética', href: 'https://serfletar.com/wp-content/uploads/2026/02/codigo-de-etica.pdf', external: true },
    { label: 'Política de tratamiento de datos', href: 'https://serfletar.com/wp-content/uploads/2026/02/POLITICA-DE-TRATAMIENTO-DE-DATOS.pdf', external: true },
    { label: 'Formulario de denuncias', href: '/denuncias', external: false },
  ],
  copyright: `© ${new Date().getFullYear()} Serfletar S.A.S. Todos los derechos reservados.`,
} as const;
