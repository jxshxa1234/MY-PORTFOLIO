export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'AI & Technology';

export interface SkillNode {
  id: string;
  name: string;
  shortLabel: string;
  category: Exclude<SkillCategory, 'All'>;
  explanation: string;
  role: string;
  relatedProjectIds: string[];
  context: string;
  /** Normalized coordinates (0..100) carefully spaced to avoid any label collision */
  x: number;
  y: number;
  /** Simulated depth layer (0.2 to 1.0) for mouse parallax */
  z: number;
  connections: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'Database',
  'AI & Technology',
];

export const SKILLS: SkillNode[] = [
  // PROGRAMMING (Top-Left Quadrant)
  {
    id: 'c-lang',
    name: 'C',
    shortLabel: 'C',
    category: 'Programming',
    explanation:
      'Foundational procedural systems language used to build strong mental models of memory, control flow, and algorithmic logic.',
    role: 'Core programming foundation and engineering coursework language.',
    relatedProjectIds: [],
    context: 'Studied and practiced during First Year B.E. AI & ML engineering fundamentals.',
    x: 12,
    y: 26,
    z: 0.4,
    connections: ['python', 'sqlite'],
  },
  {
    id: 'python',
    name: 'Python',
    shortLabel: 'Python',
    category: 'Programming',
    explanation:
      'Versatile high-level language central to artificial intelligence experiments, scripting, desktop prototyping, and text processing.',
    role: 'Primary language for AI assistant architecture and machine learning exploration.',
    relatedProjectIds: ['nexus-ai', 'sentiment-analysis'],
    context: 'Explored actively in NEXUS AI (with PySide6 & Ollama) and ongoing AI & ML learning.',
    x: 26,
    y: 16,
    z: 0.9,
    connections: ['c-lang', 'gen-ai-tools', 'ai-app-dev', 'ai-agents', 'sqlite'],
  },

  // FRONTEND (Bottom-Left Quadrant)
  {
    id: 'html',
    name: 'HTML',
    shortLabel: 'HTML',
    category: 'Frontend',
    explanation:
      'Semantic structural backbone of the web enabling accessible documents, interactive layouts, and clean browser interfaces.',
    role: 'Structuring responsive web interfaces and browser-based interactive applications.',
    relatedProjectIds: ['tic-tac-toe-nexus', 'project-unknown'],
    context: 'Applied directly in browser projects including Tic Tac Toe by NEXUS and web prototypes.',
    x: 13,
    y: 62,
    z: 0.35,
    connections: ['css', 'javascript'],
  },
  {
    id: 'css',
    name: 'CSS',
    shortLabel: 'CSS',
    category: 'Frontend',
    explanation:
      'Visual styling and layout system powering responsive grids, motion, dark/light theming, and futuristic interface aesthetics.',
    role: 'Crafting custom UI aesthetics, responsive behavior, and visual feedback.',
    relatedProjectIds: ['tic-tac-toe-nexus'],
    context: 'Used to design custom futuristic browser interfaces with clean visual hierarchy.',
    x: 22,
    y: 84,
    z: 0.55,
    connections: ['html', 'javascript'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    shortLabel: 'JavaScript',
    category: 'Frontend',
    explanation:
      'Dynamic programming language driving client-side interactivity, game logic, real-time communication, and full-stack web apps.',
    role: 'Powering interactive frontend logic, game AI opponents, and server scripting.',
    relatedProjectIds: ['tic-tac-toe-nexus', 'project-unknown'],
    context: 'Implemented in Tic Tac Toe by NEXUS and bridged into backend concepts with Node.js.',
    x: 34,
    y: 66,
    z: 0.9,
    connections: ['html', 'css', 'nodejs', 'ai-app-dev'],
  },

  // BACKEND (Bottom-Center / Bottom-Right)
  {
    id: 'nodejs',
    name: 'Node.js',
    shortLabel: 'Node.js',
    category: 'Backend',
    explanation:
      'Event-driven JavaScript runtime enabling real-time web servers, APIs, and lightweight backend services.',
    role: 'Server runtime for real-time communication prototypes and full-stack web concepts.',
    relatedProjectIds: ['project-unknown'],
    context: 'Explored as the server foundation for Project_Unknown real-time chat rooms.',
    x: 52,
    y: 78,
    z: 0.7,
    connections: ['javascript', 'expressjs', 'socketio', 'supabase'],
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    shortLabel: 'Express.js',
    category: 'Backend',
    explanation:
      'Minimalist Node.js web framework used to define clean HTTP routes, middleware pipelines, and room endpoints.',
    role: 'Routing and web server orchestration layer for backend concepts.',
    relatedProjectIds: ['project-unknown'],
    context: 'Paired with Node.js and Socket.IO in Project_Unknown to manage room links and requests.',
    x: 72,
    y: 88,
    z: 0.45,
    connections: ['nodejs', 'socketio'],
  },
  {
    id: 'socketio',
    name: 'Socket.IO',
    shortLabel: 'Socket.IO',
    category: 'Backend',
    explanation:
      'Bidirectional event-based communication library enabling instant messaging, room presence, and real-time updates.',
    role: 'Real-time event transport for multi-user chat room synchronization.',
    relatedProjectIds: ['project-unknown'],
    context: 'Core real-time communication technology explored in Project_Unknown.',
    x: 84,
    y: 70,
    z: 0.8,
    connections: ['nodejs', 'expressjs', 'supabase'],
  },

  // DATABASE (Center & Mid-Right)
  {
    id: 'sqlite',
    name: 'SQLite',
    shortLabel: 'SQLite',
    category: 'Database',
    explanation:
      'Lightweight, embedded relational database ideal for local-first desktop software, structured memory storage, and fast queries.',
    role: 'Local persistent memory and structured data storage for desktop AI prototypes.',
    relatedProjectIds: ['nexus-ai'],
    context: 'Explored in NEXUS AI for storing local conversation memory and structured assistant state.',
    x: 34,
    y: 42,
    z: 0.55,
    connections: ['c-lang', 'python', 'supabase', 'ai-agents'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    shortLabel: 'Supabase',
    category: 'Database',
    explanation:
      'Modern Postgres-backed developer platform offering structured persistence, realtime capabilities, and straightforward SDKs.',
    role: 'Cloud data layer explored for room state and temporary message retention concepts.',
    relatedProjectIds: ['project-unknown'],
    context: 'Explored alongside Node.js and Socket.IO for Project_Unknown data persistence.',
    x: 84,
    y: 50,
    z: 0.6,
    connections: ['nodejs', 'socketio', 'sqlite'],
  },

  // AI & TECHNOLOGY (Upper-Right Constellation Arc — generously spaced)
  {
    id: 'gen-ai-tools',
    name: 'Generative AI Tools',
    shortLabel: 'GenAI Tools',
    category: 'AI & Technology',
    explanation:
      'Practical workflow fluency with modern generative AI platforms, local inference runners like Ollama, and ideation environments like Google AI Studio.',
    role: 'Accelerating experimentation, local model evaluation, and rapid concept prototyping.',
    relatedProjectIds: ['nexus-ai', 'paypilot-ai', 'voicecall-ai'],
    context: 'Applied across Generative AI workshop sessions, PayPilot AI, and local Qwen2.5 experiments.',
    x: 52,
    y: 12,
    z: 0.85,
    connections: ['python', 'ai-assisted-dev', 'ai-app-dev'],
  },
  {
    id: 'ai-assisted-dev',
    name: 'AI-Assisted Development',
    shortLabel: 'AI-Assisted Dev',
    category: 'AI & Technology',
    explanation:
      'Combining human architectural judgment with AI coding workflows to prototype, debug, and iterate on software more effectively.',
    role: 'Speeding up UI exploration, hackathon ideation, and iterative learning loops.',
    relatedProjectIds: ['paypilot-ai', 'tic-tac-toe-nexus'],
    context: 'Used thoughtfully during hackathon prototyping and personal software engineering projects.',
    x: 81,
    y: 16,
    z: 0.65,
    connections: ['gen-ai-tools', 'ai-app-dev'],
  },
  {
    id: 'ai-app-dev',
    name: 'AI Application Development',
    shortLabel: 'AI App Dev',
    category: 'AI & Technology',
    explanation:
      'Designing end-to-end applications that integrate conversational intelligence, voice accessibility, or text analysis into usable interfaces.',
    role: 'Turning AI capabilities into cohesive desktop, web, and mobile user experiences.',
    relatedProjectIds: ['nexus-ai', 'paypilot-ai', 'voicecall-ai', 'sentiment-analysis'],
    context: 'Central focus connecting NEXUS AI, VoiceCall AI, PayPilot AI, and Sentiment Analysis.',
    x: 58,
    y: 44,
    z: 0.95,
    connections: ['python', 'javascript', 'gen-ai-tools', 'ai-assisted-dev', 'ai-agents'],
  },
  {
    id: 'ai-agents',
    name: 'AI Agent Concepts',
    shortLabel: 'AI Agents',
    category: 'AI & Technology',
    explanation:
      'Exploring modular assistant architectures capable of tool use, contextual memory, task routing, and goal-directed assistance.',
    role: 'Conceptual blueprint for modular local assistants and intelligent automation.',
    relatedProjectIds: ['nexus-ai', 'voicecall-ai'],
    context: 'Explored deeply through the modular design of NEXUS AI and future AVENIQ workflows.',
    x: 82,
    y: 32,
    z: 0.8,
    connections: ['python', 'sqlite', 'ai-app-dev'],
  },
];
