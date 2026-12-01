import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import { MILESTONES } from '../data/milestones';

export type SearchCategory =
  | 'Command'
  | 'Projects'
  | 'Skills & Tech'
  | 'Education'
  | 'Achievements'
  | 'About & Vision';

export interface SearchItem {
  id: string;
  category: SearchCategory;
  title: string;
  subtitle: string;
  keywords: string;
  action:
    | { type: 'section'; sectionId: string }
    | { type: 'project'; projectId: string }
    | { type: 'skill'; skillId: string }
    | { type: 'theme' }
    | { type: 'sound' }
    | { type: 'top' }
    | { type: 'terminal' }
    | { type: 'resume' };
}

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [
    // Built-in Command Palette commands
    {
      id: 'cmd-home',
      category: 'Command',
      title: 'Go to Home',
      subtitle: 'Jump to Hero — The Digital Identity',
      keywords: 'home hero start core 3d',
      action: { type: 'section', sectionId: 'home' },
    },
    {
      id: 'cmd-about',
      category: 'Command',
      title: 'Open About',
      subtitle: 'The Mind Behind the Code & Personal Journey',
      keywords: 'about profile bio journey interests philosophy',
      action: { type: 'section', sectionId: 'about' },
    },
    {
      id: 'cmd-education',
      category: 'Command',
      title: 'View Education',
      subtitle: 'B.E. AI & ML at E.G.S. Pillay Engineering College',
      keywords: 'education college degree university 2030 first year',
      action: { type: 'section', sectionId: 'education' },
    },
    {
      id: 'cmd-skills',
      category: 'Command',
      title: 'Explore Skills',
      subtitle: 'Interactive Skill Constellation',
      keywords: 'skills constellation stack technologies',
      action: { type: 'section', sectionId: 'skills' },
    },
    {
      id: 'cmd-projects',
      category: 'Command',
      title: 'Open Projects',
      subtitle: 'Project Lab — 6 Featured Concepts & Case Studies',
      keywords: 'projects lab showcase portfolio case studies',
      action: { type: 'section', sectionId: 'projects' },
    },
    {
      id: 'cmd-certifications',
      category: 'Command',
      title: 'Open Certifications',
      subtitle: 'Verified Credential Gallery & Upload Preview',
      keywords: 'certifications credentials badges gallery',
      action: { type: 'section', sectionId: 'certifications' },
    },
    {
      id: 'cmd-achievements',
      category: 'Command',
      title: 'View Achievements',
      subtitle: 'Academic & Engineering Milestone Timeline',
      keywords: 'achievements milestones timeline workshop',
      action: { type: 'section', sectionId: 'achievements' },
    },
    {
      id: 'cmd-contact',
      category: 'Command',
      title: 'Open Contact',
      subtitle: 'Contact Command Center & LinkedIn',
      keywords: 'contact linkedin email github message location',
      action: { type: 'section', sectionId: 'contact' },
    },
    {
      id: 'cmd-theme',
      category: 'Command',
      title: 'Change Theme',
      subtitle: 'Switch between Deep Space Neon Blue and Futuristic Light Blue',
      keywords: 'theme dark light mode color appearance',
      action: { type: 'theme' },
    },
    {
      id: 'cmd-sound',
      category: 'Command',
      title: 'Toggle Sound',
      subtitle: 'Enable or mute futuristic UI audio cues',
      keywords: 'sound audio mute unmute ambient',
      action: { type: 'sound' },
    },
    {
      id: 'cmd-terminal',
      category: 'Command',
      title: 'Open Developer Terminal',
      subtitle: 'Launch interactive portfolio CLI',
      keywords: 'terminal cli console shell commands',
      action: { type: 'terminal' },
    },
    {
      id: 'cmd-resume',
      category: 'Command',
      title: 'Open Digital Resume',
      subtitle: 'Print-ready interactive resume & summary share',
      keywords: 'resume cv print profile share',
      action: { type: 'resume' },
    },
    {
      id: 'cmd-top',
      category: 'Command',
      title: 'Scroll to Top',
      subtitle: 'Return smoothly to the top of the page',
      keywords: 'scroll top up beginning',
      action: { type: 'top' },
    },
  ];

  // Projects
  for (const project of PROJECTS) {
    items.push({
      id: `proj-${project.id}`,
      category: 'Projects',
      title: `${project.number}. ${project.title}`,
      subtitle: `${project.subtitle} · ${project.technologies.join(', ')}`,
      keywords: `${project.title} ${project.category} ${project.summary} ${project.technologies.join(' ')} ${project.status}`,
      action: { type: 'project', projectId: project.id },
    });
  }

  // Skills & Technologies
  for (const skill of SKILLS) {
    items.push({
      id: `skill-${skill.id}`,
      category: 'Skills & Tech',
      title: skill.name,
      subtitle: `${skill.category} · ${skill.role}`,
      keywords: `${skill.name} ${skill.category} ${skill.explanation} ${skill.context}`,
      action: { type: 'skill', skillId: skill.id },
    });
  }

  // Education stages
  items.push({
    id: 'edu-main',
    category: 'Education',
    title: PROFILE.education.degree,
    subtitle: `${PROFILE.education.college} · ${PROFILE.education.level} · Expected ${PROFILE.education.expectedGraduation}`,
    keywords: `${PROFILE.education.degree} ${PROFILE.education.college} nagapattinam tamil nadu 2030`,
    action: { type: 'section', sectionId: 'education' },
  });

  // Achievements / Milestones
  for (const ms of MILESTONES) {
    items.push({
      id: `ms-${ms.id}`,
      category: 'Achievements',
      title: ms.title,
      subtitle: `${ms.category} · ${ms.period}`,
      keywords: `${ms.title} ${ms.summary} ${ms.details} ${ms.focusAreas.join(' ')}`,
      action: { type: 'section', sectionId: 'achievements' },
    });
  }

  // About & AVENIQ Vision
  items.push({
    id: 'vision-aveniq',
    category: 'About & Vision',
    title: `AVENIQ — ${PROFILE.aveniq.tagline}`,
    subtitle: PROFILE.aveniq.statusNote,
    keywords: `aveniq startup vision company data solutions entrepreneurship ${PROFILE.aveniq.technologyInterests.join(' ')}`,
    action: { type: 'section', sectionId: 'vision' },
  });

  for (const panel of PROFILE.aboutPanels) {
    items.push({
      id: `about-${panel.id}`,
      category: 'About & Vision',
      title: panel.title,
      subtitle: panel.summary,
      keywords: `${panel.title} ${panel.summary} ${panel.expanded}`,
      action: { type: 'section', sectionId: 'about' },
    });
  }

  return items;
}

export function searchPortfolio(query: string, index: SearchItem[] = buildSearchIndex()): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return index.filter((item) => item.category === 'Command');
  }

  const terms = q.split(/\s+/).filter(Boolean);

  return index
    .map((item) => {
      const haystack = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
      const titleLower = item.title.toLowerCase();
      let score = 0;

      for (const term of terms) {
        if (!haystack.includes(term)) return null;
        if (titleLower.startsWith(term)) score += 6;
        else if (titleLower.includes(term)) score += 4;
        else score += 1;
      }

      if (item.category === 'Command') score += 1;
      return { item, score };
    })
    .filter((entry): entry is { item: SearchItem; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}
