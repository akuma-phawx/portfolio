// Everything personal on the site lives here. Edit freely.

export const site = {
  name: 'Christoforos Vradis',
  handle: 'akuma-phawx',
  role: 'Full Stack Software Engineer II',
  company: 'Booking.com',
  location: 'Amsterdam, NL',
  description:
    'Christoforos Vradis — Full Stack Software Engineer II at Booking.com. Greek, based in Amsterdam. Builds for the web and mobile.',

  headline: 'builds fast, careful products for the web and mobile.',
  intro:
    'Full Stack Software Engineer II at Booking.com by day. In the evenings I help build Puerto Ink Academy, MyBookInk and VPP Yachting.',

  bio: [
    "I'm a full stack engineer from Greece with 5+ years of building web platforms, living in Amsterdam since 2023. Before Booking.com I was a Senior Front End Engineer at Yielder Group in Hoofddorp, and before that a Full Stack Engineer at FactSet in Athens.",
    'Today I work on Booking.com\'s SEO Core team, across the whole stack: ranking and indexation services, migrating legacy Perl to React micro-frontends, and the infrastructure that keeps it all available. I like big migrations, measurable results and systems with clear SLOs.',
    "Outside the day job I build Puerto Ink Academy, MyBookInk and VPP Yachting. I also love tattoos: two huge sleeves done, more on the way. Off the clock you'll find me training calisthenics, planning the next trip, deep in a video game or a movie, or at a metal show. Lifelong Pokémon fan.",
  ],

  interests: ['Tattoos', 'Pokémon', 'Calisthenics', 'Puzzles', 'Hiking', 'Travelling', 'Video games', 'Movies', 'Metal music'],

  education: 'Informatics & Telematics, Harokopio University of Athens',

  email: 'christoforosvradis@gmail.com',
  // Create a free form at https://formspree.io and paste its ID (e.g. "xayzabcd").
  // Left empty, the contact form opens the visitor's mail app instead.
  formspreeId: '',

  socials: [
    { label: 'GitHub', href: 'https://github.com/akuma-phawx' },
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  ],
};

export interface Role {
  period: string;
  role: string;
  org: string;
  location: string;
  current?: boolean;
  steps?: string[]; // promotions inside the same company
  highlights: string[];
  stack: string[];
}

export const experience: Role[] = [
  {
    period: 'Oct 2024 — now',
    role: 'Full Stack Engineer II',
    org: 'Booking.com · SEO Core',
    location: 'Amsterdam',
    current: true,
    steps: ['Joined as Software Engineer I, promoted to Software Engineer II'],
    highlights: [
      'Major contributor to the Popularity Service, the ranking logic behind global destinations based on booking data and user popularity.',
      'Built the Indexation Service that decides which landing pages search engines should index, directly affecting search visibility.',
      'Architected the migration of critical business logic from legacy Perl to modern React micro-frontends.',
      'Built a new page-rendering service from scratch to production: SLOs, autoscaling, dashboards, alerting and on-call runbooks.',
      'Led AWS account management and Harness configuration, sizing replicas per region for high availability.',
      'Ran 30+ SEO and A/B experiments driving organic traffic growth; improved property page DOM load by ~3.5% and added image lazy loading.',
      'Built microservices in Java and TypeScript with PostgreSQL and Kafka for event-driven streaming. Mentored the team intern.',
    ],
    stack: ['Java', 'TypeScript', 'React', 'GraphQL', 'Kafka', 'PostgreSQL', 'AWS', 'Harness', 'Perl'],
  },
  {
    period: 'Jun 2023 — Sep 2024',
    role: 'Senior Front End Engineer',
    org: 'Yielder Group',
    location: 'Hoofddorp',
    highlights: [
      'Contributed to the system and API design of the platform through in-depth front-end analysis.',
      'Migrated the entire codebase from Vue 2 to Vue 3, from the Options API to the Composition API, and from JavaScript to TypeScript.',
      'Replaced a manual 7-step release with automated deployments using GitLab runners and Python.',
      'Moved legacy jQuery components to Vue, designed data models with Eloquent and tuned Laravel caching and query performance.',
      'Helped grow the team by creating the front-end assessment and leading technical interviews.',
    ],
    stack: ['Vue 3', 'TypeScript', 'PHP', 'Laravel', 'PostgreSQL', 'GitLab CI', 'Python'],
  },
  {
    period: 'Jan 2021 — Jun 2023',
    role: 'Full Stack Engineer',
    org: 'FactSet',
    location: 'Athens',
    highlights: [
      'Cut development cold-start time by 97% (110s → 4s) by migrating from Webpack to Vite.',
      'Built large-scale financial data visualisations with Highcharts and ChartIQ, and real-time market data with RxJS.',
      'Designed RESTful APIs with Node.js and Express; used Nuxt.js for a serverless in-house project.',
      'Delivered a Java project for one of the largest German banks.',
      'Migrated projects from Vue 2 to Vue 3, configured NGINX for the internal CDN and helped design a blue-green deployment architecture.',
      'Added unit testing with Jest and continuous code-quality checks with SonarQube.',
    ],
    stack: ['Vue', 'Nuxt.js', 'Node.js', 'Express', 'Java', 'RxJS', 'NGINX', 'Vite', 'Jest'],
  },
  {
    period: '2013 — 2019',
    role: 'Bachelor, Informatics & Telematics',
    org: 'Harokopio University of Athens',
    location: 'Athens',
    highlights: ['Thesis: a mobile app for displaying and registering events, built with serverless computing.'],
    stack: [],
  },
];

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'PHP'] },
  { group: 'Frontend', items: ['React', 'Vue 3', 'Nuxt.js', 'Next.js', 'RxJS', 'Accessibility'] },
  { group: 'Backend & data', items: ['Node.js', 'Laravel', 'GraphQL', 'Kafka', 'PostgreSQL'] },
  { group: 'Mobile', items: ['Expo', 'React Native'] },
  { group: 'Cloud & delivery', items: ['AWS', 'Harness', 'GitLab CI', 'DigitalOcean', 'SLOs & monitoring', 'A/B experimentation'] },
];

export const spoken = [
  { name: 'Greek', level: 'Native' },
  { name: 'English', level: 'C2' },
  { name: 'German', level: 'A2' },
];

export const certifications = [{ name: 'Vue.js Developer, Level I', by: 'certificates.dev', date: 'Nov 2023' }];
