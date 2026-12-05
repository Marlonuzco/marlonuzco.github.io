export default {
  about: {
    english: 'Inglés: intermedio (B1), técnico',
    facts: [
      {
        label: 'Experiencia',
        value: '5 años',
      },
      {
        label: 'Enfoque',
        value: 'Full Stack',
      },
      {
        label: 'Formación',
        value: 'Bachiller en Ciencias · autodidacta',
      },
    ],
    languagesTitle: 'Idiomas',
    photoAlt: 'Retrato de Marlon José Uzcátegui',
    spanish: 'Español: nativo',
    summary:
      'Tengo 5 años programando, 4 de ellos de forma profesional, construyendo y manteniendo aplicaciones web en producción. Cubro el ciclo completo: base de datos, APIs REST, interfaces con muchos datos, autenticación, archivos, automatizaciones y despliegues por entorno, de la implementación y la revisión de código a QA y producción. Uso Cursor, Claude Code, Codex y OpenCode en ese flujo, y valido cada cambio con revisión, pruebas, linters y QA.',
    title: 'Sobre mí',
  },
  contact: {
    address: 'marlonjoseuzca@gmail.com',
    email: 'Correo',
    focoAccount: {
      after:
        '. Esa cuenta es de Foco y ahí están las contribuciones de ese trabajo. Mi perfil personal es Marlonuzco, el personal y el principal.',
      before: 'En Foco en obra usé el siguiente perfil de GitHub por reglas de la empresa: ',
      handle: 'muzcateguifocoenobra',
    },
    github: 'GitHub',
    githubFoco: 'GitHub (Foco)',
    githubFocoHandle: 'github.com/muzcateguifocoenobra',
    githubHandle: 'github.com/Marlonuzco',
    intro:
      'Si quieres conversar sobre un proyecto o una oportunidad, puedes escribirme o revisar mi trabajo.',
    linkedin: 'LinkedIn',
    linkedinHandle: 'linkedin.com/in/marlon-uzcátegui-61a0a123b',
    newTab: '(se abre en otra pestaña)',
    title: 'Contacto',
  },
  experience: {
    intro: 'Experiencia reciente construyendo y manteniendo software en producción.',
    jobs: [
      {
        account: {
          after:
            '. Esa cuenta es de Foco y ahí están las contribuciones de ese trabajo. Mi perfil personal es Marlonuzco, el personal y el principal.',
          before: 'En Foco en obra usé el siguiente perfil de GitHub por reglas de la empresa: ',
          handle: 'muzcateguifocoenobra',
        },
        company: 'Foco en obra',
        highlights: [
          'Hice code reviews y trabajé con clientes internos y externos, stakeholders, diseño (Figma) y QA.',
        ],
        location: 'Chile (Remoto)',
        modules: [
          {
            items: [
              'Lo construí yo solo, de punta a punta: frontend en React.js 19 y TypeScript y su API en Node.js, hoy en producción (14 páginas, unas 34.000 líneas; 155 de 157 commits del repositorio).',
              'Incluye alta de cuenta y sesión; gestión de trabajadores, vehículos y centros de trabajo, con exportación a Excel; y el detalle del proceso de acreditación (requisitos, adjuntos, historial y mensajes).',
              'Alertas de documentos vencidos o por vencer, aplazamientos, procesos periódicos, anexos y renovaciones; carga de archivos con previsualización PDF; textos legales en tres idiomas.',
              'En el lado administrador de la misma línea, desarrollé flujos de procesos y plantillas, aprobaciones, invitaciones a proveedores, generación periódica y el administrador de contratistas.',
            ],
            title: 'FocoAcredita — portal de contratistas',
          },
          {
            items: [
              'Diseñé y construí una de las vistas más complejas de la plataforma: un árbol jerárquico (Kendo TreeList) de profundidad libre, con 7 tipos de fila, columnas de mes dinámicas, agregados en el árbol y edición en línea y masiva.',
              'La optimicé con virtualización de filas y columnas. En la API, 37 endpoints que consumen unos 41 procedimientos almacenados de SQL Server: cierre y apertura de períodos, traspaso a presupuesto con snapshots y exportación a Excel.',
              'La primera versión fue de marzo a septiembre de 2026 y la segunda de julio a octubre de 2026. También desarrollé el resumen por cuenta de costo, ligado a esta vista.',
            ],
            title: 'Control y proyección de costos de mano de obra',
          },
          {
            items: [
              'Construí la versión inicial de PrevenIA, módulo de alertas de prevención de riesgos con IA a partir de cámaras en obra: interfaces, grillas y consumo de datos, desde las alertas hasta los hallazgos.',
              'Agregué las notificaciones por WhatsApp y correo a los responsables de alertas y hallazgos.',
            ],
            title: 'PrevenIA',
          },
          {
            items: [
              'Aporté el módulo comercial, en frontend y API: alta y edición de proyectos y condiciones comerciales.',
            ],
            title: 'Comercial',
          },
          {
            items: [
              'Avance de obra: programa controlado, ingreso de avance, cierre y publicación.',
              'En el frontend, desarrollé las vistas de protocolos de calidad, tarjetas vigentes, control de restricciones, enrolamiento y el módulo de ayudas.',
            ],
            title: 'Otros módulos de la plataforma',
          },
        ],
        overview:
          'Aporté 1.545 commits en la API Node.js (Express.js y TypeScript, que consume procedimientos almacenados de SQL Server) y en las dos versiones del frontend (React.js, TypeScript, Ant Design y KendoReact), en español, inglés y portugués.',
        period: 'Ago 2024 – Oct 2026',
        role: 'Desarrollador Full Stack · Tiempo completo · Remoto',
        summary:
          'Frontend y API Node.js en producción para una plataforma de gestión de proyectos de construcción: FocoAcredita, control y proyección de costos de mano de obra, PrevenIA, comercial y más.',
      },
      {
        company: 'La Fórmula',
        highlights: [
          'Diseñé la arquitectura y desarrollé el frontend y el backend de dos productos hoy en producción, con apoyo de otro desarrollador en el backend.',
          'Signage System: plataforma de cartelería digital en tiempo real, en producción, con panel de administración, API y app reproductora (React.js, TypeScript, Socket.IO, Express.js, Prisma, PostgreSQL).',
          'Río Frío Control Center: panel de gestión (API y dashboard en React.js y Next.js) integrado con Chipax (finanzas), Buk (RR. HH.) y Rindegastos (gastos): cuentas por cobrar y por pagar, flujo de caja comprometido, propuestas de pago a proveedores e indicadores de dotación.',
        ],
        location: 'Chile (Remoto)',
        period: 'Feb 2026 – Sep 2026',
        role: 'Desarrollador Full Stack · Freelance por proyecto · Remoto',
        summary: 'Dos productos en producción para clientes de la consultora.',
      },
      {
        company: 'Talent360',
        highlights: [
          'Desarrollé la generación automática de reportes PDF en el backend con Node.js, Express.js, Puppeteer y Handlebars, que redujo el tiempo de generación de un par de minutos a segundos.',
          'Diseñé modelos de datos, migraciones y consultas de base de datos en PostgreSQL con Prisma ORM.',
          'Construí vistas en React.js y TypeScript con búsqueda, filtros, paginación del lado del servidor y exportación a Excel, que pasaron de tardar minutos a segundos.',
        ],
        location: 'España (Remoto)',
        period: 'Nov 2025 – Jun 2026',
        role: 'Desarrollador Full Stack · Freelance por horas · Remoto',
        summary: 'Reportes PDF, modelos de datos y pantallas de consulta.',
      },
      {
        company: 'Teampers CRM',
        highlights: [
          'Rehíce el frontend de una aplicación web en producción (PHP/Symfony) con HTML5, CSS3 y jQuery, con interfaces responsivas y componentes reutilizables que estandarizaron su diseño.',
          'Desarrollé funcionalidades nuevas en el frontend, además del rediseño, y mantuve la aplicación en producción: corrección de errores e integración con el backend PHP/Symfony.',
        ],
        location: 'España (Remoto)',
        period: 'Feb 2023 – Nov 2025',
        role: 'Desarrollador Frontend · Freelance por horas · Remoto',
        summary: 'Interfaz rehecha y mantenida de un CRM que ya estaba en producción.',
      },
    ],
    title: 'Experiencia',
  },
  footer: {
    note: 'Desarrollador Full Stack · JavaScript, TypeScript, React.js, React Native, Node.js, Express.js y PostgreSQL',
  },
  hero: {
    availability: 'Remoto · Disponible como contractor, freelance o tiempo completo',
    codeAvailability: 'remoto · contractor, freelance o tiempo completo',
    codeBuilds: 'software de punta a punta: base de datos, backend (APIs) y frontend',
    contact: 'Contactar',
    downloadCv: 'Descargar CV (ES)',
    name: 'Marlon José Uzcátegui Contreras',
    projects: 'Ver proyectos',
    role: 'Desarrollador Full Stack',
    stack: [
      'JavaScript',
      'TypeScript',
      'React.js',
      'React Native',
      'Node.js',
      'Express.js',
      'PostgreSQL',
    ],
    summary:
      'Desarrollo software de punta a punta: base de datos, backend (APIs) y frontend para web, móvil y escritorio.',
  },
  language: {
    en: 'EN',
    es: 'ES',
    label: 'Idioma',
  },
  meta: {
    description:
      'Sitio web de Marlon Uzcátegui, desarrollador Full Stack. JavaScript, TypeScript, React.js, React Native, Node.js, Express.js y PostgreSQL.',
    imageAlt: 'Marlon Uzcátegui, desarrollador Full Stack, en una ventana de editor de código.',
    title: 'Marlon Uzcátegui — Desarrollador Full Stack',
  },
  nav: {
    about: 'Sobre mí',
    close: 'Cerrar menú',
    contact: 'Contacto',
    experience: 'Experiencia',
    label: 'Secciones',
    open: 'Abrir menú',
    process: 'Proceso',
    projects: 'Proyectos',
    shortName: 'Marlon Uzcátegui',
    skills: 'Tecnologías',
    skip: 'Saltar al contenido',
  },
  process: {
    intro: 'Así llevo un cambio desde la definición hasta la publicación.',
    note: 'Uso Cursor, Claude Code, Codex y OpenCode para acortar la implementación, la depuración y la revisión. El resultado pasa por lint, tipos, build y los patrones del repositorio.',
    steps: [
      {
        description:
          'Definir el comportamiento, los límites y el resultado esperado antes de implementar.',
        title: 'Especificaciones',
      },
      {
        description:
          'Construir la funcionalidad siguiendo los patrones y la estructura del proyecto.',
        title: 'Implementación',
      },
      {
        description: 'Revisar pull requests y corregir el cambio con el contexto del equipo.',
        title: 'Revisión de código',
      },
      {
        description: 'Comprobar lint, tipos y build antes de considerar el cambio terminado.',
        title: 'Validación',
      },
    ],
    title: 'Proceso de trabajo',
  },
  projects: {
    decisions: 'Decisiones',
    intro: 'Tres problemas técnicos resueltos en productos que ya estaban en uso.',
    items: [
      {
        context: 'Foco en obra',
        decisions: [
          'La validación, la autenticación y el control de roles forman parte de la API.',
          'Las pantallas complejas se apoyan en componentes de datos reutilizables.',
          'Cada cambio pasa por revisión, controles de calidad y despliegues separados de QA y producción.',
        ],
        id: 'operations-platform',
        problem:
          'Había que incorporar el control de costos de mano de obra, un portal de acreditación de contratistas y módulos nuevos a una aplicación que ya estaba en uso, abarcando API, interfaz, archivos y publicación.',
        solution:
          'Construí la vista de control y proyección de costos de mano de obra y el portal de contratistas FocoAcredita, además del módulo comercial y otros módulos: APIs REST, pantallas orientadas a datos, carga de archivos, notificaciones e internacionalización en tres idiomas. La primera versión de PrevenIA fueron interfaces, grillas y consumo de datos.',
        technologies: [
          'React.js',
          'TypeScript',
          'Node.js',
          'Express.js',
          'SQL Server',
          'TypeORM',
          'JWT',
          'Azure Blob Storage',
          'i18next',
        ],
        title: 'Funcionalidades completas en una aplicación en producción',
      },
      {
        context: 'Talent360',
        decisions: [
          'El PDF se genera en el servidor para repetir el mismo resultado en cada ejecución.',
          'Prisma concentra los modelos, las migraciones y las consultas.',
          'La paginación ocurre en el servidor para no trasladar todo el conjunto de datos al navegador.',
        ],
        id: 'reports',
        problem:
          'El producto necesitaba generar reportes de forma repetible y consultar información sin depender de un proceso manual.',
        solution:
          'Desarrollé la generación de PDF en el backend, que pasó de un par de minutos a segundos, y vistas con búsqueda, filtros, paginación y exportación que pasaron de tardar minutos a segundos.',
        technologies: [
          'React.js',
          'TypeScript',
          'Node.js',
          'Express.js',
          'Puppeteer',
          'Handlebars',
          'PostgreSQL',
          'Prisma',
        ],
        title: 'Reportes automáticos y consulta de datos',
      },
      {
        context: 'Teampers CRM',
        decisions: [
          'Primero unifiqué la interfaz con componentes reutilizables.',
          'Los cambios se integraron manteniendo disponible el sistema en producción.',
        ],
        id: 'crm-interface',
        problem:
          'El frontend del CRM era inconsistente y costaba mantenerlo mientras el sistema seguía en uso.',
        solution:
          'Reconstruí la interfaz con HTML, CSS y jQuery, añadí funcionalidades nuevas y mantuve el sistema en producción, coordinando los ajustes con el backend PHP/Symfony.',
        technologies: ['HTML5', 'CSS3', 'jQuery', 'PHP', 'Symfony'],
        title: 'Interfaz más mantenible para un CRM en producción',
      },
    ],
    problem: 'Problema',
    solution: 'Solución',
    technologies: 'Tecnologías',
    title: 'Proyectos',
  },
  skills: {
    groups: [
      {
        id: 'frontend',
        items: [
          'React.js',
          'TypeScript',
          'JavaScript',
          'Next.js',
          'React Router',
          'React Native',
          'Redux',
          'Vite',
          'Tailwind CSS',
          'Sass',
          'Ant Design',
          'MUI',
          'KendoReact',
          'i18next',
          'HTML5',
          'CSS3',
        ],
        title: 'Frontend',
      },
      {
        id: 'backend',
        items: ['Node.js', 'Express.js', 'REST', 'Socket.IO', 'JWT', 'Zod', 'Puppeteer'],
        title: 'Backend',
      },
      {
        id: 'databases',
        items: ['SQL Server', 'PostgreSQL', 'TypeORM', 'Prisma'],
        title: 'Bases de datos',
      },
      {
        id: 'tools',
        items: [
          'Azure Blob Storage',
          'Docker',
          'GitHub Actions',
          'Git',
          'GitHub',
          'Bitbucket',
          'Jest',
          'Vitest',
          'ESLint',
          'Prettier',
          'Sentry',
        ],
        title: 'Herramientas',
      },
    ],
    intro: 'Tecnologías que uso con más frecuencia, agrupadas por área.',
    title: 'Tecnologías',
  },
  theme: {
    dark: 'Usar tema oscuro',
    light: 'Usar tema claro',
  },
};
