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
    "I'm a full stack engineer from Greece, living in Amsterdam since 2023. I joined Booking.com's SEO Core team in October 2024 and have since been promoted to Software Engineer II.",
    'At Booking.com I work across the whole stack: modernising components on pages millions of travellers visit, building and running the services behind them, and making sure all of it is accessible, monitored and tested with real experiments before it goes live.',
    "Outside the day job I build Puerto Ink Academy, MyBookInk and VPP Yachting. I also love tattoos: two huge sleeves done, more on the way. Off the clock you'll find me training calisthenics, planning the next trip, deep in a video game or a movie, or at a metal show. Lifelong Pokémon fan.",
  ],

  interests: ['Tattoos', 'Pokémon', 'Calisthenics', 'Travelling', 'Video games', 'Movies', 'Metal music'],

  education: 'BSc Informatics & Telematics, Harokopio University of Athens',

  email: 'christoforosvradis@gmail.com',
  // Create a free form at https://formspree.io and paste its ID (e.g. "xayzabcd").
  // Left empty, the contact form opens the visitor's mail app instead.
  formspreeId: '',

  socials: [
    { label: 'GitHub', href: 'https://github.com/akuma-phawx' },
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  ],
};

export const experience = [
  {
    period: 'Oct 2024 — now',
    role: 'Full Stack Software Engineer II',
    org: 'Booking.com · SEO Core',
    text: 'Promoted from Software Engineer I. Modernised high-traffic property page components (breadcrumbs, FAQs, interlinking), built a new page-rendering service from scratch to production with SLOs, autoscaling, dashboards and on-call runbooks, designed the GraphQL schema for a new Java content service, led accessibility fixes across SEO pages and ran 20+ A/B experiments. Mentored the team intern.',
    current: true,
  },
  {
    period: 'Now',
    role: 'Builder',
    org: 'Puerto Ink Academy',
    text: 'Curriculum platform and student portal, built with Next.js and Expo and hosted on DigitalOcean.',
    current: true,
  },
  {
    period: 'Now',
    role: 'Contributor',
    org: 'MyBookInk',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    current: true,
  },
  {
    period: 'Now',
    role: 'Contributor',
    org: 'VPP Yachting',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    current: true,
  },
  {
    period: '2023 — 2024',
    role: 'Software Engineer',
    org: 'Yielder Group',
    text: 'Moved to the Netherlands to join Yielder Group in Hoofddorp.',
    current: false,
  },
  {
    period: 'Before 2023',
    role: 'Software Engineer',
    org: 'FactSet',
    text: '',
    current: false,
  },
  {
    period: '2019',
    role: 'BSc Informatics & Telematics',
    org: 'Harokopio University of Athens',
    text: 'Thesis: a mobile app for discovering and publishing events, built on serverless computing.',
    current: false,
  },
];

export const skills = [
  { group: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'Accessibility'] },
  { group: 'Mobile', items: ['Expo', 'React Native'] },
  { group: 'Backend', items: ['Java', 'Node.js', 'GraphQL federation'] },
  { group: 'Production', items: ['A/B experimentation', 'SLOs & monitoring', 'Autoscaling', 'On-call', 'DigitalOcean'] },
];
