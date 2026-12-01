import { PROFILE } from '../data/profile';
import { PROJECTS, NEXUS_MODULES } from '../data/projects';
import { SKILLS } from '../data/skills';
import { MILESTONES } from '../data/milestones';

export interface TerminalEntry {
  id: string;
  command: string;
  lines: string[];
  tone?: 'default' | 'accent' | 'error';
}

export interface TerminalActionResult {
  lines: string[];
  tone?: 'default' | 'accent' | 'error';
  clear?: boolean;
  navigateTo?: string;
  openProjectId?: string;
  toggleTheme?: boolean;
  toggleSound?: boolean;
  openResume?: boolean;
}

export const TERMINAL_COMMANDS = [
  'help',
  'about',
  'education',
  'skills',
  'projects',
  'nexus',
  'aveniq',
  'milestones',
  'resume',
  'contact',
  'theme',
  'sound',
  'clear',
] as const;

export function getTerminalSuggestions(input: string): string[] {
  const clean = input.trim().toLowerCase();
  if (!clean) return [...TERMINAL_COMMANDS];
  return TERMINAL_COMMANDS.filter((cmd) => cmd.startsWith(clean));
}

export function executeTerminalCommand(rawInput: string): TerminalActionResult {
  const normalized = rawInput.trim().toLowerCase();
  if (!normalized) {
    return { lines: [] };
  }

  const [cmd, ...rest] = normalized.split(/\s+/);
  const arg = rest.join(' ');

  switch (cmd) {
    case 'help':
      return {
        tone: 'accent',
        lines: [
          'JOSHUA WELLINGTON // PORTFOLIO NAVIGATION TERMINAL',
          '--------------------------------------------------',
          'help         Show available portfolio commands',
          'about        Display Joshua Wellington profile summary',
          'education    View academic details & expected graduation',
          'skills       List technology categories & tools explored',
          'projects     Inspect all 6 projects in the Project Lab',
          'nexus        Explore NEXUS AI architecture & status',
          'aveniq       Read the AVENIQ entrepreneurial vision concept',
          'milestones   List real academic & engineering milestones',
          'resume       Open the interactive print-ready digital resume',
          'contact      Display verified LinkedIn & contact status',
          'theme        Switch between Deep Space & Light Blue themes',
          'sound        Toggle interactive futuristic audio feedback',
          'clear        Clear terminal history',
        ],
      };

    case 'about':
      return {
        navigateTo: 'about',
        lines: [
          `${PROFILE.fullName.toUpperCase()} — ${PROFILE.identitySummary}`,
          `Location: ${PROFILE.location}`,
          '',
          ...PROFILE.introduction,
        ],
      };

    case 'education':
      return {
        navigateTo: 'education',
        lines: [
          'ACADEMIC PROFILE',
          `Degree:    ${PROFILE.education.degree}`,
          `College:   ${PROFILE.education.college}`,
          `Level:     ${PROFILE.education.level}`,
          `Expected:  Graduation ${PROFILE.education.expectedGraduation}`,
          `Location:  ${PROFILE.education.location}`,
        ],
      };

    case 'skills': {
      const grouped = new Map<string, string[]>();
      for (const s of SKILLS) {
        const list = grouped.get(s.category) ?? [];
        list.push(s.name);
        grouped.set(s.category, list);
      }
      const lines = ['SKILL CONSTELLATION (NO FABRICATED PERCENTAGES)'];
      for (const [cat, items] of grouped.entries()) {
        lines.push(`• ${cat}: ${items.join(', ')}`);
      }
      return { navigateTo: 'skills', lines };
    }

    case 'projects': {
      if (arg) {
        const found = PROJECTS.find(
          (p) =>
            p.id.includes(arg) ||
            p.title.toLowerCase().includes(arg) ||
            p.number === arg,
        );
        if (found) {
          return {
            openProjectId: found.id,
            tone: 'accent',
            lines: [
              `Opening Project ${found.number}: ${found.title}`,
              `Status: ${found.status}`,
              `Summary: ${found.summary}`,
              `Tech: ${found.technologies.join(' · ')}`,
            ],
          };
        }
      }
      return {
        navigateTo: 'projects',
        lines: [
          'PROJECT LAB — 6 FEATURED CONCEPTS & BUILDS',
          ...PROJECTS.map(
            (p) => `[${p.number}] ${p.title} (${p.status}) — ${p.technologies.join(', ')}`,
          ),
          '',
          'Tip: Type "projects nexus" or "projects paypilot" to open a case study.',
        ],
      };
    }

    case 'nexus':
      return {
        tone: 'accent',
        openProjectId: 'nexus-ai',
        lines: [
          'NEXUS AI // MODULAR LOCAL DESKTOP ASSISTANT CONCEPT',
          'Stack Explored: Python · Ollama · Qwen2.5 · PySide6 · SQLite',
          '',
          'MODULES:',
          ...NEXUS_MODULES.map(
            (m) => `  [${m.status === 'Implemented Concept' ? 'CONCEPT' : 'PLANNED'}] ${m.name} (${m.layer})`,
          ),
        ],
      };

    case 'aveniq':
      return {
        navigateTo: 'vision',
        lines: [
          `AVENIQ — ${PROFILE.aveniq.tagline}`,
          `Status: ${PROFILE.aveniq.statusNote}`,
          '',
          PROFILE.aveniq.vision,
        ],
      };

    case 'milestones':
      return {
        navigateTo: 'achievements',
        lines: [
          'VERIFIED MILESTONES & JOURNEY',
          ...MILESTONES.map((m) => `• [${m.category}] ${m.title} (${m.period})`),
        ],
      };

    case 'resume':
      return {
        openResume: true,
        tone: 'accent',
        lines: ['Launching Interactive Digital Resume view (print-ready)...'],
      };

    case 'contact':
      return {
        navigateTo: 'contact',
        lines: [
          'CONTACT COMMAND CENTER',
          `LinkedIn: ${PROFILE.contact.linkedInUrl}`,
          `GitHub:   ${PROFILE.contact.githubUrl ?? `[Placeholder] ${PROFILE.contact.githubPlaceholderLabel}`}`,
          `Email:    ${PROFILE.contact.emailAddress ?? `[Placeholder] ${PROFILE.contact.emailPlaceholderLabel}`}`,
          `Location: ${PROFILE.contact.location}`,
        ],
      };

    case 'theme':
      return {
        toggleTheme: true,
        tone: 'accent',
        lines: ['Toggling visual theme between Deep Space Neon Blue and Futuristic Light Blue...'],
      };

    case 'sound':
      return {
        toggleSound: true,
        tone: 'accent',
        lines: ['Toggling Web Audio interactive sound engine...'],
      };

    case 'clear':
      return { clear: true, lines: [] };

    default:
      return {
        tone: 'error',
        lines: [
          `Unrecognized portfolio command: "${rawInput.trim()}".`,
          'This is a safe portfolio navigation terminal (OS commands are disabled).',
          'Type "help" to view all supported commands.',
        ],
      };
  }
}
