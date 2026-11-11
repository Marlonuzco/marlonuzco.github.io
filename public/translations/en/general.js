export default {
  about: {
    english: 'English: upper-intermediate (B2), technical',
    facts: [
      { label: 'Software development', value: '4 years' },
      { label: 'Professional experience', value: '3 years' },
      { label: 'Focus', value: 'Full Stack' },
      { label: 'Education', value: 'Bachiller en Ciencias · self-taught' },
    ],
    languagesTitle: 'Languages',
    spanish: 'Spanish: native',
    summary:
      'I have spent four years programming and three of them professionally, building and maintaining production web applications. I cover the full cycle: REST APIs, data-heavy interfaces, authentication, files, automations, and environment-based deployments, from implementation and code review through QA and production. I use Cursor, Claude Code, and OpenCode in that workflow, and I validate each change with review, tests, linters, and QA.',
    title: 'About',
  },
  contact: {
    address: 'marlonjoseuzca@gmail.com',
    email: 'Email',
    github: 'GitHub',
    githubHandle: 'github.com/Marlonuzco',
    intro:
      'If you want to talk about a project or an opportunity, email me or look through my work.',
    linkedin: 'LinkedIn',
    linkedinHandle: 'linkedin.com/in/marlon-josé-uzcátegui-61a0a123b',
    title: 'Contact',
  },
  experience: {
    intro: 'Recent experience building and maintaining production software.',
    jobs: [
      {
        company: 'Foco en obra',
        highlights: [
          'After working on the Node API and both frontend versions, I built FocoAcredita, the contractor accreditation portal, on my own: a React and TypeScript frontend and a Node.js API, now in production, covering workers, vehicles, and work centers.',
          'Designed per-contractor document validation for workers, vehicles, and machines, with expiry tracking and requirements by accreditation process.',
          'Developed 20+ full-stack modules of the main platform, in Spanish, English, and Portuguese: cost, prevention, construction progress, commercial, and quality protocols.',
          'Designed the REST APIs for those modules with Node.js, Express, and TypeScript on SQL Server, with JWT, roles and permissions, Azure Blob Storage, and email and WhatsApp notifications.',
          'Rebuilt the labor control and forecasting module as a second version, the most complex one.',
          'Built the initial version of PrevenIA, an AI-powered risk-prevention alert module fed by on-site cameras, from alerts to findings.',
          'Built data-heavy interfaces: grids with inline editing, a custom virtualized tree grid, multi-step forms, and dashboards (Ant Design, KendoReact), with Jest and Vitest tests.',
          'Did code reviews and worked with internal and external clients, stakeholders, design (Figma), and QA.',
        ],
        location: 'Chile (Remote)',
        period: 'Aug 2024 – Oct 2026',
        role: 'Full Stack Developer · Full-time',
        summary: 'Accreditation portal, platform modules, and their APIs, in production.',
      },
      {
        company: 'La Fórmula',
        highlights: [
          'Designed the architecture and built the frontend and backend of two products now in production, with another developer supporting the backend.',
          'Signage System: real-time digital signage platform, in production, with an admin panel, API, and player app (React, TypeScript, Socket.IO, Express, Prisma, PostgreSQL).',
          'Río Frío Control Center: management dashboard (API and React frontend) integrating Chipax (finance), Buk (HR), and Rindegastos (expenses): accounts receivable and payable, committed cash flow, supplier payment proposals, and headcount KPIs.',
        ],
        location: 'Chile (Remote)',
        period: 'Feb 2026 – Sep 2026',
        role: 'Full Stack Developer · Freelance (per project)',
        summary: "Two production products for the consultancy's clients.",
      },
      {
        company: 'Talent360',
        highlights: [
          'Developed automated PDF report generation on the backend using Node.js, Express, Puppeteer, and Handlebars, cutting generation time from hours to minutes.',
          'Designed data models, migrations, and database queries in PostgreSQL using Prisma ORM.',
          'Built React and TypeScript views with search, filtering, server-side pagination, and Excel export.',
        ],
        location: 'Spain (Remote)',
        period: 'Nov 2025 – Jun 2026',
        role: 'Full Stack Developer · Freelance (hourly)',
        summary: 'PDF reports, data models, and query screens.',
      },
      {
        company: 'Teampers CRM',
        highlights: [
          'Rebuilt the frontend of a production PHP/Symfony web application with HTML5, CSS3, and jQuery, using responsive interfaces and reusable UI components to standardize its design.',
          'Developed new frontend features beyond the redesign, and maintained the production application: bug fixing and integration with the PHP/Symfony backend.',
        ],
        location: 'Spain (Remote)',
        period: 'Nov 2023 – Nov 2025',
        role: 'Frontend Developer · Freelance (hourly)',
        summary: 'Rebuilt and maintained interface of a CRM that was already in production.',
      },
    ],
    title: 'Experience',
  },
  footer: {
    note: 'Full Stack Developer · React, TypeScript, and Node.js',
  },
  hero: {
    availability: 'Remote · Available as a contractor, freelance, or full-time',
    contact: 'Contact',
    downloadCv: 'Download resume (EN)',
    name: 'Marlon José Uzcátegui Contreras',
    projects: 'View projects',
    role: 'Full Stack Developer',
    stack: 'React · TypeScript · Node.js',
    summary: 'I build software end to end —API, data, and interface— for web, mobile, and desktop.',
  },
  language: {
    en: 'EN',
    es: 'ES',
    label: 'Language',
  },
  meta: {
    description:
      'Portfolio of Marlon José Uzcátegui Contreras, a Full Stack developer. React, TypeScript, and Node.js.',
    title: 'Marlon Uzcátegui — Full Stack Developer',
  },
  nav: {
    about: 'About',
    close: 'Close menu',
    contact: 'Contact',
    experience: 'Experience',
    label: 'Sections',
    open: 'Open menu',
    process: 'Process',
    projects: 'Projects',
    shortName: 'Marlon Uzcátegui',
    skills: 'Skills',
    skip: 'Skip to content',
  },
  process: {
    intro: 'How a change moves from definition to release.',
    note: "I use Cursor, Claude Code, and OpenCode to shorten implementation, debugging, and review. The result still goes through lint, types, the build, and the repository's patterns.",
    steps: [
      {
        description:
          'Define the behavior, the boundaries, and the expected result before implementation.',
        title: 'Specifications',
      },
      {
        description: 'Build the feature within the patterns and structure of the project.',
        title: 'Implementation',
      },
      {
        description: 'Review pull requests and refine the change with the team.',
        title: 'Code review',
      },
      {
        description: 'Check lint, types, and the build before treating the change as done.',
        title: 'Validation',
      },
    ],
    title: 'Work process',
  },
  projects: {
    decisions: 'Decisions',
    intro: 'Three technical problems solved in products that were already in use.',
    items: [
      {
        context: 'Foco en obra',
        decisions: [
          'Validation, authentication, and role control belong in the API.',
          'Complex screens rely on reusable data components.',
          'Each change goes through review, quality checks, and separate QA and production deployments.',
        ],
        id: 'operations-platform',
        problem:
          'An accreditation portal and new modules had to land in an application people were already using, across the API, interface, files, and release.',
        solution:
          'I delivered FocoAcredita and 20+ modules end to end: REST APIs, data-heavy screens, file uploads, notifications, and internationalization in three languages.',
        technologies: [
          'React',
          'TypeScript',
          'Node.js',
          'Express',
          'SQL Server',
          'TypeORM',
          'JWT',
          'Azure Blob Storage',
          'i18next',
        ],
        title: 'End-to-end features in a production application',
      },
      {
        context: 'Talent360',
        decisions: [
          'PDFs are generated on the server so every run produces the same result.',
          'Prisma owns the models, migrations, and queries.',
          'Pagination happens on the server so the browser does not receive the full data set.',
        ],
        id: 'reports',
        problem:
          'The product needed repeatable reports and a way to query information without a manual process.',
        solution:
          'I built backend PDF generation that went from hours to minutes, and views with search, filters, pagination, and export.',
        technologies: [
          'React',
          'TypeScript',
          'Node.js',
          'Express',
          'Puppeteer',
          'Handlebars',
          'PostgreSQL',
          'Prisma',
        ],
        title: 'Automated reports and data queries',
      },
      {
        context: 'Teampers CRM',
        decisions: [
          'I standardized the interface with reusable components.',
          'The changes shipped while the production system stayed available.',
        ],
        id: 'crm-interface',
        problem:
          'The CRM frontend was inconsistent and difficult to maintain while the system remained in use.',
        solution:
          'I rebuilt the interface with HTML, CSS, and jQuery, added new features, and kept the system in production, coordinating the changes with the PHP/Symfony backend.',
        technologies: ['HTML5', 'CSS3', 'jQuery', 'PHP', 'Symfony'],
        title: 'A more maintainable interface for a production CRM',
      },
    ],
    problem: 'Problem',
    solution: 'Solution',
    technologies: 'Technologies',
    title: 'Projects',
  },
  skills: {
    groups: [
      {
        id: 'frontend',
        items: [
          'React',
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
        items: ['Node.js', 'Express', 'REST', 'Socket.IO', 'JWT', 'Zod', 'Twig', 'Puppeteer'],
        title: 'Backend',
      },
      {
        id: 'databases',
        items: ['SQL Server', 'PostgreSQL', 'TypeORM', 'Prisma'],
        title: 'Databases',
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
        title: 'Tools',
      },
    ],
    intro: 'Technologies I use most often, grouped by area.',
    title: 'Skills',
  },
  theme: {
    dark: 'Use dark theme',
    light: 'Use light theme',
  },
};
