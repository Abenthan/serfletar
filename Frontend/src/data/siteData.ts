/* Contenido extraido del sitio actual serfletar.com y adaptado al nuevo diseno.
   TODO CONFIRMAR CON CLIENTE:
   - email (el sitio actual no publica correo; placeholder)
   - cifras exactas de vehiculos, ciudades y clientes (no publicadas en el sitio actual) */

export const COMPANY = {
  name: 'Serfletar',
  legalName: 'Serfletar S.A.S.',
  slogan: 'Transporte y Logística Empresarial',
  phone: '+57 604 322 53 44',
  whatsapp: '+57 300 966 66 19',
  email: 'contacto@serfletar.com', // PLACEHOLDER: confirmar correo real con el cliente
  address: 'Medellín, Antioquia, Colombia',
  addressFull: 'Carrera 46 #32-90, Medellín, Antioquia, Colombia',
  siteUrl: 'https://serfletar.com',
  experienceYears: 15,
} as const;

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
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
  'Medellín',
  'Bogotá',
  'Cali',
  'Barranquilla',
  'Bucaramanga',
  'Pereira',
  'Manizales',
  'Ibagué',
  'Neiva',
  'Santa Marta',
  'Cartagena',
  'Cúcuta',
  'Otra ciudad',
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

export const TRACKING = {
  title: 'Consulta y seguimiento',
  subtitle:
    'Accede al estado y ubicación de tu carga en tiempo real. Nuestra plataforma de rastreo satelital te permite monitorear cada envío.',
  placeholderLabel: 'Número de guía o placa del vehículo',
  placeholderButton: 'Consultar estado',
  placeholderNote: 'Funcionalidad disponible próximamente',
  features: [
    'Ubicación en tiempo real de tu carga',
    'Historial de movimientos y rutas',
    'Notificaciones de estado y entrega',
  ],
} as const;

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
  subtitle:
    'Contáctanos hoy y recibe una propuesta personalizada para tus necesidades logísticas.',
  ctaText: 'Solicitar cotización',
} as const;

export const CONTACT = {
  title: 'Contacto',
  subtitle: 'Estamos listos para atender tu consulta o solicitud de servicio.',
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

export const FOOTER = {
  description:
    'Serfletar S.A.S. — Transporte de carga terrestre a nivel nacional en las modalidades masiva, semi masiva y distribución urbana. Más de 15 años de experiencia y seguridad en cada operación.',
  quickLinks: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Nosotros', href: '#nosotros' },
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