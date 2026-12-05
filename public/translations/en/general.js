export default {
  about: {
    english: 'English: intermediate (B1), technical',
    facts: [
      {
        label: 'Experience',
        value: '5 years',
      },
      {
        label: 'Focus',
        value: 'Full Stack',
      },
      {
        label: 'Education',
        value: 'High school diploma (science track) · self-taught',
      },
    ],
    languagesTitle: 'Languages',
    photoAlt: 'Portrait of Marlon José Uzcátegui',
    spanish: 'Spanish: native',
    summary:
      'I have 5 years of programming experience, 4 of them professionally, building and maintaining production web applications. I cover the full cycle: databases, REST APIs, data-heavy interfaces, authentication, files, automations, and environment-based deployments, from implementation and code review through QA and production. I use Cursor, Claude Code, Codex, and OpenCode in that workflow, and I validate each change with review, tests, linters, and QA.',
    title: 'About',
  },
  contact: {
    address: 'marlonjoseuzca@gmail.com',
    email: 'Email',
    focoAccount: {
      after:
        '. That account belongs to Foco and holds the contributions from that job. My personal profile is Marlonuzco, my personal and main one.',
      before: 'At Foco en obra I used the following GitHub profile because of company rules: ',
      handle: 'muzcateguifocoenobra',
    },
    github: 'GitHub',
    githubFoco: 'GitHub (Foco)',
    githubFocoHandle: 'github.com/muzcateguifocoenobra',
    githubHandle: 'github.com/Marlonuzco',
    intro:
      'If you want to talk about a project or an opportunity, email me or take a look at my work.',
    linkedin: 'LinkedIn',
    linkedinHandle: 'linkedin.com/in/marlon-uzcátegui-61a0a123b',
    newTab: '(opens in a new tab)',
    title: 'Contact',
  },
  experience: {
    intro: 'Recent experience building and maintaining production software.',
    jobs: [
      {
        account: {
          after:
            '. That account belongs to Foco and holds the contributions from that job. My personal profile is Marlonuzco, my personal and main one.',
          before: 'At Foco en obra I used the following GitHub profile because of company rules: ',
          handle: 'muzcateguifocoenobra',
        },
        company: 'Foco en obra',
        highlights: [
          'Performed code reviews and worked with internal and external clients, stakeholders, design (Figma), and QA.',
        ],
        location: 'Chile (Remote)',
        modules: [
          {
            items: [
              'I built it alone, end to end: a React.js 19 and TypeScript frontend and its Node.js API, now in production (14 pages, about 34,000 lines; 155 of 157 commits in the repo).',
              'It covers account creation and sessions; management of workers, vehicles, and work centers, with Excel export; and accreditation process details (requirements, attachments, history, and messages).',
              'Alerts for expired or soon-to-expire documents, extensions, periodic processes, annexes, and renewals; file uploads with PDF preview; legal terms in three languages.',
              'On the admin side of the same product line, I built process and template flows, approvals, supplier invitations, periodic generation, and the contractor management module.',
            ],
            title: 'FocoAcredita — contractor portal',
          },
          {
            items: [
              "I designed and built one of the platform's most complex views: an unlimited-depth hierarchical tree (Kendo TreeList) with 7 row types, dynamic month columns, tree aggregates, and inline and bulk editing.",
              'I optimized it with row and column virtualization. On the API, 37 endpoints that call about 41 SQL Server stored procedures: period close and open, transfer-to-budget snapshots, and Excel export.',
              'Version 1 ran from March to September 2026 and version 2 from July to October 2026. I also built the cost-account summary tied to this view.',
            ],
            title: 'Labor cost control and forecasting',
          },
          {
            items: [
              'I built the initial version of PrevenIA, an AI risk-prevention alert module from on-site cameras: interfaces, grids, and data consumption, from alerts to findings.',
              'I added WhatsApp and email notifications to the people responsible for alerts and findings.',
            ],
            title: 'PrevenIA',
          },
          {
            items: [
              'I contributed the commercial module, on both the frontend and the API: creating and editing projects and commercial terms.',
            ],
            title: 'Commercial',
          },
          {
            items: [
              'Construction progress: controlled work schedule, progress entry, close, and publication.',
              'On the frontend, I built the views for quality protocols, current cards, restriction control, enrollment, and the help module.',
            ],
            title: 'Other platform modules',
          },
        ],
        overview:
          'I contributed 1,545 commits to the Node.js API (Express.js and TypeScript, backed by SQL Server stored procedures) and to both frontend versions (React.js, TypeScript, Ant Design, and KendoReact), in Spanish, English, and Portuguese.',
        period: 'Aug 2024 – Oct 2026',
        role: 'Full Stack Developer · Full-time · Remote',
        summary:
          'Frontend and Node.js API in production for a construction project management platform: FocoAcredita, labor cost control and forecasting, PrevenIA, commercial, and more.',
      },
      {
        company: 'La Fórmula',
        highlights: [
          'Designed the architecture and built the frontend and backend of two products now in production, with another developer supporting the backend.',
          'Signage System: real-time digital signage platform, in production, with an admin panel, API, and player app (React.js, TypeScript, Socket.IO, Express.js, Prisma, PostgreSQL).',
          'Río Frío Control Center: management dashboard (API and React.js and Next.js frontend) integrating Chipax (finance), Buk (HR), and Rindegastos (expenses): accounts receivable and payable, committed cash flow, supplier payment proposals, and headcount KPIs.',
        ],
        location: 'Chile (Remote)',
        period: 'Feb 2026 – Sep 2026',
        role: 'Full Stack Developer · Freelance (project-based) · Remote',
        summary: "Two production products for the consultancy's clients.",
      },
      {
        company: 'Talent360',
        highlights: [
          'Developed automated PDF report generation on the backend using Node.js, Express.js, Puppeteer, and Handlebars, cutting generation time from a couple of minutes to seconds.',
          'Designed data models, migrations, and database queries in PostgreSQL using Prisma ORM.',
          'Built React.js and TypeScript views with search, filtering, server-side pagination, and Excel export, cutting load time from minutes to seconds.',
        ],
        location: 'Spain (Remote)',
        period: 'Nov 2025 – Jun 2026',
        role: 'Full Stack Developer · Freelance (hourly) · Remote',
        summary: 'PDF reports, data models, and query screens.',
      },
      {
        company: 'Teampers CRM',
        highlights: [
          'Rebuilt the frontend of a production PHP/Symfony web application with HTML5, CSS3, and jQuery, using responsive interfaces and reusable UI components to standardize its design.',
          'Developed new frontend features beyond the redesign, and maintained the production application: bug fixing and integration with the PHP/Symfony backend.',
        ],
        location: 'Spain (Remote)',
        period: 'Feb 2023 – Nov 2025',
        role: 'Frontend Developer · Freelance (hourly) · Remote',
        summary: 'Rebuilt and maintained the interface of a CRM that was already in production.',
      },
    ],
    title: 'Experience',
  },
  footer: {
    note: 'Full Stack Developer · JavaScript, TypeScript, React.js, React Native, Node.js, Express.js, and PostgreSQL',
  },
  hero: {
    availability: 'Remote · Available for contractor, freelance, or full-time roles',
    codeAvailability: 'remote · contractor, freelance, or full-time',
    codeBuilds: 'end-to-end software: database, backend (APIs) and frontend',
    contact: 'Contact',
    downloadCv: 'Download resume (EN)',
    name: 'Marlon José Uzcátegui Contreras',
    projects: 'View projects',
    role: 'Full Stack Developer',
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
      'I build end-to-end software: database, backend (APIs) and frontend for web, mobile and desktop.',
  },
  language: {
    en: 'EN',
    es: 'ES',
    label: 'Language',
  },
  meta: {
    description:
      'Marlon Uzcátegui, Full Stack Developer. JavaScript, TypeScript, React.js, React Native, Node.js, Express.js, and PostgreSQL.',
    imageAlt: 'Marlon Uzcátegui, Full Stack Developer, in a code editor window.',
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
    skills: 'Technologies',
    skip: 'Skip to content',
  },
  process: {
    intro: 'How a change moves from definition to release.',
    note: "I use Cursor, Claude Code, Codex, and OpenCode to speed up implementation, debugging, and review. The result still goes through lint, types, the build, and the repository's patterns.",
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
        description: "Review pull requests and revise the change with the team's context.",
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
          'Labor cost control, a contractor accreditation portal, and new modules had to land in an application people were already using, across the API, interface, files, and release.',
        solution:
          'I built the labor cost control and forecasting view and the FocoAcredita contractor portal, plus the commercial module and other modules: REST APIs, data-heavy screens, file uploads, notifications, and internationalization in three languages. The first version of PrevenIA was interfaces, grids, and data consumption.',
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
          'I built backend PDF generation that went from a couple of minutes to seconds, and views with search, filters, pagination, and export that went from minutes to seconds.',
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
    title: 'Technologies',
  },
  theme: {
    dark: 'Use dark theme',
    light: 'Use light theme',
  },
};
