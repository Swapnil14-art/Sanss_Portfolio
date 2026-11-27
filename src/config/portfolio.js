/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Edit this file to customize your name, role, location, introduction,
 * skills & tools, contents index, projects, contact details, and social links.
 */

const portfolioConfig = {
  identity: {
    name: 'Sanskruti',
    shortName: 'SANSS',
    brandMark: 'SANSS',
    role: 'Creative Developer & Digital Designer',
    portfolioLabel: 'PERSONAL PORTFOLIO — DEMO',
    email: 'sanss@example.com',
    siteUrl: 'https://sanss-demo.example.com',
    copyrightYear: '2025',
  },

  seo: {
    title: 'Sanskruti — Creative Developer & Digital Designer',
    description: 'Portfolio of Sanskruti (Sanss), a Creative Developer & Digital Designer crafting interactive web experiences, brand identities, and digital products.',
    keywords: ['Sanskruti', 'Sanss', 'Creative Developer', 'Digital Designer', 'Logo Design', 'Character Design', 'Publication Design', 'Branding Design', 'Portfolio'],
  },

  loader: {
    fullName: 'Sanskruti',
    tagline: 'Call me Sanss',
  },

  hero: {
    headlineTop: 'Remarkable',
    headlineBottom: 'Digital Experiences',
    intro: 'Creative Developer & Digital Designer — crafting interactive web environments, fluid motion systems, and expressive visual identities.',
    scrollLabel: 'Scroll Down',
  },

  about: {
    greeting: "Hey, my name's",
    name: 'Sanss!',
    portraitSrc: '/demo/portrait.webp',
    portraitAlt: 'Sanskruti — Creative Developer & Digital Designer',
    quoteLines: ['“Blending visual craft with interactive', 'engineering allows me to turn bold', 'concepts into tactile, memorable', 'digital experiences.”'],
    bioDesktopLines: [
      'A creative developer and digital designer focused on',
      'expressive interfaces, real-time 3D graphics, and',
      'high-craft front-end architecture. Every project balances',
      'editorial clarity with playful, responsive motion.',
    ],
    bioMobileLines: ['A creative developer and digital designer focused on', 'expressive interfaces, real-time 3D graphics, and', 'high-craft front-end architecture.'],
    skillsAndTools: {
      skillsLabel: 'Skills',
      skills: 'Logo Design · Character Design · Publication Design · Branding',
      toolsLabel: 'Tools',
      tools: 'Adobe Illustrator · Photoshop · InDesign · Figma',
    },
  },

  contents: {
    sectionTitle: 'Contents',
    sideLabel: 'Index',
    items: [
      {
        id: 'content-logo-design',
        badgeName: 'company1',
        number: '01',
        title: 'Logo Design',
        description: 'Creating distinctive visual identities through simple, memorable symbols and typography.',
      },
      {
        id: 'content-character-design',
        badgeName: 'company2',
        number: '02',
        title: 'Character Design',
        description: 'Developing expressive characters with unique personalities, shapes, and visual styles.',
      },
      {
        id: 'content-publication-design',
        badgeName: 'company3',
        number: '03',
        title: 'Publication Design',
        description: 'Designing editorial layouts that combine typography, imagery, and structured visual storytelling.',
      },
      {
        id: 'content-branding-design',
        badgeName: 'company1',
        number: '04',
        title: 'Branding Design',
        description: 'Building cohesive brand systems through color, typography, and visual consistency.',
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
        id: 'logo-design',
        contentTargetId: 'content-logo-design',
        title: 'Logo Design',
        subtitle: 'Visual Identity & Marks',
        img: '/demo/nexus.webp',
        date: '01',
        description: 'Creating distinctive visual identities through simple, memorable symbols and typography.',
      },
      {
        id: 'character-design',
        contentTargetId: 'content-character-design',
        title: 'Character Design',
        subtitle: 'Illustration & Personality',
        img: '/demo/monochrome.webp',
        date: '02',
        description: 'Developing expressive characters with unique personalities, shapes, and visual styles.',
      },
      {
        id: 'publication-design',
        contentTargetId: 'content-publication-design',
        title: 'Publication Design',
        subtitle: 'Editorial & Print Systems',
        img: '/demo/orbit.webp',
        date: '03',
        description: 'Designing editorial layouts that combine typography, imagery, and structured visual storytelling.',
      },
      {
        id: 'branding-design',
        contentTargetId: 'content-branding-design',
        title: 'Branding Design',
        subtitle: 'Cohesive Brand Systems',
        img: '/demo/form.webp',
        date: '04',
        description: 'Building cohesive brand systems through color, typography, and visual consistency.',
      },
    ],
  },

  preFooter: {
    headlineLines: ["Let's craft your", 'next digital', 'experience!'],
  },

  navigation: {
    sections: [
      { title: 'Home', targetId: 'home' },
      { title: 'About', targetId: 'about' },
      { title: 'Contents', targetId: 'contents' },
      { title: 'Projects', targetId: 'projects' },
      { title: 'Contact', targetId: 'contact' },
    ],
  },

  socialLinks: [
    { title: 'LinkedIn', href: 'https://example.com/linkedin' },
    { title: 'X / Twitter', href: 'https://example.com/twitter' },
  ],
};

export default portfolioConfig;
