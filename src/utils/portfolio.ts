import { ProjectCategory, ProjectItem } from '../data/portfolioData';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.categories.includes(category));
}

export function getCategoryCounts(
  projects: ProjectItem[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    all: projects.length,
    hardware: 0,
    web: 0,
    study: 0,
  };

  for (const project of projects) {
    for (const cat of project.categories) {
      counts[cat] += 1;
    }
  }

  return counts;
}

export function formatTechList(tech: string[]): string {
  return tech.join(' · ');
}

export function buildMailtoUrl(email: string, subject?: string): string {
  const trimmedEmail = email.trim();
  if (!subject || !subject.trim()) {
    return `mailto:${trimmedEmail}`;
  }
  return `mailto:${trimmedEmail}?subject=${encodeURIComponent(subject.trim())}`;
}
