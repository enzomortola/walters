export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  categoryTag: string;
  title: string;
  role: string;
  year: string;
  duration: string;
  context: string;
  description: string;
  /**
   * TODO: Pegar URL embebida real de Vimeo o YouTube cuando esté disponible.
   * Mientras esté vacío (""), la tarjeta renderiza el contenedor 16:9 reservado.
   * Ej: "https://player.vimeo.com/video/TU_ID?title=0&byline=0&portrait=0"
   */
  embedUrl: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  /**
   * TODO: Ruta opcional a la foto real del integrante (ej. "/assets/images/integrante-1.jpg").
   * Dejar vacío ("") para mostrar el placeholder limpio [ FOTO DEL INTEGRANTE ].
   */
  photoSrc: string;
}

export const SITE_CONFIG = {
  name: 'THE WALTERS LAB',
  tagline: 'Música original, foley y postproducción de sonido para cine.',
  email: 'info@thewalterslab.com',
  // TODO: Reemplazar con el número real en formato internacional sin '+' ni espacios (ej: 5491123456789)
  whatsappNumber: '5491100000000',
  whatsappDefaultMessage:
    'Hola, estoy trabajando en un proyecto audiovisual y quería consultarles disponibilidad y presupuesto de sonido/música.',
  location: 'Buenos Aires, Argentina',
  socials: {
    instagram: 'https://instagram.com/',
    vimeo: 'https://vimeo.com/',
    youtube: 'https://youtube.com/',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Showreel', href: '#showreel' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Casos de Estudio', href: '#portfolio' },
  { label: 'Estudio', href: '#estudio' },
];

export const HERO_CONTENT = {
  headline: 'Sonido y música original que completan tu película.',
  subheadline:
    'Postproducción de audio, foley y composición a medida para cortometrajes, largometrajes y proyectos audiovisuales.',
  primaryCta: {
    label: 'Ver Showreel',
    href: '#showreel',
  },
  secondaryLink: {
    label: 'Consultar disponibilidad para un corte →',
    href: '#contacto',
  },
  pillars: [
    { label: 'Composición', detail: 'Música original trabajada sobre corte' },
    { label: 'Diseño Sonoro', detail: 'Foley agregado' },
    { label: 'Mezcla Final', detail: 'Edición de diálogos, stems y banda M&E' },
  ],
};

export const COMPARISON_CONTENT = {
  eyebrow: 'Comparativa Antes / Después',
  title: 'El peso del sonido en una escena',
  subtitle:
    'Alterná en tiempo real entre el audio directo de rodaje y la mezcla terminada con limpieza de diálogos, foley y música. Recomendamos escuchar con auriculares.',
  durationSeconds: 24,
  /**
   * TODO: Para conectar el video y las 2 pistas reales sincronizadas:
   * 1. Exportar con idéntica duración en `public/assets/`:
   *    - `videos/comparison-scene.mp4` (video mudo) -> videoSrc: '/assets/videos/comparison-scene.mp4'
   *    - `audio/raw-location.mp3` (sonido directo)  -> rawAudioSrc: '/assets/audio/raw-location.mp3'
   *    - `audio/final-mix.mp3` (postproducción)     -> finalAudioSrc: '/assets/audio/final-mix.mp3'
   * 2. Cambiar `useRealMediaFiles` a `true`.
   */
  mediaConfig: {
    useRealMediaFiles: false,
    videoSrc: '',
    rawAudioSrc: '',
    finalAudioSrc: '',
  },
  states: {
    raw: {
      id: 'raw' as const,
      label: 'Audio Crudo de Rodaje',
      description:
        'Toma directa de set sin editar: ruido de fondo de la locación, diálogo con rebote de cuarto y acciones físicas sin presencia.',
    },
    final: {
      id: 'final' as const,
      label: 'Postproducción Final (Foley + Mezcla + Música)',
      description:
        'Diálogo limpio y en plano, pasos y ropa grabados en foley, ambiente continuo y música original acompañando la escena.',
    },
  },
};

export const SERVICES_CONTENT: {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
} = {
  eyebrow: 'Servicios',
  title: 'Música y postproducción en un mismo equipo',
  subtitle:
    'Trabajamos la banda sonora de punta a punta para que música, efectos y diálogos respondan a una misma búsqueda estética sin choques en la mezcla.',
  items: [
    {
      id: 'musica-original',
      number: '01',
      title: 'Música Original',
      description:
        'Composición escrita específicamente para tu relato y ritmo de montaje. Trabajamos desde maquetas tempranas hasta la entrega de stems abiertos para mezcla.',
      deliverables: [
        'Composición a imagen y desarrollo de motivos',
        'Instrumentación acústica, eléctrica y síntesis',
        'Entrega por stems separados',
      ],
    },
    {
      id: 'diseno-sonoro-foley',
      number: '02',
      title: 'Diseño Sonoro y Foley',
      description:
        'Construcción de ambientes, fuera de campo y grabación de foley (pasos, vestuario, objetos).',
      deliverables: [
        'Grabación y edición de foley a cuadro',
        'Diseño de ambientes y efectos puntuales (SFX)',
        'Armado de banda internacional (M&E)',
      ],
    },
    {
      id: 'postproduccion-mezcla',
      number: '03',
      title: 'Postproducción y Mezcla',
      description:
        'Edición y limpieza de sonido directo, grabación/sincronización de doblaje (ADR) y mezcla final adaptada a sala, festivales o plataformas web.',
      deliverables: [
        'Limpieza y nivelación de diálogos de rodaje',
        'Sincronización de ADR',
        'Mezcla estéreo y entregas según requerimiento técnico',
      ],
    },
  ],
};

export const PROCESS_CONTENT: {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: ProcessStep[];
} = {
  eyebrow: 'Proceso de Trabajo',
  title: 'Flujo técnico de principio a fin',
  subtitle:
    'Un proceso ordenado pensado para integrarnos sin fricción con dirección y montaje desde el cierre de corte hasta los masters de entrega.',
  steps: [
    {
      step: '01',
      title: 'Spotting y Recepción',
      description:
        'Revisión del corte cerrado, definición de estética sonora y recepción de archivos (AAF/OMF + video con timecode).',
    },
    {
      step: '02',
      title: 'Composición y Foley',
      description:
        'Desarrollo de maquetas musicales sobre imagen y grabación de foley en sala (pasos, ropa, utilería).',
    },
    {
      step: '03',
      title: 'Edición y Mezcla',
      description:
        'Limpieza de diálogos directos, diseño de ambientes, ADR y mezcla integral equilibrada.',
    },
    {
      step: '04',
      title: 'Entregas Técnicas',
      description:
        'Exportación de master final bajo normas de festivales y plataformas.',
    },
  ],
};

export const PORTFOLIO_CONTENT: {
  eyebrow: string;
  title: string;
  subtitle: string;
  studentNote: string;
  items: PortfolioItem[];
} = {
  eyebrow: 'Casos de Estudio y Rediseños Sonoros',
  title: 'Casos de estudio',
  subtitle:
    'Rediseños sonoros y piezas de composición trabajadas en el estudio para demostrar nuestro tratamiento de foley, ambientes, música y mezcla.',
  studentNote:
    '¿Estás cerrando montaje de una tesis universitaria o cortometraje independiente? Escribinos con los datos de tu corte; contemplamos presupuestos acordes a producciones estudiantiles y óperas primas.',
  items: [
    {
      id: 'muestra-01',
      categoryTag: 'Rediseño Sonoro + Música',
      title: 'Secuencia Nocturna',
      role: 'Música Original, Foley y Mezcla',
      year: '2026',
      duration: '02:15',
      context: 'Caso de estudio · Suspenso',
      description:
        'Reconstrucción completa de sonido sobre imagen muda: grabación de pasos y utilería, capas de ambiente exterior y música original.',
      embedUrl: '', // TODO: Pegar URL embed de Vimeo / YouTube aquí
    },
    {
      id: 'muestra-02',
      categoryTag: 'Rediseño y Capas de Foley',
      title: 'Interior Día',
      role: 'Diseño Sonoro y Edición',
      year: '2026',
      duration: '01:48',
      context: 'Caso de estudio · Drama',
      description:
        'Desglose capa por capa mostrando cómo la ropa, los objetos cotidianos y el room-tone sostienen una escena sin diálogo.',
      embedUrl: '', // TODO: Pegar URL embed de Vimeo / YouTube aquí
    },
    {
      id: 'muestra-03',
      categoryTag: 'Composición sobre Corte',
      title: 'Estudio de Scoring',
      role: 'Música Original',
      year: '2026',
      duration: '02:40',
      context: 'Caso de estudio · Ficción',
      description:
        'Trabajo de composición sincronizada al ritmo de corte, cuidando el registro para no competir con la voz de los actores.',
      embedUrl: '', // TODO: Pegar URL embed de Vimeo / YouTube aquí
    },
  ],
};

export const STUDIO_TEAM_CONTENT: {
  eyebrow: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
} = {
  eyebrow: 'Equipo',
  title: 'Quiénes somos',
  subtitle:
    'Tres especialistas trabajando de forma coordinada sobre la misma sesión, con monitoreo controlado y entregas listas para exhibición.',
  members: [
    {
      id: 'integrante-1',
      name: 'Nombre Apellido', // TODO: Editar nombre real
      role: 'Compositor / Producción Musical',
      bio: 'Bla bla bla.',
      photoSrc: '', // TODO: Insertar ruta de foto real
    },
    {
      id: 'integrante-2',
      name: 'Nombre Apellido', // TODO: Editar nombre real
      role: 'Diseñador Sonoro / Artista de Foley',
      bio: 'Bla bla bla.',
      photoSrc: '', // TODO: Insertar ruta de foto real
    },
    {
      id: 'integrante-3',
      name: 'Nombre Apellido', // TODO: Editar nombre real
      role: 'Editor de Diálogos / Mezclador',
      bio: 'Bla bla bla.',
      photoSrc: '', // TODO: Insertar ruta de foto real
    },
  ],
};

export const CONTACT_FORM_OPTIONS = {
  projectTypes: [
    'Cortometraje universitario / Tesis',
    'Cortometraje independiente',
    'Largometraje',
    'Publicidad / Videoclip',
    'Otro',
  ],
  servicesCheckboxes: [
    { id: 'musica', label: 'Música Original' },
    { id: 'foley-sfx', label: 'Diseño Sonoro y Foley' },
    { id: 'dialogos', label: 'Edición / Limpieza de Diálogos' },
    { id: 'mezcla', label: 'Mezcla Final' },
    { id: 'integral', label: 'Sonido + Música (Integral)' },
  ],
};
