/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Edit this file to customize your name, role, location, introduction,
 * skills/expertise, projects, contact details, and social links.
 */

const portfolioConfig = {
  identity: {
    name: 'Sanskruti',
    shortName: 'SANSS',
    brandMark: 'SANSS',
    role: 'Creative Developer & Digital Designer',
    location: 'London, UK',
    timezone: 'Europe/London',
    portfolioLabel: 'PERSONAL PORTFOLIO — DEMO',
    email: 'sanss@example.com',
    availability: 'Available for selected projects',
    siteUrl: 'https://sanss-demo.example.com',
    copyrightYear: '2025',
  },

  seo: {
    title: 'Sanskruti — Creative Developer & Digital Designer',
    description: 'Portfolio of Sanskruti (Sanss), a Creative Developer & Digital Designer based in London, UK, crafting interactive web experiences, design systems, and 3D digital products.',
    keywords: [
      'Sanskruti',
      'Sanss',
      'Creative Developer',
      'Digital Designer',
      'Portfolio Demo',
      'Interactive Design',
      'WebGL',
      'Three.js',
      'Design Systems',
      'Frontend Development',
      'Next.js',
      'React',
      'GSAP',
    ],
  },

  loader: {
    fullName: 'Sanskruti',
    tagline: 'Call me Sanss',
  },

  hero: {
    headlineTop: 'Remarkable',
    headlineBottom: 'Digital Experiences',
    intro: 'Creative Developer & Digital Designer based in London, UK — crafting interactive web environments, fluid motion systems, and expressive 3D digital products.',
    scrollLabel: 'Scroll Down',
  },

  about: {
    greeting: "Hey, my name's",
    name: 'Sanss!',
    portraitSrc: '/demo/portrait.webp',
    portraitAlt: 'Sanskruti — Creative Developer & Digital Designer',
    quoteLines: ['“Blending visual craft with interactive', 'engineering allows me to turn bold', 'concepts into tactile, memorable', 'digital experiences.”'],
    bioDesktopLines: [
      'A creative developer and digital designer based in London, UK.',
      'Focused on expressive interfaces, real-time 3D graphics, and',
      'high-craft front-end architecture. Every project balances',
      'editorial clarity with playful, responsive motion.',
    ],
    bioMobileLines: ['A creative developer and digital designer based in London, UK.', 'Focused on expressive interfaces, real-time 3D graphics, and', 'high-craft front-end architecture.'],
  },

  skills: {
    sectionTitle: 'Expertise',
    items: [
      {
        id: 'expertise-1',
        badgeName: 'company1',
        year: '01',
        title: 'Interactive Web & 3D',
        lines: [
          'Building immersive browser experiences',
          'with React Three Fiber, WebGL shaders,',
          'and physics-driven micro-interactions',
          'that feel tactile, fluid, and responsive',
          'across desktop and mobile viewports.',
        ],
      },
      {
        id: 'expertise-2',
        badgeName: 'company2',
        year: '02',
        title: 'Motion & Choreography',
        lines: [
          'Designing scroll-linked narratives and',
          'expressive page transitions using GSAP,',
          'Lenis smooth scrolling, and custom',
          'typography reveals tailored to each',
          'brand voice and visual rhythm.',
        ],
      },
      {
        id: 'expertise-3',
        badgeName: 'company3',
        year: '03',
        title: 'Design Systems & UI',
        lines: [
          'Structuring scalable component libraries,',
          'editorial grid layouts, and accessible',
          'front-end foundations that bridge',
          'visual direction with clean, maintainable',
          'production code.',
        ],
      },
    ],
  },

  quote: {
    text: 'Every digital product is an opportunity to balance technical precision with visual emotion — shaping interfaces that feel effortless, intentional, and alive.',
  },

  projects: {
    sectionTitle: 'Selected Projects',
    items: [
      {
        id: 'nexus',
        title: 'NEXUS',
        subtitle: 'Digital Brand Experience',
        img: '/demo/nexus.webp',
        date: '2025',
        category: 'Interactive Brand Platform',
        description: 'A fictional flagship brand experience combining real-time 3D product staging, editorial typography, and fluid scroll-driven storytelling.',
      },
      {
        id: 'monochrome',
        title: 'MONOCHROME',
        subtitle: 'Editorial Design System',
        img: '/demo/monochrome.webp',
        date: '2024',
        category: 'Design System & Web App',
        description: 'A conceptual monochrome design system and modular publishing grid built for high-contrast editorial layouts and rapid prototyping.',
      },
      {
        id: 'orbit',
        title: 'ORBIT',
        subtitle: 'Interactive Digital Experience',
        img: '/demo/orbit.webp',
        date: '2024',
        category: 'WebGL & Spatial Audio Concept',
        description: 'An experimental spatial web showcase exploring orbital navigation, generative shader surfaces, and kinetic typographic controls.',
      },
      {
        id: 'form',
        title: 'FORM',
        subtitle: 'Creative E-commerce Concept',
        img: '/demo/form.webp',
        date: '2023',
        category: 'E-commerce & Motion Direction',
        description: 'A fictional boutique storefront concept featuring tactile product transitions, lookbook grids, and a streamlined checkout flow.',
      },
    ],
  },

  preFooter: {
    headlineLines: ["Let's craft your", 'next digital', 'experience!'],
    subtitle: 'Available for selected projects — London, UK & remote.',
  },

  navigation: {
    sections: [
      { title: 'Home', targetId: 'home' },
      { title: 'About', targetId: 'about' },
      { title: 'Expertise', targetId: 'expertise' },
      { title: 'Projects', targetId: 'projects' },
      { title: 'Contact', targetId: 'contact' },
    ],
  },

  socialLinks: [
    { title: 'GitHub', href: 'https://example.com/github' },
    { title: 'LinkedIn', href: 'https://example.com/linkedin' },
    { title: 'Dribbble', href: 'https://example.com/dribbble' },
    { title: 'X / Twitter', href: 'https://example.com/twitter' },
  ],
};

export default portfolioConfig;
