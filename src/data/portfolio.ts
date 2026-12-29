export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  status: 'Active Project' | 'In Development' | 'Upcoming Slot';
  image?: string;
  /** Visual style for placeholder preview artwork when no screenshot path is set */
  previewTheme?: 'blue' | 'gold' | 'violet' | 'cyan' | 'ember';
  technologies: string[];
  features?: string[];
  liveUrl?: string;
  githubUrl?: string;
  year?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string[];
  /** Optional editable badge/price note — leave empty to hide pricing */
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  accentWidth: string; // Visual bar proportion (stylistic accent, not an invented mastery score)
  items: string[];
}

export interface ArsenalTool {
  id: string;
  name: string;
  shortLabel: string;
  accentColor: string;
  bgTint: string;
  category: string;
}

export interface SocialLink {
  label: string;
  href: string; // Leave empty ('') when not yet provided — no fake URLs
  handle: string;
}

export const PORTFOLIO_CONFIG = {
  // ── Identity (edit these to personalize the entire site) ──
  brandName: 'MOHAMMED NIYAS',
  brandInitials: 'MN',
  eyebrow: "HEY, I'M",
  preloaderWordmark: 'HELLO',
  preloaderTagline: 'THE DEVELOPER & CREATIVE TECHNOLOGIST YOU NEED',
  heroRoles: ['FULL STACK DEVELOPER', 'CREATIVE TECHNOLOGIST'],
  heroBio:
    'Building cinematic, high-performance web applications where sharp engineering meets bold interactive design.',
  heroImage: '/images/hero-portrait.png',
  aboutImage: '/images/about-portrait.jpg',
  themeAccent: '#FF1010',
  resumeUrl: '', // Add your resume PDF URL here when ready

  // ── Navigation (exact 5 compact links matching the reference monitor; logo returns Home) ──
  navLinks: [
    { id: 'projects', label: 'PROJECTS' },
    { id: 'about', label: 'ABOUT' },
    { id: 'services', label: 'SERVICES' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'contact', label: 'CONTACT' },
  ],
  navCtaLabel: "LET'S TALK",

  // ── Honest Configurable Highlights Strip (edit with your real numbers) ──
  stats: [
    { value: 3, suffix: '+', label: 'FEATURED BUILDS' },
    { value: 15, suffix: '+', label: 'CORE TECHNOLOGIES' },
    { value: 100, suffix: '%', label: 'RESPONSIVE DESIGN' },
  ] as StatItem[],

  // ── About Section ──
  aboutHeadingTop: 'ABOUT',
  aboutHeadingBottom: 'MOHAMMED NIYAS',
  aboutParagraphs: [
    "I'm a developer focused on building modern full-stack web experiences that feel fast, purposeful, and visually unforgettable. Replace this editable placeholder bio with your own story, education, or focus areas.",
    'From clean front-end architecture and motion systems to APIs and database integrations, I enjoy turning complex ideas into intuitive, high-impact interfaces.',
  ],
  aboutHighlights: [
    'Full-Stack Web Apps',
    'Interactive UI & Motion',
    'Clean TypeScript Code',
    'Modern API & Database Design',
    'Responsive Engineering',
    'AI-Assisted Workflows',
  ],

  // ── Projects Grid (6 slots to preserve the reference 3×2 cinematic grid) ──
  projectsHeading: 'PROJECTS',
  projectsSubheading: 'SELECTED BUILDS & UPCOMING SLOTS — EDITABLE IN PORTFOLIO.TS',
  projects: [
    {
      id: 'split-smart',
      title: 'Split Smart',
      subtitle: 'AI-Powered Money Manager',
      description:
        'An AI-powered money manager and expense-splitting application designed to help individuals and groups track spending, split bills effortlessly, and manage personal finances cleanly.',
      category: 'Full-Stack Web App',
      status: 'Active Project',
      image: '/images/project-splitsmart.jpg',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Vercel'],
      features: [
        'Expense management',
        'Group expense splitting',
        'Financial tracking',
        'User authentication',
        'AI-powered assistance',
      ],
      liveUrl: 'https://split-smart-money-manager.vercel.app/',
      githubUrl: 'https://github.com/MDniyas-tech/SplitSmart_Money_Manager',
      year: 'Project 01',
    },
    {
      id: 'time-up',
      title: 'Time-Up',
      subtitle: 'Web Application Project',
      description:
        'A website project built for the web. Replace this editable summary with the verified features, tech stack, screenshots, and links once ready.',
      category: 'Web Project',
      status: 'Active Project',
      image: '/images/project-timeup.jpg',
      previewTheme: 'blue',
      technologies: ['Add Verified Stack'],
      features: ['Add verified project highlights in src/data/portfolio.ts'],
      liveUrl: 'https://time-up-delta.vercel.app/',
      githubUrl: 'https://github.com/MDniyas-tech/Time-Up',
      year: 'Project 02',
    },
    {
      id: 'lostfound',
      title: 'LOSTFOUND',
      subtitle: 'Smart Campus Lost & Found',
      description:
        'A smart campus lost-and-found web application. Replace this editable summary with the verified features, tech stack, and screenshots anytime.',
      category: 'Web Project',
      status: 'Active Project',
      image: '/images/project-lostfound.jpg',
      previewTheme: 'gold',
      technologies: ['Add Verified Stack'],
      features: ['Add verified project highlights in src/data/portfolio.ts'],
      liveUrl: 'https://smart-campus-lostfound.vercel.app/',
      githubUrl: 'https://github.com/MDniyas-tech/Smart-Campus-LostFound',
      year: 'Project 03',
    },
    {
      id: 'future-slot-02',
      title: 'Upcoming Project 04',
      subtitle: 'Reserved Portfolio Slot',
      description:
        'Placeholder slot ready for an interactive UI, AI tool, or experimental creative coding showcase.',
      category: 'Future Build',
      status: 'Upcoming Slot',
      previewTheme: 'violet',
      technologies: ['Editable Slot'],
      year: 'Coming Soon',
    },
    {
      id: 'future-slot-03',
      title: 'Upcoming Project 05',
      subtitle: 'Reserved Portfolio Slot',
      description:
        'Placeholder slot ready for a backend, dashboard, or real-time web platform showcase.',
      category: 'Future Build',
      status: 'Upcoming Slot',
      previewTheme: 'cyan',
      technologies: ['Editable Slot'],
      year: 'Coming Soon',
    },
    {
      id: 'future-slot-04',
      title: 'Upcoming Project 06',
      subtitle: 'Reserved Portfolio Slot',
      description:
        'Placeholder slot reserved for future client or personal engineering projects.',
      category: 'Future Build',
      status: 'Upcoming Slot',
      previewTheme: 'ember',
      technologies: ['Editable Slot'],
      year: 'Coming Soon',
    },
  ] as ProjectItem[],

  // ── Services / Capabilities Accordion (mirrors reference stacked glass rows) ──
  servicesHeading: 'CAPABILITIES',
  servicesSubheading: 'CORE AREAS OF FOCUS — CUSTOMIZE SCOPE & DETAILS ANYTIME',
  services: [
    {
      id: 'frontend-dev',
      number: '01',
      title: 'Frontend Engineering',
      summary: 'Responsive, high-contrast interfaces built with React, TypeScript, and Tailwind CSS.',
      details: [
        'Component-driven architecture & clean state flow',
        'Performance-minded animations with Framer Motion & GSAP',
        'Mobile-first responsive layouts & accessibility best practices',
      ],
      tag: 'UI / UX',
    },
    {
      id: 'fullstack-apps',
      number: '02',
      title: 'Full-Stack Web Apps',
      summary: 'End-to-end applications powered by Node.js, Express, REST APIs, and PostgreSQL / Supabase.',
      details: [
        'Authentication flows and structured database schemas',
        'Clean API endpoints and secure environment configuration',
        'Cloud deployment workflows on Vercel',
      ],
      tag: 'WEB APP',
    },
    {
      id: 'interactive-motion',
      number: '03',
      title: 'Interactive & Creative Web',
      summary: 'Cinematic landing pages, atmospheric canvas visuals, and scroll-triggered storytelling.',
      details: [
        'GPU-friendly particle fields and ambient lighting systems',
        'Custom transitions, modals, and micro-interactions',
        'Reduced-motion support and smooth cross-device fallbacks',
      ],
      tag: 'MOTION',
    },
    {
      id: 'ai-dev',
      number: '04',
      title: 'AI-Assisted Development',
      summary: 'Practical integration of modern AI workflows and prompt engineering into product experiences.',
      details: [
        'Rapid prototyping and iterative problem solving',
        'Modern developer tooling & clean refactoring',
        'Focus on shipping maintainable, real-world web software',
      ],
      tag: 'AI TOOLS',
    },
  ] as ServiceItem[],

  // ── Technical Skills 2×3 Grid (matches reference cards with glowing crimson bars) ──
  skillsHeading: 'TECHNICAL SKILLS',
  skillsSubheading: 'TECHNOLOGIES & WORKFLOWS — MARK YOUR OWN PROFICIENCY AS DESIRED',
  skills: [
    {
      id: 'frontend',
      title: 'Frontend',
      accentWidth: '92%',
      items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      accentWidth: '80%',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      id: 'database',
      title: 'Database',
      accentWidth: '76%',
      items: ['Supabase', 'PostgreSQL'],
    },
    {
      id: 'tools',
      title: 'Tools & Deployment',
      accentWidth: '85%',
      items: ['Git', 'GitHub', 'Vercel', 'VS Code'],
    },
    {
      id: 'ai-creative',
      title: 'AI & Creative Dev',
      accentWidth: '82%',
      items: ['AI-Assisted Development', 'Prompt Engineering', 'Modern Web Tools'],
    },
    {
      id: 'motion-ui',
      title: 'Motion & Visuals',
      accentWidth: '78%',
      items: ['Framer Motion', 'GSAP ScrollTrigger', 'Canvas Particles', 'Responsive Design'],
    },
  ] as SkillCategory[],

  // ── My Arsenal Icon Dock (mirrors glowing square tiles above Contact) ──
  arsenalHeading: 'MY ARSENAL',
  arsenal: [
    {
      id: 'react',
      name: 'React',
      shortLabel: 'Re',
      accentColor: '#38BDF8',
      bgTint: 'rgba(56, 189, 248, 0.14)',
      category: 'Frontend',
    },
    {
      id: 'ts',
      name: 'TypeScript',
      shortLabel: 'TS',
      accentColor: '#3B82F6',
      bgTint: 'rgba(59, 130, 246, 0.16)',
      category: 'Language',
    },
    {
      id: 'tw',
      name: 'Tailwind CSS',
      shortLabel: 'Tw',
      accentColor: '#22D3EE',
      bgTint: 'rgba(34, 211, 238, 0.14)',
      category: 'Styling',
    },
    {
      id: 'node',
      name: 'Node.js',
      shortLabel: 'Nd',
      accentColor: '#22C55E',
      bgTint: 'rgba(34, 197, 94, 0.14)',
      category: 'Backend',
    },
    {
      id: 'supabase',
      name: 'Supabase',
      shortLabel: 'Sb',
      accentColor: '#10B981',
      bgTint: 'rgba(16, 185, 129, 0.15)',
      category: 'Database',
    },
    {
      id: 'gsap',
      name: 'GSAP Motion',
      shortLabel: 'Gs',
      accentColor: '#FF2020',
      bgTint: 'rgba(255, 32, 32, 0.16)',
      category: 'Animation',
    },
    {
      id: 'git',
      name: 'Git & GitHub',
      shortLabel: 'Gt',
      accentColor: '#F97316',
      bgTint: 'rgba(249, 115, 22, 0.15)',
      category: 'Version Control',
    },
    {
      id: 'vercel',
      name: 'Vercel',
      shortLabel: 'Vc',
      accentColor: '#FFFFFF',
      bgTint: 'rgba(255, 255, 255, 0.12)',
      category: 'Deploy',
    },
  ] as ArsenalTool[],

  // ── Contact Section ──
  contactEyebrow: 'GET IN TOUCH',
  contactHeading: 'CONTACT',
  contactSubtitle: "Have an idea or want to work together? Let's build something extraordinary.",
  contactEmail: 'your.email@example.com', // Replace with your real email address
  contactDirectLabel: 'DIRECT EMAIL',
  contactDirectValue: 'your.email@example.com',
  // Optional: set VITE_FORMSPREE_ENDPOINT or VITE_CONTACT_ENDPOINT in .env to enable live POST submissions
  contactEndpointEnvKey: 'VITE_CONTACT_ENDPOINT',

  // ── Social Links (leave href blank until you add your real URLs) ──
  socials: [
    { label: 'GitHub', href: '', handle: 'Add GitHub URL' },
    { label: 'LinkedIn', href: '', handle: 'Add LinkedIn URL' },
    { label: 'Email', href: 'mailto:your.email@example.com', handle: 'your.email@example.com' },
    { label: 'Instagram', href: '', handle: 'Optional' },
  ] as SocialLink[],

  footerCopyright: 'MOHAMMED NIYAS. ALL RIGHTS RESERVED.',
};
