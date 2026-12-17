// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Kaushal Kishore',
  role: 'Senior Product Engineer',
  location: 'New Delhi, India · working remotely',
  photo: './kaushal.png',
  intro:
    'I build web and mobile products end to end, mostly in TypeScript, Node.js and Python on AWS: the data model, the API, the UI, the infrastructure and the third-party integrations around them.',
  cvFile: './Kaushal-Kishore-CV.pdf',
}

export const contact = {
  email: 'hikkishore@gmail.com',
  phone: '+91-8210700247',
  linkedin: 'https://www.linkedin.com/in/hikkishore',
  linkedinLabel: 'linkedin.com/in/hikkishore',
  github: 'https://github.com/hikkdev',
  githubLabel: 'github.com/hikkdev',
}

// The 17 platforms behind iSocial's integration layer, drawn around the photo in the hero.
export const platforms = [
  'Facebook', 'Instagram', 'Threads', 'X', 'LinkedIn', 'YouTube',
  'Google Business', 'Pinterest', 'TikTok', 'Reddit', 'Snapchat', 'Twitch',
  'Kick', 'VK', 'Bluesky', 'Discord', 'Substack',
]

export type Work = {
  name: string
  kind: string
  status: 'Live' | 'Pre-launch' | 'Under NDA' | 'Internal'
  link?: { href: string; label: string }
  summary: string
  points: string[]
  stack: string[]
}

export const work: Work[] = [
  {
    name: 'iSocial',
    kind: 'Social media management SaaS',
    status: 'Live',
    link: { href: 'https://isoci.al', label: 'isoci.al' },
    summary: 'Schedule and publish to every major network from one place.',
    points: [
      'Built the integration layer for 17 platforms, including Bluesky over AT Protocol OAuth.',
      'Took the product through Meta App Review, Google OAuth verification, the TikTok app review and Direct Post audit, LinkedIn Community Management API and Pinterest Standard access.',
      'Moved the product to a new domain while keeping every OAuth and webhook callback on a stable API host, so no platform app had to be re-registered.',
      'Built Stripe subscription billing with trials and in-app plan changes, and a staff console for integration keys and secrets.',
    ],
    stack: ['TypeScript', 'Node.js', 'AWS (multi-region)', 'Terraform', 'Cloudflare', 'Stripe', 'Resend'],
  },
  {
    name: 'ADX',
    kind: 'Marketplace for outdoor (OOH) advertising',
    status: 'Pre-launch',
    summary: 'Connects advertisers, media owners and field agents. Demo on request.',
    points: ["Built the platform's backend, website, admin console and Android apps."],
    stack: ['Node.js', 'TypeScript', 'AWS', 'Terraform', 'Android'],
  },
  {
    name: 'Location intelligence platform',
    kind: 'Geospatial analytics',
    status: 'Under NDA',
    summary: 'Details are confidential. Happy to talk about the stack.',
    points: [],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL / PostGIS', 'Redis', 'H3', 'OSRM', 'Next.js', 'MapLibre', 'Docker', 'GitHub Actions'],
  },
  {
    name: 'TradingOS',
    kind: 'Trading platform',
    status: 'Internal',
    summary: 'Imports TradingView Pine Script strategies and runs them as native strategies for live execution.',
    points: ['Strategies only go live after 2-year backtests clear fixed profit-factor, win-rate and risk-to-reward gates.'],
    stack: ['Pine Script', 'Backtesting'],
  },
]

export type Role = {
  title: string
  org: string
  place: string
  from: string
  to: string
  points: string[]
}

export const experience: Role[] = [
  {
    title: 'Founding Engineer',
    org: 'Keysquare Technologies',
    place: 'New Delhi (remote)',
    from: '2023',
    to: 'Present',
    points: ['Builds iSocial, ADX and a confidential location intelligence platform.'],
  },
  {
    title: 'Founding Engineer',
    org: 'Technocrypt',
    place: 'New Delhi',
    from: '2020',
    to: 'Present',
    points: [
      'Designed and developed client websites and web applications in PHP and Java, from UI design through backend and deployment.',
      'Built and maintained client WordPress websites with Elementor and Kadence, from layout and design to launch.',
      'Ran several affiliate-marketing blogs for about two years, handling on-page SEO across niches including guitars, home decor, pets and projectors for the German market.',
    ],
  },
  {
    title: 'Freelance WordPress Developer',
    org: 'Self-employed',
    place: 'Remote',
    from: '2019',
    to: '2020',
    points: ['Built and maintained WordPress sites for several dozen small-business clients with Elementor and Kadence.'],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'PHP', 'SQL', 'Pine Script'] },
  { group: 'Backend', items: ['Node.js', 'FastAPI', 'SQLAlchemy', 'Spring Boot', 'REST APIs', 'OAuth 2.0 / OpenID Connect', 'Webhooks'] },
  { group: 'Frontend and mobile', items: ['Next.js', 'React', 'MapLibre', 'HTML', 'CSS', 'Web design', 'WordPress (Elementor, Kadence)', 'Android apps on Google Play'] },
  { group: 'Data and geospatial', items: ['PostgreSQL', 'PostGIS', 'Redis', 'H3 spatial indexing', 'OSRM routing'] },
  { group: 'Cloud and DevOps', items: ['AWS (multi-region)', 'Terraform', 'Docker', 'Cloudflare', 'GitHub Actions'] },
  { group: 'Testing', items: ['pytest', 'Isolated test databases', 'CI on every change'] },
  { group: 'Payments and email', items: ['Stripe Billing', 'Resend'] },
  { group: 'Other', items: ['On-page SEO'] },
]

export const aiWorkflow =
  'For over a year, AI coding agents (Claude, ChatGPT) have been part of my daily workflow: scaffolding integrations, refactoring, writing tests and docs, and debugging. Every change is reviewed before it ships.'

export const workingStyle =
  'I do my best work in small, autonomous, remote teams that work closely with product, and I have worked with European and US clients across time zones.'

export const hobbies = ['Reading', 'Learning new things', 'Coding', 'Sci-fi films', 'Trekking']
