export type ProjectCategory =
  | 'All'
  | 'AI & Assistants'
  | 'Web & Games'
  | 'Real-Time Systems'
  | 'Mobile & Accessibility'
  | 'NLP Exploration';

export type ProjectVisualId =
  | 'nexus'
  | 'tictactoe'
  | 'unknown'
  | 'paypilot'
  | 'voicecall'
  | 'sentiment';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  status: string;
  visualId: ProjectVisualId;
  accentHex: string;
  summary: string;
  technologies: string[];
  /** Only populated if real URLs are provided */
  githubUrl: string | null;
  liveDemoUrl: string | null;
  /** Optional interactive link to an in-portfolio playground tab */
  playgroundTab?: 'sentiment' | 'tictactoe' | 'nexus';
  relatedIds: string[];
  caseStudy: {
    overview: string;
    problem: string;
    approach: string;
    technologiesDetail: string;
    implementation: string;
    currentStatus: string;
    futureImprovements: string[];
  };
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Assistants',
  'Web & Games',
  'Real-Time Systems',
  'Mobile & Accessibility',
  'NLP Exploration',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nexus-ai',
    number: '01',
    title: 'NEXUS AI',
    subtitle: 'Modular Local AI Desktop Assistant Concept',
    category: 'AI & Assistants',
    featured: true,
    status: 'Active Concept & Prototype',
    visualId: 'nexus',
    accentHex: '#00C8FF',
    summary:
      'A modular AI desktop assistant concept combining local AI intelligence, conversational understanding, coding assistance, memory and learning capabilities.',
    technologies: ['Python', 'Ollama', 'Qwen2.5', 'PySide6', 'SQLite'],
    githubUrl: null,
    liveDemoUrl: null,
    playgroundTab: 'nexus',
    relatedIds: ['voicecall-ai', 'sentiment-analysis'],
    caseStudy: {
      overview:
        'NEXUS AI is a modular desktop assistant concept built around privacy-first local AI execution. It explores how a student developer can unify conversational chat, coding assistance, and structured local memory inside one cohesive desktop interface.',
      problem:
        'Many everyday AI tools rely entirely on cloud subscriptions and fragmented browser tabs, leaving limited room to customize local memory, desktop integration, and modular assistant behaviors.',
      approach:
        'Designed a layered modular concept in Python: PySide6 for the native desktop interface, Ollama running Qwen2.5 locally for language inference, and SQLite for structured local memory persistence.',
      technologiesDetail:
        'Technologies explored include Python for core orchestration, Ollama for local model serving, Qwen2.5 for conversational and coding tasks, PySide6 for desktop UI, and SQLite for local memory records.',
      implementation:
        'Structured around clearly separated modules—desktop interface layer, local model bridge, conversation context store, and planned specialist skills—allowing each capability to be prototyped independently.',
      currentStatus:
        'Active personal concept and iterative desktop prototype. Core local conversational and modular architecture ideas are being explored and refined alongside first-year coursework.',
      futureImprovements: [
        'Expand structured memory retrieval across past coding sessions in SQLite.',
        'Add modular plugin routing for focused study, code review, and note organization tasks.',
        'Refine desktop UI responsiveness and streaming output handling in PySide6.',
      ],
    },
  },
  {
    id: 'tic-tac-toe-nexus',
    number: '02',
    title: 'Tic Tac Toe by NEXUS',
    subtitle: 'Interactive Browser Strategy Game with AI Opponent',
    category: 'Web & Games',
    featured: true,
    status: 'Interactive Build',
    visualId: 'tictactoe',
    accentHex: '#00F0FF',
    summary:
      'An interactive browser-based Tic Tac Toe game with an AI opponent and custom futuristic interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: null,
    liveDemoUrl: null,
    playgroundTab: 'tictactoe',
    relatedIds: ['nexus-ai', 'project-unknown'],
    caseStudy: {
      overview:
        'Tic Tac Toe by NEXUS transforms a classic grid strategy game into a sleek futuristic browser experience featuring a responsive AI opponent and clean visual polish.',
      problem:
        'Standard tutorial implementations of Tic Tac Toe often stop at basic unstyled grids with random computer moves rather than delivering engaging gameplay and intentional interface design.',
      approach:
        'Built a custom futuristic browser interface using HTML, CSS, and JavaScript paired with decision-making AI opponent logic and immediate win-state visual feedback.',
      technologiesDetail:
        'Built with pure web fundamentals: semantic HTML structure, modern CSS styling and hover/state animations, and vanilla JavaScript game state and AI opponent logic.',
      implementation:
        'Encapsulates board state, turn management, winning line detection, and AI move selection cleanly so every game resets reliably. A playable edition is embedded directly inside the Project Playground on this portfolio.',
      currentStatus:
        'Working browser game concept with a live playable implementation available in this site’s Project Playground.',
      futureImprovements: [
        'Add optional two-player pass-and-play mode and keyboard grid navigation.',
        'Track multi-round match streaks cleanly in local storage.',
        'Explore move-explanation visualization showing how the AI evaluates forks and blocks.',
      ],
    },
  },
  {
    id: 'project-unknown',
    number: '03',
    title: 'PROJECT_UNKNOWN',
    subtitle: 'Real-Time Chat Platform with Temporary Retention',
    category: 'Real-Time Systems',
    featured: true,
    status: 'Architecture & Prototype Concept',
    visualId: 'unknown',
    accentHex: '#008CFF',
    summary:
      'A real-time chat platform concept with room links and temporary message retention.',
    technologies: ['Node.js', 'Express.js', 'Socket.IO', 'Supabase'],
    githubUrl: null,
    liveDemoUrl: null,
    relatedIds: ['paypilot-ai', 'tic-tac-toe-nexus'],
    caseStudy: {
      overview:
        'PROJECT_UNKNOWN explores lightweight, link-based real-time chat rooms designed around temporary message retention instead of permanent chat archives.',
      problem:
        'Quick study groups and temporary collaborations often require creating accounts or leaving permanent chat histories behind when users simply need a shareable room for a short session.',
      approach:
        'Architected a real-time room flow using Node.js and Express.js for room routes, Socket.IO for live bidirectional messaging, and Supabase for structured room metadata and time-bounded retention concepts.',
      technologiesDetail:
        'Technologies explored: Node.js runtime, Express.js server routing, Socket.IO WebSocket event channels, and Supabase for temporary message persistence.',
      implementation:
        'Modeled room-creation links, instant broadcast events to connected room participants, and scheduled cleanup concepts for expiring temporary conversations.',
      currentStatus:
        'Real-time platform concept under active technical exploration as part of backend and full-stack learning.',
      futureImprovements: [
        'Add explicit room expiry countdown indicators and participant join/leave notices.',
        'Implement rate limiting and input sanitization middleware on all room events.',
        'Deploy a live demo environment once backend hosting is finalized.',
      ],
    },
  },
  {
    id: 'paypilot-ai',
    number: '04',
    title: 'PayPilot AI',
    subtitle: 'AI-Powered Digital Payment Experience Concept',
    category: 'AI & Assistants',
    featured: false,
    status: 'Hackathon Concept',
    visualId: 'paypilot',
    accentHex: '#38BDF8',
    summary:
      'An AI-powered payment-related hackathon project concept focused on a polished digital payment experience.',
    technologies: ['Google AI Studio', 'AI-Assisted Development'],
    githubUrl: null,
    liveDemoUrl: null,
    relatedIds: ['nexus-ai', 'project-unknown'],
    caseStudy: {
      overview:
        'PayPilot AI is a hackathon project concept imagining how intelligent guidance and clean interface design can simplify everyday digital payment workflows.',
      problem:
        'Digital payment interfaces can feel cluttered when users want quick clarity on payment flows, categorization, and transaction confirmation without cognitive friction.',
      approach:
        'Used rapid product ideation and AI-assisted development workflows via Google AI Studio to craft a clear, high-trust digital payment interface concept.',
      technologiesDetail:
        'Tools explored include Google AI Studio and modern AI-assisted development workflows for rapid UI prototyping and interaction design.',
      implementation:
        'Focused on interaction clarity, visual hierarchy, and guided user flows appropriate for a fast-paced hackathon demonstration rather than live financial rails.',
      currentStatus:
        'Completed hackathon concept prototype. Not connected to live banking or production payment processors.',
      futureImprovements: [
        'Design clearer accessibility and confirmation safeguards for guided payment flows.',
        'Explore sandboxed payment API simulation for safer end-to-end UX testing.',
        'Document user journey wireframes and edge-case error handling.',
      ],
    },
  },
  {
    id: 'voicecall-ai',
    number: '05',
    title: 'VoiceCall AI',
    subtitle: 'Accessible Android AI Voice Assistant Concept',
    category: 'Mobile & Accessibility',
    featured: false,
    status: 'Mobile Concept Exploration',
    visualId: 'voicecall',
    accentHex: '#22D3EE',
    summary:
      'An Android AI voice-assistant application concept designed around voice-driven interactions and accessibility for visually impaired users.',
    technologies: ['Android Studio', 'AI Integration Concepts'],
    githubUrl: null,
    liveDemoUrl: null,
    relatedIds: ['nexus-ai', 'sentiment-analysis'],
    caseStudy: {
      overview:
        'VoiceCall AI is an Android application concept centered on voice-first interaction design to support hands-free, accessible communication and assistance for visually impaired users.',
      problem:
        'Many mobile applications prioritize dense visual layouts and tiny touch targets, creating barriers for users who rely on voice-first navigation and audio feedback.',
      approach:
        'Explored an Android-first interaction model in Android Studio emphasizing spoken prompts, low-friction voice triggers, and clear audio responses powered by AI integration concepts.',
      technologiesDetail:
        'Technologies explored: Android Studio mobile environment and conversational AI integration concepts focused on speech-first accessibility.',
      implementation:
        'Mapped accessible voice interaction loops—listening state, intent interpretation, clear spoken confirmation, and error recovery without requiring complex screen navigation.',
      currentStatus:
        'Early mobile concept exploration. Focused on accessibility principles and Android development foundations.',
      futureImprovements: [
        'Test screen-reader compatibility (TalkBack) alongside custom voice commands.',
        'Explore offline speech-to-text fallbacks for reliable accessibility in low-connectivity areas.',
        'Conduct usability feedback sessions to refine audio pacing and confirmation cues.',
      ],
    },
  },
  {
    id: 'sentiment-analysis',
    number: '06',
    title: 'Sentiment Analysis',
    subtitle: 'Textual Emotional Polarity Exploration',
    category: 'NLP Exploration',
    featured: false,
    status: 'Newly Started',
    visualId: 'sentiment',
    accentHex: '#60A5FA',
    summary:
      'A newly started project focused on analysing textual sentiment and understanding emotional polarity.',
    technologies: ['To be updated according to actual implementation'],
    githubUrl: null,
    liveDemoUrl: null,
    playgroundTab: 'sentiment',
    relatedIds: ['nexus-ai', 'voicecall-ai'],
    caseStudy: {
      overview:
        'A newly initiated Natural Language Processing project focused on understanding how software analyzes textual sentiment and emotional polarity across everyday sentences.',
      problem:
        'Human language carries nuance—negations, intensifiers, and mixed emotions—making accurate sentiment interpretation a foundational challenge in AI & ML.',
      approach:
        'Starting with problem framing, text preprocessing concepts, and clear evaluation criteria before locking in a specific model architecture or training dataset.',
      technologiesDetail:
        'Technologies to be updated according to actual implementation as the project progresses from exploration to trained evaluation.',
      implementation:
        'Currently in the initial scoping and experimentation stage. In this portfolio’s Project Playground, a clearly labeled local illustrative lexicon demonstration lets visitors explore polarity concepts transparently while real ML implementation is underway.',
      currentStatus:
        'Newly started exploration. Model architecture, dataset, and evaluation benchmarks have not yet been finalized and will be documented honestly once implemented.',
      futureImprovements: [
        'Select and document an open benchmark dataset with transparent train/test splits.',
        'Compare baseline classical NLP models against modern transformer approaches.',
        'Publish real measured evaluation metrics once experimentation is completed.',
      ],
    },
  },
];

export interface NexusModuleNode {
  id: string;
  name: string;
  layer: 'Interface' | 'Intelligence' | 'Memory' | 'Automation';
  status: 'Implemented Concept' | 'Planned Capability';
  description: string;
  tech: string;
}

export const NEXUS_MODULES: NexusModuleNode[] = [
  {
    id: 'desktop-shell',
    name: 'PySide6 Desktop Shell',
    layer: 'Interface',
    status: 'Implemented Concept',
    description:
      'Native desktop window structure explored for clean conversational layouts and local-first responsiveness.',
    tech: 'Python · PySide6',
  },
  {
    id: 'local-llm-bridge',
    name: 'Local LLM Bridge',
    layer: 'Intelligence',
    status: 'Implemented Concept',
    description:
      'Connects desktop prompts directly to locally served Qwen2.5 models via Ollama without mandatory cloud dependencies.',
    tech: 'Ollama · Qwen2.5',
  },
  {
    id: 'sqlite-memory',
    name: 'SQLite Structured Memory',
    layer: 'Memory',
    status: 'Implemented Concept',
    description:
      'Lightweight relational store designed to persist conversation sessions and structured user preferences locally.',
    tech: 'SQLite · Python',
  },
  {
    id: 'coding-copilot',
    name: 'Context-Aware Coding Assistant',
    layer: 'Intelligence',
    status: 'Planned Capability',
    description:
      'Planned workspace-aware code explanation, debugging assistance, and snippet organization tailored to student workflows.',
    tech: 'Python · Local Context Indexing',
  },
  {
    id: 'adaptive-learning',
    name: 'Long-Term Learning & Recall',
    layer: 'Memory',
    status: 'Planned Capability',
    description:
      'Planned semantic recall layer to retrieve relevant study notes and past project context across sessions.',
    tech: 'SQLite · Retrieval Concepts',
  },
  {
    id: 'agent-plugins',
    name: 'Modular Agent Tool Runner',
    layer: 'Automation',
    status: 'Planned Capability',
    description:
      'Planned safe tool-dispatching module enabling structured local task automation with explicit user approval.',
    tech: 'AI Agent Concepts · Modular Python',
  },
];
