import portfolioConfig from '@src/config/portfolio';

const projectsLinks = portfolioConfig.projects.items.map((project) => ({
  title: `${project.title} — ${project.subtitle}`,
  targetId: project.id,
}));

export default projectsLinks;
