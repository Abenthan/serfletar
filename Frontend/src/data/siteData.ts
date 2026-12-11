/* Contenido extraido del sitio actual serfletar.com, del portafolio actualizado de la empresa
   y adaptado al nuevo diseno. Cifras confirmadas por el cliente el 2026-11-20.
   Servicios, mision, vision, paqueteo y clientes aprobados desde el portafolio el 2026-11-24. */

export const COMPANY = {
  name: 'Serfletar',
  legalName: 'Serfletar S.A.S.',
  slogan: 'Transporte y Logística Empresarial',
  whatsapp: '+57 301 385 06 85',
  email: 'comercial@serfletar.com',
  address: 'Medellín, Antioquia, Colombia',
  addressFull: 'Carrera 46 #32-90, Medellín, Antioquia, Colombia',
  siteUrl: 'https://sfttransportes.com',
  experienceYears: 15,
} as const;

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const DARK_HERO_PATHS: readonly string[] = ['/'];

export const HERO = {
  label: 'Transporte & Logística Empresarial',
  imageAlt: 'Transporte y logística empresarial',
  title: 'Movemos tu negocio con confianza',
  subtitle:
    'Transporte de carga terrestre a nivel nacional: masivo, semi masivo, paqueteo y distribución urbana para empresas en Colombia.',
  ctaPrimary: 'Solicitar servicio',
  ctaSecondary: 'Conocer nuestros servicios',
} as const;

export const HEADER = {
  menuLabel: 'Menú de navegación',
} as const;

export const SERVICES = [
  {
    id: 1,
    slug: 'transporte-carga-masiva',
    title: 'Transporte de Carga Masiva a Nivel Nacional',
    description:
      'Servicio ágil, oportuno y seguro de carga masiva (1 origen - 1 destino) y semi masiva (1 origen hasta 3 destinos) a nivel nacional.',
    icon: 'masivo',
  },
  {
    id: 2,
    slug: 'distribucion-corporativa',
    title: 'Distribución Corporativa de Mercancía',
    description:
      'Distribución urbana B2B con enrutamiento eficiente, entregas a tiempo y en perfecto estado en el Valle de Aburrá y cobertura nacional.',
    icon: 'distribucion',
  },
  {
    id: 3,
    slug: 'desembalaje-contenedores-itr',
    title: 'Retiro de Contenedores, Descontenerización (ITR) y Transporte',
    description:
      'Retiro de contenedores en los puertos de Buenaventura y Cartagena, desconsolidación en patio de maniobras, devolución del vacío y transporte como carga suelta.',
    icon: 'contenedor',
  },
  {
    id: 4,
    slug: 'servicios-integrales-carga',
    title: 'Servicios Integrales a la Carga',
    description:
      'A través de alianzas estratégicas: montacargas, grúas telescópicas, estibadores, patines industriales, cama baja, planchón y formación de operadores.',
    icon: 'integral',
  },
  {
    id: 5,
    slug: 'vehiculo-con-conductor',
    title: 'Suministro de Vehículo de Carga con Tripulación',
    description:
      'Vehículos de toda denominación con tripulación para atender la demanda específica de tu operación logística.',
    icon: 'vehiculo',
  },
] as const;

export const SERVICES_SECTION = {
  label: 'Nuestros servicios',
  title: 'Soluciones integrales para tu empresa',
  subtitle:
    'Ofrecemos una amplia gama de servicios de transporte y logística diseñados para atender las necesidades de tu negocio.',
  cardLink: 'Conocer el servicio',
  cardCta: 'Solicitar información',
} as const;

type ServiceContentEntry = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  paragraphs: readonly string[];
  benefits: readonly string[];
  image?: {
    src: string;
    alt: string;
  };
};

export const SERVICE_CONTENT: Record<(typeof SERVICES)[number]['slug'], ServiceContentEntry> = {
  'transporte-carga-masiva': {
    metaTitle: 'Transporte de Carga Masiva a Nivel Nacional | Serfletar',
    metaDescription:
      'Transporte de carga masiva (1 origen - 1 destino) y semi masiva (1 origen hasta 3 destinos) a nivel nacional con flota propia y fidelizada.',
    h1: 'Transporte de carga masiva a nivel nacional',
    subtitle:
      'Nuestro personal está altamente capacitado para prestar un servicio ágil, oportuno y seguro para tu carga.',
    image: {
      src: '/images/servicio-carga-masiva.webp',
      alt: 'Tractomula con remolque de carga en una carretera de montaña al amanecer',
    },
    paragraphs: [
      'Ofrecemos servicios de transporte de carga masiva (1 origen - 1 destino) y semi masiva (1 origen hasta 3 destinos) a nivel nacional. Coordinamos cada despacho con un parque automotor propio y una amplia flota fidelizada, de modo que tu mercancía tenga vehículo disponible cuando lo necesita.',
      'Trabajamos bajo mejoramiento continuo, seguridad en el transporte y calidad de la información en cada operación. Con más de 15 años de experiencia y cobertura en todo el territorio colombiano, tu carga avanza con un aliado que responde.',
    ],
    benefits: [
      'Carga masiva de 1 origen a 1 destino y semi masiva de 1 origen hasta 3 destinos.',
      'Flota propia y fidelizada de toda denominación.',
      'Cobertura nacional con +100 vehículos disponibles.',
    ],
  },
  'distribucion-corporativa': {
    metaTitle: 'Distribución Corporativa de Mercancía | Serfletar',
    metaDescription:
      'Distribución urbana B2B con enrutamiento eficiente, entregas a tiempo y en perfecto estado en el Valle de Aburrá y cobertura nacional.',
    h1: 'Distribución corporativa que llega cuando tu cliente la espera',
    subtitle:
      'Manejo y cuidado de tus mercancías en la modalidad de distribución urbana Business To Business (B2B).',
    image: {
      src: '/images/distribucion-corporativa.webp',
      alt: 'Van de carga blanca durante una entrega urbana, con operador de espaldas y chaleco naranja',
    },
    paragraphs: [
      'Nuestro personal está altamente capacitado para el manejo y cuidado de sus mercancías en la modalidad de distribución urbana Business To Business (B2B). Conocemos la importancia de un buen enrutamiento, la entrega a tiempo y en perfecto estado de su producto.',
      'Operamos distribución urbana en el área metropolitana del Valle de Aburrá y cobertura nacional en el resto del país, con profesionales integrales en logística y vehículos adaptados a cada necesidad de carga.',
    ],
    benefits: [
      'Enrutamiento eficiente y entregas puntuales.',
      'Entrega a tiempo y en perfecto estado de tu producto.',
      'Profesionales integrales en logística y cobertura nacional.',
    ],
  },
  'desembalaje-contenedores-itr': {
    metaTitle: 'Retiro de Contenedores y Descontenerización (ITR) | Serfletar',
    metaDescription:
      'Operación ITR en los puertos de Buenaventura y Cartagena: retiro, desconsolidación en patio de maniobras, devolución del contenedor vacío y transporte como carga suelta.',
    h1: 'Retiro de contenedores, descontenerización (ITR) y transporte',
    subtitle:
      'En los puertos de Buenaventura y Cartagena contamos con operación ITR que integra el retiro, la desconsolidación y el transporte de tu mercancía.',
    image: {
      src: '/images/desembalaje-contenedores-itr.webp',
      alt: 'Contenedor abierto en un patio de maniobras con mercancía sobre palés y un montacargas al fondo',
    },
    paragraphs: [
      'En los puertos de Buenaventura y Cartagena contamos con operación ITR que consiste en el retiro del contenedor del puerto, la desconsolidación en patio de maniobras, la devolución del contenedor vacío a puerto y el transporte de la mercancía a su lugar de destino en todo el territorio nacional bajo la modalidad de carga suelta, permitiendo ahorros en tiempo y costo de operación.',
      'Realizamos todos los protocolos de seguridad para el descargue de mercancías con el fin de garantizar su correcta manipulación y conteo. El servicio se integra con nuestro transporte de carga para que el contenido del contenedor continúe su recorrido sin reprocesos ni pérdida de información.',
    ],
    benefits: [
      'Operación ITR en los puertos de Buenaventura y Cartagena.',
      'Carga suelta a todo el territorio nacional, con ahorro de tiempo y costo.',
      'Protocolos de seguridad, correcta manipulación y conteo.',
    ],
  },
  'servicios-integrales-carga': {
    metaTitle: 'Servicios Integrales a la Carga | Serfletar',
    metaDescription:
      'A través de alianzas estratégicas: montacargas de 2,5 a 25 toneladas, grúas telescópicas de 20 a 100 toneladas, estibadores, patines, cama baja, planchón y formación de operadores.',
    h1: 'Una sola coordinación para toda tu operación de carga',
    subtitle:
      'A través de alianzas estratégicas ofrecemos equipos, vehículos especializados y formación y certificación de operadores de montacargas.',
    image: {
      src: '/images/servicios-integrales-carga.webp',
      alt: 'Grúa telescópica y montacargas coordinando la elevación de una carga paletizada en un patio logístico',
    },
    paragraphs: [
      'A través de alianzas estratégicas ofrecemos los servicios de alquiler de montacargas con capacidad de 2,5 hasta 25 toneladas, grúas telescópicas tipo camión y todoterreno con capacidades que van desde 20 hasta 100 toneladas, estibadores manuales, patines industriales, vehículos tipo cama baja y vehículos tipo planchón fijo o basculante.',
      'Adicionalmente ofrecemos servicios de formación y certificación de operadores de montacargas. Nuestros profesionales integrales en logística coordinan la planeación, el control y el seguimiento de tu carga en un solo aliado, de principio a fin.',
    ],
    benefits: [
      'Montacargas de 2,5 a 25 toneladas y grúas telescópicas de 20 a 100 toneladas.',
      'Estibadores, patines industriales, cama baja y planchón fijo o basculante.',
      'Formación y certificación de operadores de montacargas.',
    ],
  },
  'vehiculo-con-conductor': {
    metaTitle: 'Vehículo de Carga con Tripulación | Serfletar',
    metaDescription:
      'Suministro de vehículos de carga de toda denominación con tripulación para atender la demanda específica de tu operación logística.',
    h1: 'El vehículo y la tripulación que tu operación necesita',
    subtitle:
      'Vehículos de toda denominación con tripulación para atender la demanda específica de tu operación logística.',
    image: {
      src: '/images/vehiculo-con-conductor.webp',
      alt: 'Vehículos de carga de distintos tamaños alineados en un patio, con un operador revisando una unidad',
    },
    paragraphs: [
      'No todas las operaciones requieren el mismo vehículo. Ponemos a su disposición motorizados, van de carga, turbo, sencillo, doble troque, mini mula (patineta) y tractomula, con tripulación, para ajustarnos a la demanda específica de su operación.',
      'Es una alternativa flexible para atender picos de actividad o necesidades puntuales, con el respaldo de más de 15 años de experiencia en transporte de carga terrestre y una flota propia y fidelizada con disponibilidad.',
    ],
    benefits: [
      'Vehículos de toda denominación.',
      'Tripulación incluida.',
      'Flota propia y fidelizada con disponibilidad.',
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

export const WHY_SECTION = {
  label: 'Por qué elegirnos',
  title: 'La confianza de las empresas colombianas',
  subtitle:
    'Nuestros números hablan por sí solos. Años de experiencia respaldando la operación logística de empresas en todo Colombia.',
  features: [
    { title: 'Compromiso con la seguridad', description: 'Protocolos estrictos en cada operación' },
    { title: 'Tecnología de rastreo', description: 'Seguimiento satelital en tiempo real' },
    { title: 'Atención personalizada', description: 'Un asesor dedicado para tu empresa' },
  ],
} as const;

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
  label: 'Nosotros',
  missionTitle: 'Misión',
  visionTitle: 'Visión',
  valuesLabel: 'Valores fundamentales',
  title: 'Sobre Serfletar',
  paragraph1:
    'Serfletar S.A.S. es una empresa con más de 15 años de experiencia en la prestación de servicios de transporte de carga terrestre a nivel nacional en las modalidades de masivo, semi masivo, paqueteo y distribución urbana en el área metropolitana del Valle de Aburrá.',
  paragraph2:
    'Nuestro servicio se basa en el mejoramiento continuo, la seguridad en el transporte y la calidad de la información. Para ello contamos con profesionales integrales en logística que trabajan para el desarrollo de sus necesidades operacionales, un parque automotor propio y una amplia flota fidelizada que garantiza en todo momento la disponibilidad de vehículos de toda denominación a nivel nacional: motorizados, van de carga, turbo, sencillo, doble troque, mini mula (patineta) y tractomula.',
  paragraph3:
    'Nuestra misión es consolidarnos como el aliado logístico de las empresas colombianas, ofreciendo soluciones integrales que contribuyan al éxito de cada operación y construyendo relaciones de largo plazo basadas en la confianza.',
  mission:
    'Somos una empresa especializada en la prestación de servicios logísticos de transporte de carga masiva, semimasiva y paqueteo a nivel nacional; contamos con personal altamente calificado para el desarrollo de las operaciones, logrando seguridad y satisfacción de los clientes.',
  vision:
    'Consolidarnos en el 2028 como una empresa líder en la prestación de servicios de logística integral de transporte de carga y distribución corporativa de mercancía, innovando con estrategias enfocadas en generar valor para nuestros clientes, colaboradores e inversionistas.',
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

export const LEGAL = {
  label: 'Legal',
  navTitle: 'Documentos legales',
  notFoundTitle: 'Documento no encontrado',
  notFoundDescription: 'El documento que buscas no existe o ha cambiado de ubicación.',
  downloadLabel: 'Descargar PDF',
  openLabel: 'Abrir en una pestaña nueva',
  viewerHint:
    'Si el visor no carga, descarga el PDF o ábrelo en una pestaña nueva. También puedes consultar el documento desde tu lector de PDF preferido.',
  fallbackText: 'Tu navegador no puede mostrar el PDF aquí.',
  fallbackHint: 'Descarga el documento para leerlo en tu dispositivo.',
  denunciasTitle: '¿Necesitas radicar una denuncia?',
  denunciasText: 'Reporta presuntas irregularidades de forma anónima o confidencial.',
  denunciasCta: 'Ir al canal de denuncias',
  backLabel: 'Volver al inicio',
} as const;

export const LEGAL_DOCUMENTS = [
  {
    slug: 'sarlaft',
    label: 'SARLAFT',
    title: 'Manual SARLAFT, anticorrupción y soborno',
    metaTitle: 'Manual SARLAFT | Serfletar S.A.S.',
    description:
      'Consulta el Manual SARLAFT de Serfletar S.A.S.: administración de riesgos de lavado de activos, financiación del terrorismo y prevención de la corrupción y el soborno.',
    code: 'MN-05',
    version: '01',
    date: '15/01/2026',
    file: '/legal/sarlaft.pdf',
    summary: [
      'Serfletar S.A.S. adopta el Sistema de Administración de Riesgos de Lavado de Activos, Financiación del Terrorismo y Financiación de la Proliferación de Armas de Destrucción Masiva (SARLAFT), junto con las políticas de prevención de los actos de corrupción y soborno.',
      'El manual es de obligatorio cumplimiento para el representante legal, los empleados, clientes, contratistas y proveedores, y aplica a todos los procesos internos de la organización.',
      'Incluye el marco legal y conceptual, la política integral, las políticas anticorrupción, de conflictos de interés, de protección al denunciante, de contratación estatal, donaciones y gastos, así como las funciones de la estructura organizacional.',
    ],
    contact: null,
  },
  {
    slug: 'codigo-de-etica',
    label: 'Código de ética',
    title: 'Código de ética y comportamiento',
    metaTitle: 'Código de ética y comportamiento | Serfletar S.A.S.',
    description:
      'Consulta el Código de Ética y Comportamiento de Serfletar S.A.S.: valores, principios, conductas esperadas y gestión de conflictos de interés.',
    code: 'IT-48',
    version: '00',
    date: '12/08/2025',
    file: '/legal/codigo-de-etica.pdf',
    summary: [
      'El Código de Ética y Comportamiento establece los valores y principios que orientan las actuaciones de Serfletar S.A.S. y de sus colaboradores.',
      'Define las conductas esperadas, las conductas prohibidas, los lineamientos para la gestión de conflictos de interés y las funciones del Comité de Ética y Conducta.',
      'Su incumplimiento puede dar lugar a sanciones laborales, sin perjuicio de las acciones civiles y penales a que haya lugar.',
    ],
    contact: null,
  },
  {
    slug: 'politica-de-tratamiento-de-datos',
    label: 'Política de tratamiento de datos',
    title: 'Política de tratamiento de datos personales',
    metaTitle: 'Política de tratamiento de datos | Serfletar S.A.S.',
    description:
      'Consulta la Política de Tratamiento de Datos Personales de Serfletar S.A.S., conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.',
    code: null,
    version: '2',
    date: '22/01/2026',
    file: '/legal/politica-de-tratamiento-de-datos.pdf',
    summary: [
      'Esta política establece los lineamientos para el tratamiento legítimo, seguro, controlado y transparente de los datos personales de clientes, proveedores, empleados, contratistas y demás terceros relacionados con Serfletar S.A.S.',
      'Desarrolla los principios rectores, las finalidades del tratamiento, los derechos de los titulares, los deberes de la empresa y el procedimiento para consultas, reclamos o solicitudes.',
      'Se adopta en cumplimiento de la Constitución Política de Colombia, la Ley 1581 de 2012 y el Decreto 1377 de 2013.',
    ],
    contact: {
      label: 'Consultas y reclamos sobre datos personales',
      email: 'sig@serfletar.com',
    },
  },
] as const;

export const CONTACT = {
  title: 'Contacto',
  subtitle: 'Estamos listos para atender tu consulta o solicitud de servicio.',
  consentLabel: 'Autorizo el tratamiento de mis datos personales',
  consentLinkLabel: 'Política de tratamiento de datos',
  consentLink: '/legal/politica-de-tratamiento-de-datos',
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
    'Artículos de Serfletar sobre transporte de carga terrestre, distribución, operación de contenedores y gestión de flota para empresas en Colombia.',
  readMore: 'Leer artículo',
  backText: 'Volver al blog',
  postLabel: 'Blog',
  relatedTitle: 'Sigue leyendo',
  tagsLabel: 'Temas',
  coverLabel: 'Imagen de portada',
  loadingText: 'Cargando contenido…',
  errorText: 'No se pudo cargar el contenido. Inténtalo de nuevo más tarde.',
  emptyText: 'Aún no hay artículos publicados.',
  searchLabel: 'Buscar',
  searchPlaceholder: 'Buscar por título, resumen o etiqueta',
  sortLabel: 'Ordenar',
  sortNewest: 'Más recientes',
  sortOldest: 'Más antiguos',
  themesLabel: 'Filtrar por servicio',
  allThemes: 'Todos',
  resultsOne: 'artículo',
  resultsMany: 'artículos',
  noResultsText: 'No encontramos artículos con esos filtros.',
  clearFilters: 'Limpiar filtros',
  readingTime: 'min de lectura',
  themeLabel: 'Servicio',
  themeMore: 'Más artículos de este servicio',
  themeService: 'Conocer el servicio',
  notFoundTitle: 'Artículo no encontrado',
  notFoundDescription: 'El artículo que buscas no existe o ha cambiado de ubicación.',
} as const;

export const BLOG_THEMES = [
  { slug: 'transporte-carga-masiva', label: 'Carga masiva' },
  { slug: 'distribucion-corporativa', label: 'Distribución corporativa' },
  { slug: 'desembalaje-contenedores-itr', label: 'Contenedores ITR' },
  { slug: 'servicios-integrales-carga', label: 'Servicios integrales' },
  { slug: 'vehiculo-con-conductor', label: 'Vehículo con conductor' },
] as const;

export const FOOTER = {
  description:
    'Serfletar S.A.S. — Transporte de carga terrestre a nivel nacional en las modalidades masiva, semi masiva, paqueteo y distribución urbana. Más de 15 años de experiencia y seguridad en cada operación.',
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
    { label: 'Retiro y Descontenerización (ITR)', href: '/servicios/desembalaje-contenedores-itr' },
    { label: 'Servicios Integrales a la Carga', href: '/servicios/servicios-integrales-carga' },
    { label: 'Vehículo de Carga con Tripulación', href: '/servicios/vehiculo-con-conductor' },
  ],
  legal: [
    { label: 'SARLAFT', href: '/legal/sarlaft', external: false },
    { label: 'Código de ética', href: '/legal/codigo-de-etica', external: false },
    { label: 'Política de tratamiento de datos', href: '/legal/politica-de-tratamiento-de-datos', external: false },
    { label: 'Formulario de denuncias', href: '/denuncias', external: false },
  ],
  copyright: `© ${new Date().getFullYear()} Serfletar S.A.S. Todos los derechos reservados.`,
} as const;

export const CLIENTS_SECTION = {
  label: 'Clientes',
  title: 'Algunos de nuestros clientes',
  subtitle: 'Empresas que hacen parte de nuestro portafolio de servicios.',
} as const;

export const CLIENTS = [
  { name: 'Inder · Alcaldía de Medellín', logo: '/images/clientes/inder.webp', alt: 'Logo de Inder, Alcaldía de Medellín' },
  { name: 'Alcaldía de Medellín', logo: '/images/clientes/alcaldia-medellin.webp', alt: 'Logo de la Alcaldía de Medellín, Distrito de Ciencia, Tecnología e Innovación' },
  { name: 'FedEx', logo: '/images/clientes/fedex.webp', alt: 'Logo de FedEx' },
  { name: '4-72', logo: '/images/clientes/4-72.webp', alt: 'Logo de 4-72' },
  { name: 'MT Montacargas y Transportes', logo: '/images/clientes/mt-montacargas.webp', alt: 'Logo de MT Montacargas y Transportes' },
  { name: 'Estra', logo: '/images/clientes/estra.webp', alt: 'Logo de Estra' },
  { name: 'Corbeta', logo: '/images/clientes/corbeta.webp', alt: 'Logo de Corbeta' },
  { name: 'Procables', logo: '/images/clientes/procables.webp', alt: 'Logo de Procables' },
  { name: 'Domina Entrega Total', logo: '/images/clientes/domina.webp', alt: 'Logo de Domina Entrega Total' },
  { name: 'Familia', logo: '/images/clientes/familia.webp', alt: 'Logo de Familia' },
] as const;
