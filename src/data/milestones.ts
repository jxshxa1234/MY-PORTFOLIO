export type MilestoneCategory =
  | 'All'
  | 'Academic'
  | 'Engineering'
  | 'Workshops'
  | 'Entrepreneurship';

export interface MilestoneItem {
  id: string;
  category: Exclude<MilestoneCategory, 'All'>;
  period: string;
  title: string;
  summary: string;
  details: string;
  focusAreas: string[];
}

export const MILESTONE_CATEGORIES: MilestoneCategory[] = [
  'All',
  'Academic',
  'Engineering',
  'Workshops',
  'Entrepreneurship',
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'be-aiml',
    category: 'Academic',
    period: 'First Year · Expected 2030',
    title: 'Pursuing B.E. Artificial Intelligence & Machine Learning',
    summary:
      'Enrolled at E.G.S. Pillay Engineering College in Nagapattinam, building core foundations in computing and AI.',
    details:
      'Establishing a strong academic grounding in C, Python, engineering mathematics, and core software problem-solving while preparing for upcoming machine learning and systems coursework.',
    focusAreas: ['E.G.S. Pillay Engineering College', 'B.E. AI & ML', 'Class of 2030'],
  },
  {
    id: 'ai-powered-dev',
    category: 'Engineering',
    period: 'Ongoing Exploration',
    title: 'Exploring AI-Powered Software Development',
    summary:
      'Investigating local LLM inference, prompt engineering workflows, and AI-assisted product prototyping.',
    details:
      'Hands-on exploration with local model runners like Ollama and Qwen2.5 alongside Google AI Studio to understand how intelligent components integrate reliably into everyday software.',
    focusAreas: ['Local LLMs', 'AI-Assisted Workflows', 'Application Architecture'],
  },
  {
    id: 'independent-projects',
    category: 'Engineering',
    period: 'Project Lab Portfolio',
    title: 'Building Independent Software Projects',
    summary:
      'Designing and prototyping six distinct personal concepts across desktop AI, browser games, real-time chat, mobile accessibility, and NLP.',
    details:
      'Working independently on NEXUS AI, Tic Tac Toe by NEXUS, Project_Unknown, PayPilot AI, VoiceCall AI, and a newly started Sentiment Analysis exploration to translate ideas into tangible engineering experience.',
    focusAreas: ['6 Project Concepts', 'Full-Stack Exploration', 'Hands-On Prototyping'],
  },
  {
    id: 'genai-workshop',
    category: 'Workshops',
    period: 'Workshop Participation',
    title: 'Participating in a Generative AI Workshop',
    summary:
      'Actively participating in Generative AI workshop sessions and building interactive digital experiences.',
    details:
      'Applying Generative AI principles to practical product creation, experimenting with interactive web engineering, and collaborating with fellow learners exploring modern AI tools.',
    focusAreas: ['Generative AI', 'Applied Prototyping', 'Peer Learning'],
  },
  {
    id: 'ai-entrepreneurship',
    category: 'Entrepreneurship',
    period: 'Long-Term Horizon',
    title: 'Exploring Entrepreneurship in AI Technology',
    summary:
      'Shaping long-term product thinking and envisioning AVENIQ as a future AI data solutions concept.',
    details:
      'Studying how technical insights become sustainable technology products—focusing on AI data infrastructure, ethical design, and developer-friendly tooling as a long-term entrepreneurial path.',
    focusAreas: ['AVENIQ Concept', 'Product Thinking', 'AI Data Solutions'],
  },
];
