export const stats = [
  { value: '~3,000', label: 'SKUs synced automatically from POS to Shopify' },
  { value: '~30%', label: 'support tickets resolved by an AI agent I rolled out' },
  { value: '~20k', label: 'loyalty members synced into targeted email campaigns' },
  { value: '8+', label: 'websites and web apps delivered for small businesses' },
];

export const path = [
  { year: '2013', label: 'B.A. in Communication, Fairfield University' },
  { year: '2017', label: 'Web development bootcamp in New York' },
  { year: '2019', label: 'Front-end engineer at UsCoachways' },
  { year: '2023', label: 'Started freelancing for small businesses' },
  { year: '2024', label: 'Full-stack / Shopify at SoccerPost', current: true },
];

export const featured = {
  eyebrow: 'Featured · SoccerPost · 2024–',
  title: 'No more selling shoes we don’t have.',
  desc: 'Staff were updating stock for ~3,000 SKUs by hand. I built a Python service that syncs Lightspeed POS to Shopify through the GraphQL Admin API, so the website always matches the shelf.',
  metric: '−60%',
  metricLabel: 'overselling incidents',
  img: '/work/soccerpost-logo-white.png',
  alt: 'SoccerPost logo',
};

export const work = [
  {
    client: 'UsCoachways',
    year: '2019–22',
    title: 'A booking site people actually finish',
    desc: 'Led the React redesign of the quote and booking flow, with address autocomplete and an ~80-test Cypress suite.',
    metric: '+20%',
    metricLabel: 'quote requests',
    img: '/work/uscoachways.webp',
    alt: 'US Coachways homepage with the instant quote panel',
  },
  {
    client: 'SoccerPost',
    year: '2024–',
    title: 'Loyalty data that drives real campaigns',
    desc: 'Synced TapMango check-ins and purchases for ~20,000 members into segmented Klaviyo sends.',
    metric: '+15%',
    metricLabel: 'open rates',
    img: '/work/soccerpost-logo-white.png',
    alt: 'SoccerPost logo',
    logo: true,
  },
  {
    client: 'Atlas of Inspiring Latin American Scientists',
    year: 'Freelance',
    title: 'A directory students can run themselves',
    desc: 'Wix CMS of ~100 researcher profiles with SEO-friendly pages — the team adds scientists without touching layouts.',
    metric: '~100',
    metricLabel: 'profiles',
    img: '/work/atlas-latin-american-scientists.png',
    alt: 'Atlas of Inspiring Latin American Scientists homepage',
  },
  {
    client: 'Furry Land Mobile Grooming',
    year: '2024',
    title: 'Fewer bookings from outside the service area',
    desc: 'A WordPress/ACF zip-code checker on the booking flow, plus UTM tracking for paid campaigns.',
    metric: '−70%',
    metricLabel: 'out-of-area requests',
    img: '/work/furry-land.webp',
    alt: 'Furry Land Mobile Grooming homepage with the zip-code groomer finder',
  },
];

export const principles = [
  {
    n: '01',
    title: 'Talk to the people who’ll use it',
    desc: 'Before I write code, I sit with the store manager, the support rep or the client. The best fixes usually come out of that conversation.',
  },
  {
    n: '02',
    title: 'Measure, then build',
    desc: 'Lighthouse scores, conversion rates, ticket volume — I pick the number that matters and show how it moves.',
  },
  {
    n: '03',
    title: 'Leave it easy to run',
    desc: 'Whether it’s a CMS a non-technical team can update or a sync that runs on its own, I build things that don’t need me to babysit them.',
  },
];

export const jobs = [
  {
    years: 'Jul 2024 — Present',
    place: 'Eatontown, NJ',
    role: 'Full-Stack / Shopify Developer',
    company: 'SoccerPost',
    points: [
      'Built a Python Lightspeed → Shopify inventory sync for ~3,000 SKUs, cutting overselling ~60%.',
      'Led rollout of a Gorgias AI support agent that resolves ~30% of tickets, saving ~10 hours a week.',
      'Raised mobile Lighthouse score ~25 points and online conversion ~8% on the Shopify storefront.',
      'Go-to technical resource for ~25 staff across retail, marketing and operations.',
    ],
  },
  {
    years: 'Jan 2023 — Present',
    place: 'Jersey City, NJ',
    role: 'Full-Stack Web Developer',
    company: 'Freelance',
    points: [
      'Delivered 8+ sites and web apps with React, Next.js, Node.js, Shopify, WordPress and Wix.',
      'Ran A/B tests on landing pages and CTAs, raising lead-form conversions ~12% on average.',
    ],
  },
  {
    years: 'Mar 2019 — Dec 2022',
    place: 'Holmdel, NJ',
    role: 'Software Engineer, Front End',
    company: 'UsCoachways',
    points: [
      'Led the React booking-site redesign: ~35% faster mobile loads, ~20% more quote requests.',
      'Customized Salesforce lead routing, cutting average lead response time ~50%.',
      'Built an ~80-test Cypress suite and optimized SQL lookups ~40% on AWS and GCP.',
    ],
  },
];

export const quotes = [
  {
    text: 'Alex is a dedicated and hard working web developer. No matter the task he would never say “no” instead he would ask for some time and go out and figure out how to accomplish what was needed. … I cannot recommend Alex more as a person or a web developer.',
    name: 'David Battino',
    initials: 'DB',
    role: 'Salesforce Business Operations & Product Management',
    url: 'https://www.linkedin.com/in/dbattino/',
  },
  {
    text: 'His attention to detail, testing, and solving problems is exemplary. I have worked with Alex for over 3 years, he is loyal and always up to the task. … All in all a great employee and an even better person.',
    name: 'Joseph Heap Sr',
    initials: 'JH',
    role: 'Head of Paid Marketing, ContentMassive',
    url: 'https://www.linkedin.com/in/joseph-heap-sr-60a0146/',
  },
];

export const skills = [
  { name: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'SQL', 'GraphQL', 'Liquid', 'HTML5', 'CSS3'] },
  { name: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'React Native', 'Tailwind CSS'] },
  { name: 'E-commerce & platforms', items: ['Shopify', 'Lightspeed', 'Klaviyo', 'Gorgias', 'TapMango', 'Salesforce', 'Wix', 'WordPress'] },
  { name: 'Cloud & DevOps', items: ['AWS', 'Google Cloud', 'Firebase', 'Heroku', 'Git', 'Cypress'] },
  { name: 'Practices', items: ['REST APIs', 'OAuth 2.0', 'A/B testing', 'Responsive design', 'Figma', 'Jira'] },
];

export const resumeUrl = '/Alexander_Guevara_Resume.pdf';
export const email = 'alexgue26@hotmail.com';
export const linkedin = 'https://www.linkedin.com/in/alexanderguevara/';
export const github = 'https://github.com/ague26';
