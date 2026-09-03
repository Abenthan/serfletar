/* PLACEHOLDER: Todos los datos de este archivo son provisionales y deben ser reemplazados con informacion real antes de publicar el sitio. */

export const COMPANY = {
  name: 'Serfletar',
  slogan: 'Transporte y Logistica Empresarial',
  phone: '+57 604 555 0000', // PLACEHOLDER
  whatsapp: '+57 300 555 0000', // PLACEHOLDER
  email: 'contacto@serfletar.com', // PLACEHOLDER
  address: 'Medellin, Antioquia, Colombia', // PLACEHOLDER
  addressFull: 'Calle 10 #43-50, Oficina 301, Medellin, Antioquia, Colombia', // PLACEHOLDER
  siteUrl: 'https://serfletar.com',
  foundedYear: 2010, // PLACEHOLDER
} as const;

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const HERO = {
  title: 'Movemos tu negocio con confianza',
  subtitle: 'Soluciones de transporte y logistica para empresas en Colombia.',
  ctaPrimary: 'Solicitar servicio',
  ctaSecondary: 'Conocer nuestros servicios',
} as const;

export const SERVICES = [
  {
    id: 1,
    title: 'Transporte de Mercancias',
    description:
      'Soluciones integrales para el traslado seguro y eficiente de mercancias a nivel nacional, con flota moderna y conductores capacitados.',
    icon: 'truck',
  },
  {
    id: 2,
    title: 'Transporte Nacional',
    description:
      'Conectamos ciudades y regiones de Colombia con rutas optimizadas que garantizan tiempos de entrega confiables.',
    icon: 'map',
  },
  {
    id: 3,
    title: 'Gestion Logistica',
    description:
      'Planeacion, ejecucion y control de toda la cadena de suministro para que tu empresa se enfoque en lo que mejor sabe hacer.',
    icon: 'box',
  },
  {
    id: 4,
    title: 'Seguimiento de Vehiculos',
    description:
      'Monitoreo en tiempo real de tu carga con tecnologia de rastreo satelital para total tranquilidad y control.',
    icon: 'gps',
  },
  {
    id: 5,
    title: 'Soluciones para Empresas',
    description:
      'Servicios disenos bajo medida para PYMES y grandes empresas, adaptados a las necesidades especificas de cada negocio.',
    icon: 'building',
  },
  {
    id: 6,
    title: 'Carga y Descarga',
    description:
      'Operaciones de carga y descarga realizadas por personal especializado con los estandares de calidad y seguridad.',
    icon: 'loading',
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: 'Experiencia Comprobada',
    description: 'Mas de una decada brindando soluciones de transporte a empresas en todo el pais.',
    value: '+10',
    unit: 'anos',
  },
  {
    id: 2,
    title: 'Flota Moderna',
    description: 'Vehiculos en optimas condiciones mantenidos bajo estrictos estandares de seguridad.',
    value: '+50',
    unit: 'vehiculos',
  },
  {
    id: 3,
    title: 'Cobertura Nacional',
    description: 'Operamos en principales ciudades y rutas de todo el territorio colombiano.',
    value: '+30',
    unit: 'ciudades',
  },
  {
    id: 4,
    title: 'Clientes Satisfechos',
    description: 'Empresas que confian en nosotros para la operacion logistica de su negocio.',
    value: '+200',
    unit: 'clientes',
  },
] as const;

export const COVERAGE_CITIES = [
  'Bogota',
  'Medellin',
  'Cali',
  'Barranquilla',
  'Bucaramanga',
  'Pereira',
  'Manizales',
  'Ibague',
  'Neiva',
  'Santa Marta',
  'Cartagena',
  'Cucuta',
  'Otra ciudad',
] as const;

export const TRACKING = {
  title: 'Consulta y seguimiento',
  subtitle:
    'Accede al estado y ubicacion de tu carga en tiempo real. Nuestra plataforma de rastreo satelital te permite monitorear cada envio.',
  placeholderLabel: 'Numero de guia o placa del vehiculo',
  placeholderButton: 'Consultar estado',
  placeholderNote: 'Funcionalidad disponible proximamente',
  features: [
    'Ubicacion en tiempo real de tu carga',
    'Historial de movimientos y rutas',
    'Notificaciones de estado y entrega',
  ],
} as const;

export const ABOUT = {
  title: 'Sobre Serfletar',
  paragraph1:
    'Somos una empresa colombiana de transporte y logistica comprometida con ofrecer soluciones confiables y eficientes para empresas.',
  paragraph2:
    'Con experiencia en el sector, contamos con una flota moderna y un equipo profesional dedicado a garantizar que cada carga llegue a su destino de forma segura y a tiempo.',
  paragraph3:
    'Nuestra mision es ser el aliado logistico preferido de las empresas colombianas, brindando servicio de excelencia y construyendo relaciones a largo plazo basadas en la confianza.',
  values: [
    { title: 'Confianza', description: 'Cada envio es tratado con la maxima responsabilidad.' },
    { title: 'Seguridad', description: 'Estrictos protocolos para proteger tu mercancia.' },
    { title: 'Puntualidad', description: 'Cumplimos con los tiempos acordados.' },
    { title: 'Transparencia', description: 'Informacion clara y comunicacion constante.' },
  ],
} as const;

export const CTA = {
  title: '¿Necesitas transporte para tu empresa?',
  subtitle:
    'Contactanos hoy y recibe una propuesta personalizada para tus necesidades logisticas.',
  ctaText: 'Solicitar cotizacion',
} as const;

export const CONTACT = {
  title: 'Contacto',
  subtitle: 'Estamos listos para atender tu consulta o solicitud de servicio.',
  form: {
    nameLabel: 'Nombre completo',
    namePlaceholder: 'Tu nombre',
    companyLabel: 'Empresa',
    companyPlaceholder: 'Nombre de tu empresa',
    emailLabel: 'Correo electronico',
    emailPlaceholder: 'correo@empresa.com',
    phoneLabel: 'Telefono',
    phonePlaceholder: '+57 ...',
    messageLabel: 'Mensaje',
    messagePlaceholder: 'Describe tu necesidad de transporte o logistica...',
    submitText: 'Enviar mensaje',
  },
} as const;

export const FOOTER = {
  description:
    'Soluciones de transporte y logistica para empresas en Colombia. Confianza, seguridad y capacidad operativa.',
  quickLinks: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Contacto', href: '#contacto' },
  ],
  servicesLinks: [
    'Transporte de Mercancias',
    'Transporte Nacional',
    'Gestion Logistica',
    'Seguimiento de Vehiculos',
  ],
  copyright: `© ${new Date().getFullYear()} Serfletar. Todos los derechos reservados.`,
} as const;
