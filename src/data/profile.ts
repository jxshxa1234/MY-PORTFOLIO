export interface NavItem {
  id: string;
  label: string;
  shortLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home' },
  { id: 'about', label: 'About', shortLabel: 'About' },
  { id: 'education', label: 'Education', shortLabel: 'Education' },
  { id: 'skills', label: 'Skills', shortLabel: 'Skills' },
  { id: 'projects', label: 'Projects', shortLabel: 'Projects' },
  { id: 'certifications', label: 'Certifications', shortLabel: 'Certs' },
  { id: 'achievements', label: 'Achievements', shortLabel: 'Milestones' },
  { id: 'vision', label: 'Vision', shortLabel: 'AVENIQ' },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact' },
];

export const PROFILE = {
  fullName: 'Joshua Wellington',
  brandName: 'JOSHUA WELLINGTON',
  projectTitle: 'JOSHUA WELLINGTON — THE DIGITAL UNIVERSE',
  tagline: 'ENGINEERING THE FUTURE, ONE IDEA AT A TIME.',
  heroHeadlineTop: 'BEYOND CODE.',
  heroHeadlineBottom: 'INTO INTELLIGENCE.',
  heroSubtitle: 'Building Intelligent Experiences. Exploring the Future.',
  roles: [
    'AI & Machine Learning Student',
    'Aspiring AI Engineer',
    'Software Developer',
    'Technology Enthusiast',
  ],
  identitySummary:
    'AI & Machine Learning Student · Aspiring AI Engineer · Software Developer · Technology Enthusiast',
  location: 'Nagapattinam, Tamil Nadu, India',
  introduction: [
    'I am Joshua Wellington, an Artificial Intelligence and Machine Learning student passionate about building intelligent software, exploring emerging technologies and transforming ideas into practical digital experiences.',
    'I enjoy experimenting with artificial intelligence, developing software projects, exploring intelligent automation and continuously expanding my technical knowledge.',
    'My long-term vision is to build meaningful technology products and contribute to the future of intelligent computing.',
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Software Engineering',
    'Frontend Development',
    'AI Agents',
    'Intelligent Automation',
    'Product Development',
    'Technology Entrepreneurship',
  ],
  education: {
    degree: 'B.E. Artificial Intelligence and Machine Learning',
    college: 'E.G.S. Pillay Engineering College',
    level: 'First Year',
    expectedGraduation: '2030',
    location: 'Nagapattinam, Tamil Nadu, India',
    stages: [
      {
        id: 'year-1',
        phase: 'Year 1 · Current',
        title: 'Foundations of Computing & Engineering',
        status: 'In Progress',
        summary:
          'Building core fundamentals in programming with C and Python, engineering mathematics, problem solving, and early software architecture.',
        details: [
          'Developing structured programming foundations in C and Python.',
          'Exploring web development fundamentals (HTML, CSS, JavaScript) alongside coursework.',
          'Participating in Generative AI workshops and building independent software prototypes.',
        ],
      },
      {
        id: 'year-2-3',
        phase: 'Years 2–3 · Upcoming Curriculum',
        title: 'Core AI, Machine Learning & Systems Engineering',
        status: 'Planned Academic Progression',
        summary:
          'Upcoming undergraduate focus on data structures, algorithms, machine learning models, deep learning architectures, and database systems.',
        details: [
          'Deepening statistical modeling, neural networks, and natural language processing fundamentals.',
          'Transitioning early concepts like NEXUS AI and Sentiment Analysis into rigorously evaluated implementations.',
          'Expanding collaborative engineering and open-source software practices.',
        ],
      },
      {
        id: 'year-4',
        phase: '2030 · Expected Graduation',
        title: 'B.E. AI & ML Capstone & Venture Readiness',
        status: 'Target Milestone',
        summary:
          'Expected completion of the Bachelor of Engineering degree in Artificial Intelligence and Machine Learning at E.G.S. Pillay Engineering College.',
        details: [
          'Synthesizing four years of AI research and full-stack software development into capstone engineering work.',
          'Advancing long-term technology product and data-focused entrepreneurship goals including the AVENIQ concept.',
        ],
      },
    ],
  },
  aboutPanels: [
    {
      id: 'journey',
      title: 'My Journey',
      kicker: 'First-Year AI & ML Student',
      summary:
        'Transitioning curiosity about intelligent systems into hands-on software prototypes during my first year of engineering.',
      expanded:
        'As a first-year B.E. Artificial Intelligence and Machine Learning student at E.G.S. Pillay Engineering College in Nagapattinam, I treat every new concept as a blueprint to build. Rather than waiting until later semesters, I actively experiment with local LLMs, real-time web architectures, accessible voice concepts, and interactive frontend interfaces to turn theory into working experiences.',
    },
    {
      id: 'interests',
      title: 'My Interests',
      kicker: 'Across Intelligence & Engineering',
      summary:
        'Focused on the intersection of Artificial Intelligence, Generative AI, AI Agents, Frontend Craft, and Product Development.',
      expanded:
        'My curiosity spans both the algorithmic layer and the human interface layer: how local and cloud AI models reason, how intelligent automation reduces friction, how frontend engineering communicates complex systems clearly, and how early technical ideas evolve into purposeful products.',
    },
    {
      id: 'philosophy',
      title: 'My Development Philosophy',
      kicker: 'Honest Craft, Real Iteration',
      summary:
        'Learn in the open, prototype deliberately, stay transparent about what is built versus planned, and prioritize real usability.',
      expanded:
        'Great technology combines rigorous fundamentals with thoughtful user experience. I believe in understanding tools from first principles, building clean modular architectures, keeping accessibility front and center, and representing every project honestly—documenting both current progress and the engineering steps ahead.',
    },
    {
      id: 'vision',
      title: 'My Future Vision',
      kicker: 'Intelligent Computing & Entrepreneurship',
      summary:
        'Long-term ambition to engineer meaningful AI products and build future AI data solutions through the AVENIQ concept.',
      expanded:
        'I am preparing not just to study technology, but to help shape it. Over the coming years through graduation in 2030 and beyond, my goal is to master machine learning engineering, build dependable AI-powered applications, and explore technology entrepreneurship focused on high-trust AI data infrastructure.',
    },
  ],
  journeyTimeline: [
    {
      period: 'Foundation',
      title: 'Entering B.E. AI & Machine Learning',
      detail:
        'Enrolled in the B.E. Artificial Intelligence and Machine Learning program at E.G.S. Pillay Engineering College (Expected Graduation: 2030).',
    },
    {
      period: 'Exploration',
      title: 'Independent Software & AI Prototyping',
      detail:
        'Started building hands-on experiments spanning desktop AI assistant architecture (NEXUS AI), browser game AI (Tic Tac Toe by NEXUS), and real-time chat (Project_Unknown).',
    },
    {
      period: 'Workshops & Hackathons',
      title: 'Generative AI Workshop & Rapid Ideation',
      detail:
        'Participated in a Generative AI workshop and explored AI-assisted product concepts such as PayPilot AI and accessibility-oriented VoiceCall AI.',
    },
    {
      period: 'Horizon',
      title: 'NLP Exploration & AVENIQ Concept',
      detail:
        'Initiated a new Sentiment Analysis project while shaping the long-term entrepreneurial vision for AVENIQ as a future AI data solutions venture.',
    },
  ],
  contact: {
    linkedInUrl: 'https://www.linkedin.com/in/joshua-wellington-21408b401/',
    linkedInHandle: 'linkedin.com/in/joshua-wellington-21408b401',
    // Explicitly null until real URL / email is configured by Joshua
    githubUrl: null as string | null,
    githubPlaceholderLabel: 'GitHub profile URL to be added',
    emailAddress: null as string | null,
    emailPlaceholderLabel: 'Direct email address to be configured',
    location: 'Nagapattinam, Tamil Nadu, India',
    resumePdfUrl: null as string | null,
  },
  aveniq: {
    name: 'AVENIQ',
    statusNote: 'Planned Future Concept · Not Yet Registered or Operational',
    tagline: 'BUILDING THE NEXT GENERATION OF AI DATA SOLUTIONS.',
    vision:
      'To build an independent technology venture focused on structured, trustworthy, and practical AI data infrastructure that empowers developers and organizations to train, evaluate, and deploy intelligent systems responsibly.',
    missionConcept:
      'Bridge the gap between raw real-world information and reliable AI workflows through thoughtful data tooling, automation pipelines, and developer-first interfaces.',
    futurePossibilities: [
      {
        title: 'AI Dataset Curation Workflows',
        description:
          'Conceptual tools for organizing, cleaning, and validating structured text and multimodal datasets with clear provenance.',
      },
      {
        title: 'Evaluation & Quality Pipelines',
        description:
          'Exploring repeatable evaluation frameworks to help student builders and teams measure model behavior honestly before shipping.',
      },
      {
        title: 'Intelligent Automation Layer',
        description:
          'Combining AI agents with deterministic validation rules to transform messy operational inputs into clean, usable data structures.',
      },
      {
        title: 'Accessible Developer Tooling',
        description:
          'Designing clear, approachable interfaces so emerging builders can work with AI data pipelines without enterprise complexity.',
      },
    ],
    technologyInterests: [
      'Data Engineering Fundamentals',
      'Local & Cloud LLM Workflows',
      'Evaluation Datasets',
      'AI Agent Orchestration',
      'Structured Storage (SQLite & Supabase)',
      'Ethical & Transparent AI Practices',
    ],
  },
};
