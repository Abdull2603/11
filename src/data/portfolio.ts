export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  year: string;
  role: string;
  stack: string[];
  overview: string;
  highlights: string[];
  windowFile: string;
}

export const PROFILE = {
  name: 'Muhammad Abdullah',
  role: 'Programmer & Frontend Developer',
  heroWindowTitle: 'abdullah.profile.js',
  heroTagline: 'Frontend Developer & BSCS Student at UMT Lahore.',
  heroSubline:
    'Originally from Jhang, Pakistan. Crafting responsive interfaces with HTML, CSS, JavaScript & C++.',
  email: 'abdullahmuhammad2603@gmail.com',
  phoneDisplay: '+92 319 6096580',
  whatsappUrl: 'https://wa.me/923196096580',
  location: 'Jhang & UMT Lahore, Pakistan',
  aboutParagraphs: [
    "I'm a programmer and frontend developer originally from Jhang, Pakistan, currently pursuing BS Computer Science at the University of Management and Technology (UMT), Lahore.",
    'Beyond code, I explore video editing, cryptocurrency & fintech markets, and marathon running—building discipline and consistency in every project.',
  ],
  coreSkills: 'HTML5, CSS3, JavaScript, Responsive Design, C++, OOP, DSA, SQL',
  services: 'Portfolio Websites, Frontend Development, Landing Pages, Responsive UI, Logo Design',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-pubg',
    slug: 'pubg-tournament-website',
    title: 'PUBG Tournament Website',
    category: 'Esports & Gaming',
    summary:
      'Esports & Gaming — Interactive tournament hub, match brackets, and live squad registration.',
    image: '/src/assets/images/project_pubg_arena_1795707426461.jpg',
    imageAlt: 'PUBG Tournament Website esports interface mockup',
    year: '2026',
    role: 'Frontend Developer & UI Designer',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Grid'],
    overview:
      'Designed and built an interactive esports tournament hub tailored for competitive PUBG mobile and PC squads. The platform streamlines squad check-ins, displays multi-stage elimination brackets, and gives spectators clear match schedules and tactical drop-zone previews.',
    highlights: [
      'Structured group-stage and knockout tournament bracket visualization with clear match pairings.',
      'Streamlined squad registration workflow capturing captain handle, region, and verified roster slots.',
      'Dark-mode visual hierarchy engineered for long viewing sessions during live tournament streams.',
    ],
    windowFile: 'pubg-arena.html',
  },
  {
    id: 'project-portfolio',
    slug: 'personal-portfolio-website',
    title: 'Personal Portfolio Website',
    category: 'Personal Brand',
    summary:
      'Personal Brand — Responsive showcase highlighting skills, services, and interactive project previews.',
    image: '/src/assets/images/project_portfolio_showcase_1795707427270.jpg',
    imageAlt: 'Personal Portfolio Website dark-mode developer showcase',
    year: '2026',
    role: 'Design & Frontend Engineering',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Typography'],
    overview:
      'A refined dark-mode personal showcase built around macOS window framing, editorial serif accents, and crisp geometric typography. Designed to present technical skills, freelance services, and selected case studies without visual clutter.',
    highlights: [
      'Custom macOS window framing paired with responsive typography across desktop and mobile viewports.',
      'Focused single-page Work and Info tab architecture for instant navigation without page reloads.',
      'Accessible keyboard navigation, high-contrast neutral surfaces, and lightweight zero-bloat CSS.',
    ],
    windowFile: 'portfolio.profile.js',
  },
  {
    id: 'project-webdev',
    slug: 'web-development-projects',
    title: 'Web Development Projects',
    category: 'UI & Web Solutions',
    summary:
      'UI & Web Solutions — Responsive landing pages, custom JS widgets, and modern frontend builds.',
    image: '/src/assets/images/project_webdev_suite_1795707427218.jpg',
    imageAlt: 'Web Development Projects responsive landing page suite',
    year: '2025 – 2026',
    role: 'Frontend Developer',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
    overview:
      'A curated suite of responsive landing pages, interactive JavaScript UI widgets, and client-ready frontend components. Built with clean semantic markup, fluid CSS layouts, and dependable cross-device responsiveness.',
    highlights: [
      'Modular landing page templates optimized for mobile-first readability and fast initial load.',
      'Custom vanilla JavaScript interactive widgets including filterable grids, modals, and form validation.',
      'Consistent spacing and color discipline across multi-device breakpoints from phone to widescreen.',
    ],
    windowFile: 'web-solutions.tsx',
  },
];
