export type ProjectCategory = 'Full Stack' | 'Frontend' | 'Backend & APIs';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  summary: string;
  architectureNote: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  imageSrc?: string;
  schematicType?: 'turnos' | 'ecommerce-api' | 'landing-empresarial' | 'bodega';
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  deliverables: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface StackLayer {
  id: 'frontend' | 'backend' | 'data' | 'infra';
  label: string;
  title: string;
  description: string;
  tools: {
    name: string;
    detail: string;
  }[];
  appliedIn: {
    project: string;
    repoUrl: string;
  }[];
}

export const DEVELOPER_PROFILE = {
  name: 'Carolina Ariza',
  handle: 'CarolinaAriza-mind',
  role: 'Software Engineer · Full Stack Developer',
  location: 'Buenos Aires, Argentina',
  availability: 'Disponible para nuevos desafíos',
  email: 'carolinaarizat93@gmail.com',
  githubUrl: 'https://github.com/CarolinaAriza-mind',
  linkedinUrl: 'https://www.linkedin.com/in/carolina-ariza-dev/',
  previousPortfolioRepo: 'https://github.com/CarolinaAriza-mind/CarolinaAriza',
  previousPortfolioLive: 'https://carolina-portfolio-theta.vercel.app',
  heroImage: '/src/assets/images/hero_cyber_workspace_1797422259955.jpg',
  quote:
    'Creo que el mejor software no solo funciona: también hace que el trabajo de las personas sea más simple. Por eso disfruto construir aplicaciones donde la experiencia de usuario y la calidad del código tienen la misma importancia.',
};

export const IMPACT_METRICS = [
  {
    value: '18+',
    label: 'Repositorios públicos activos en GitHub',
  },
  {
    value: '6',
    label: 'Aplicaciones web y APIs desplegadas en producción',
  },
  {
    value: '100%',
    label: 'Tipado estricto con TypeScript y diseño modular',
  },
  {
    value: '2026',
    label: 'Freelance Dev y Teaching Assistant en Henry',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-syrox',
    title: 'Tech House — EcommerceSyrox',
    subtitle: 'Panel administrativo integral para comercio electrónico',
    category: 'Full Stack',
    year: '2026',
    role: 'Full Stack Engineer',
    summary:
      'Plataforma administrativa completa para la operación diaria de un ecommerce tecnológico: gestión de catálogo, categorías, marcas, clientes, control de ventas y autenticación segura.',
    architectureNote:
      'Separación limpia entre cliente Next.js 15 / React 19 y API NestJS respaldada por Prisma ORM y PostgreSQL, con carga multimedia gestionada mediante Multer y Cloudinary.',
    highlights: [
      'Autenticación y protección de rutas mediante tokens JWT',
      'ABM completo de productos, marcas, categorías y órdenes de venta',
      'Almacenamiento optimizado de imágenes en la nube con Cloudinary',
      'Interfaz responsiva orientada a flujos rápidos de administración',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL'],
    repoUrl: 'https://github.com/CarolinaAriza-mind/EcommerceSyrox',
    demoUrl: 'https://ecommerce-syrox.vercel.app',
    imageSrc: '/src/assets/images/project_tech_house_1797422259577.jpg',
    featured: true,
  },
  {
    id: 'pymeflow',
    title: 'PymeFlow',
    subtitle: 'Sistema web de gestión operativa para comercios físicos',
    category: 'Full Stack',
    year: '2026',
    role: 'Arquitectura y Desarrollo Full Stack',
    summary:
      'Sistema diseñado para centralizar productos, inventario, ventas, gastos, pedidos y reportes financieros de pequeños comercios en una única interfaz confiable.',
    architectureNote:
      'Frontend tipado en Next.js y Tailwind CSS conectado a una API de alto rendimiento en Python con FastAPI, Pydantic, SQLAlchemy y migraciones versionadas con Alembic sobre PostgreSQL.',
    highlights: [
      'Control de stock, registro de ventas diarias y balance de gastos',
      'Documentación interactiva automática vía OpenAPI / Swagger en FastAPI',
      'Suite de pruebas automatizadas con pytest y Vitest + Testing Library',
      'Entorno reproducible containerizado con Docker Compose',
    ],
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/CarolinaAriza-mind/PymeFlow',
    imageSrc: '/src/assets/images/project_pymeflow_system_1797422262259.jpg',
    featured: true,
  },
  {
    id: 'tasktools',
    title: 'TaskTools — Task System',
    subtitle: 'Motor de gestión de tareas y subtareas recursivas para equipos',
    category: 'Full Stack',
    year: '2026',
    role: 'Full Stack Developer',
    summary:
      'Herramienta orientada a equipos de ingeniería para organizar entregas, desglosar subtareas con profundidad ilimitada y calcular cargas de trabajo estimadas.',
    architectureNote:
      'Modelo relacional recursivo en PostgreSQL y TypeORM servido por NestJS, con cálculo agregado de horas por estado (TODO, IN_PROGRESS, DONE) y tests unitarios en Jest.',
    highlights: [
      'Subtareas anidadas con profundidad recursiva ilimitada',
      'Sistema de prioridades (LOW, MEDIUM, HIGH) y ciclo de estados',
      'Cálculo automático de esfuerzo total y pendiente por proyecto',
      'Contenedores Docker para despliegue consistente',
    ],
    stack: ['Next.js', 'TypeScript', 'NestJS', 'TypeORM', 'PostgreSQL', 'Jest'],
    repoUrl: 'https://github.com/CarolinaAriza-mind/TaskTools',
    imageSrc: '/src/assets/images/project_task_architecture_1797422262425.jpg',
  },
  {
    id: 'app-turnos',
    title: 'RenaSer — AppTurnos',
    subtitle: 'Plataforma de reservas y gestión de turnos para centro holístico',
    category: 'Full Stack',
    year: '2026',
    role: 'Full Stack Developer',
    summary:
      'Aplicación web pensada para simplificar la reserva y administración de turnos dentro de franjas horarias reales, brindando autogestión a pacientes y control al centro.',
    architectureNote:
      'Frontend ágil construido en React + Vite conectado a una API REST en Node.js, Express y TypeScript desplegada en Railway y Vercel.',
    highlights: [
      'Registro, inicio de sesión y tablero personalizado de turnos',
      'Validación de disponibilidad dentro de horarios de atención',
      'Despliegue continuo separado de frontend (Vercel) y backend (Railway)',
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'TypeScript'],
    repoUrl: 'https://github.com/CarolinaAriza-mind/AppTurnos',
    demoUrl: 'https://app-turnos-tau.vercel.app',
    schematicType: 'turnos',
  },
  {
    id: 'ecommercetech-api',
    title: 'EcommerceTech API',
    subtitle: 'API REST escalable para catálogo y órdenes de compra',
    category: 'Backend & APIs',
    year: '2026',
    role: 'Backend Engineer',
    summary:
      'Servicio backend modular orientado a negocios tecnológicos para administrar inventarios, órdenes de compra, autenticación de usuarios y procesamiento de ventas.',
    architectureNote:
      'Arquitectura por módulos en NestJS con TypeORM y PostgreSQL, seguridad basada en JWT, documentación Swagger OpenAPI y persistencia de media en Cloudinary.',
    highlights: [
      'Arquitectura modular NestJS con DTOs validados y guards JWT',
      'Documentación completa de endpoints lista para consumo en Swagger',
      'Modelado relacional de órdenes de compra e ítems en PostgreSQL',
    ],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'JWT', 'Swagger'],
    repoUrl: 'https://github.com/CarolinaAriza-mind/EcommerceTech',
    schematicType: 'ecommerce-api',
  },
  {
    id: 'landing-empresarial',
    title: 'Landing Empresarial — Pablo M. González',
    subtitle: 'Arquitectura web de conversión multi-audiencia',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend Engineer',
    summary:
      'Sitio web oficial orientado a captar y segmentar tres perfiles de clientes (Personas, Empresas y Deportistas) con micro-interacciones fluidas y canal directo.',
    architectureNote:
      'Construido con Next.js 15 App Router, Tailwind CSS v4 y Framer Motion, logrando tiempos de carga mínimos y jerarquía tipográfica editorial.',
    highlights: [
      'Segmentación clara de propuesta de valor para tres audiencias',
      'Animaciones de entrada calibradas con Framer Motion',
      'Diseño Mobile First con foco en conversión directa',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion'],
    repoUrl: 'https://github.com/CarolinaAriza-mind/landingEmpresarial',
    demoUrl: 'https://landing-empresarial.vercel.app',
    schematicType: 'landing-empresarial',
  },
  {
    id: 'buena-vida-state',
    title: 'Buena Vida State & SiChef',
    subtitle: 'Gestión vitivinícola con pasarela de pagos y plataforma colaborativa',
    category: 'Full Stack',
    year: '2026',
    role: 'Full Stack Developer',
    summary:
      'Dos ecosistemas completos de producto: administración integral de bodegas (Buena Vida State) con pagos reales y OAuth, junto a la plataforma colaborativa de recetas SiChef.',
    architectureNote:
      'Integración de Google OAuth, checkout con Mercado Pago, documentación Swagger y trabajo colaborativo en repositorios frontend/backend desacoplados.',
    highlights: [
      'Integración real de Mercado Pago y autenticación Google OAuth',
      'Arquitectura cliente-servidor documentada con OpenAPI/Swagger',
      'Colaboración en equipo con flujo Git Flow y revisión de PRs',
    ],
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Google OAuth', 'Mercado Pago'],
    repoUrl: 'https://github.com/sichefgrupotres/SiChefFront',
    schematicType: 'bodega',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'freelance-commercial',
    period: 'Mayo 2026 — Actualidad',
    role: 'Frontend Developer Freelancer',
    organization: 'Plataforma de Gestión Comercial',
    description:
      'Desarrollo activo de una plataforma comercial para administración de clientes, cobranzas y operaciones diarias, trabajando codo a codo con el equipo de Backend.',
    deliverables: [
      'Diseño e implementación de dashboards administrativos con React, Next.js y TypeScript',
      'Creación de arquitectura basada en componentes reutilizables con Tailwind CSS',
      'Integración continua con APIs REST y optimización Mobile First',
    ],
  },
  {
    id: 'henry-ta-support',
    period: '2026 — Actualidad',
    role: 'Teaching Assistant & Soporte Técnico',
    organization: 'Henry · Proyectos Henry / Mercado Libre',
    description:
      'Acompañamiento técnico a desarrolladores en formación, mentoría en flujos de Git, resolución de bloqueos de arquitectura Full Stack y soporte en proyectos con estándares de industria.',
    deliverables: [
      'Guía práctica en buenas prácticas de código, Git y trabajo colaborativo',
      'Resolución técnica de incidencias en entornos React, Node.js y bases de datos',
      'Documentación y recursos de apoyo publicados en SUPs-Henry2026',
    ],
    linkUrl: 'https://su-ps-henry2026.vercel.app',
    linkLabel: 'Ver plataforma SUPs Henry 2026',
  },
  {
    id: 'commercial-solutions',
    period: '2025 — 2026',
    role: 'Full Stack Software Engineer',
    organization: 'Proyectos Comerciales & Productos Independientes',
    description:
      'Concepción, modelado de datos, desarrollo backend y experiencia frontend para comercios físicos, ecommerce tecnológicos, regalerías personalizadas y centros de salud.',
    deliverables: [
      'Despliegue de múltiples sitios y aplicaciones reales en Vercel, Railway y Render',
      'Modelado relacional en PostgreSQL con Prisma, TypeORM y SQLAlchemy',
      'Implementación de landings orientadas a producto como Sí, te quiero y Landing Comercial',
    ],
    linkUrl: 'https://landing-seven-lime-33.vercel.app',
    linkLabel: 'Ver Landing Comercial',
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    title: 'Interfaces rápidas, accesibles y orientadas a producto',
    description:
      'Construcción de aplicaciones web escalables con sistemas de componentes reutilizables, tipado estricto y optimización Mobile First.',
    tools: [
      { name: 'React 19 & Next.js 15', detail: 'App Router, SSR/CSR y arquitectura modular' },
      { name: 'TypeScript', detail: 'Contratos de datos estrictos de extremo a extremo' },
      { name: 'Tailwind CSS v4', detail: 'Sistemas de diseño consistentes sin deuda visual' },
      { name: 'Framer Motion & Vite', detail: 'Transiciones fluidas y empaquetado ágil' },
    ],
    appliedIn: [
      { project: 'EcommerceSyrox', repoUrl: 'https://github.com/CarolinaAriza-mind/EcommerceSyrox' },
      { project: 'landingEmpresarial', repoUrl: 'https://github.com/CarolinaAriza-mind/landingEmpresarial' },
      { project: 'SiTeQuiero', repoUrl: 'https://github.com/CarolinaAriza-mind/SiTeQuiero' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    title: 'Servicios modulares, seguros y bien documentados',
    description:
      'Diseño de APIs REST listas para producción con validación de esquemas, autenticación por tokens y contratos claros para el equipo frontend.',
    tools: [
      { name: 'NestJS & Node.js', detail: 'Arquitectura modular, guards JWT, DTOs e inyección' },
      { name: 'Python & FastAPI', detail: 'APIs tipadas con Pydantic y OpenAPI automático' },
      { name: 'Express', detail: 'Microservicios ligeros y middlewares personalizados' },
      { name: 'Swagger / OpenAPI', detail: 'Documentación interactiva viva para integraciones' },
    ],
    appliedIn: [
      { project: 'PymeFlow', repoUrl: 'https://github.com/CarolinaAriza-mind/PymeFlow' },
      { project: 'EcommerceTech', repoUrl: 'https://github.com/CarolinaAriza-mind/EcommerceTech' },
      { project: 'AppTurnos', repoUrl: 'https://github.com/CarolinaAriza-mind/AppTurnos' },
    ],
  },
  {
    id: 'data',
    label: 'Datos & ORM',
    title: 'Modelado relacional íntegro y migraciones seguras',
    description:
      'Estructuración de bases de datos preparadas para crecer sin perder consistencia transaccional ni trazabilidad de cambios.',
    tools: [
      { name: 'PostgreSQL', detail: 'Consultas relacionales complejas, índices e integridad' },
      { name: 'Prisma & TypeORM', detail: 'Esquemas tipados en TypeScript y relaciones recursivas' },
      { name: 'SQLAlchemy & Alembic', detail: 'ORM en Python con migraciones versionadas' },
      { name: 'MongoDB & Cloudinary', detail: 'Persistencia documental y gestión multimedia' },
    ],
    appliedIn: [
      { project: 'TaskTools', repoUrl: 'https://github.com/CarolinaAriza-mind/TaskTools' },
      { project: 'EcommerceSyrox', repoUrl: 'https://github.com/CarolinaAriza-mind/EcommerceSyrox' },
      { project: 'PymeFlow', repoUrl: 'https://github.com/CarolinaAriza-mind/PymeFlow' },
    ],
  },
  {
    id: 'infra',
    label: 'Infra & Calidad',
    title: 'Clean Architecture, testing y entregas reproducibles',
    description:
      'Enfoque continuo en mantenibilidad, automatización de pruebas, contenedores y despliegues en la nube sin fricciones.',
    tools: [
      { name: 'Docker & Compose', detail: 'Entornos locales aislados y reproducibles' },
      { name: 'Jest, pytest & Vitest', detail: 'Cobertura unitaria e integración de componentes' },
      { name: 'Git & GitHub', detail: 'Flujos colaborativos, code reviews y mentoría técnica' },
      { name: 'Vercel, Railway & Render', detail: 'CI/CD continuo de frontend y servicios backend' },
    ],
    appliedIn: [
      { project: 'TaskTools', repoUrl: 'https://github.com/CarolinaAriza-mind/TaskTools' },
      { project: 'SUPs-Henry2026', repoUrl: 'https://github.com/CarolinaAriza-mind/SUPs-Henry2026' },
      { project: 'PymeFlow', repoUrl: 'https://github.com/CarolinaAriza-mind/PymeFlow' },
    ],
  },
];

export const LEARNING_FOCUS = [
  'Clean Architecture',
  'Arquitectura Frontend',
  'Docker & Contenedores',
  'Testing Automatizado',
  'CI/CD & Performance',
  'Escalabilidad de Sistemas',
];
