export interface LearningResource {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Project Guide';
  topic: string;
  summary: string;
  topicsCovered: string[];
}

export const LEARNING_RESOURCES: LearningResource[] = [
  {
    id: 'programming-foundations',
    title: 'Programming Foundations',
    level: 'Beginner',
    topic: 'Core Logic & Python',
    summary:
      'Start from scratch with clean problem-solving habits, variables, functions, data structures, and writing readable code.',
    topicsCovered: ['Python & JavaScript Basics', 'Control Flow & Functions', 'Debugging Mindset'],
  },
  {
    id: 'web-development-path',
    title: 'Modern Web Development',
    level: 'Beginner',
    topic: 'HTML, React & APIs',
    summary:
      'Learn how frontends talk to backends—building responsive layouts, React components, and deploying live on Vercel.',
    topicsCovered: ['Responsive Tailwind UI', 'React Components & Routing', 'REST API Integration'],
  },
  {
    id: 'ai-ml-essentials',
    title: 'Practical AI & LLM Integration',
    level: 'Intermediate',
    topic: 'AI Engineering',
    summary:
      'Move beyond theory and build real AI features: structured JSON outputs, prompt design, and resilient API key handling.',
    topicsCovered: ['Structured LLM Prompts', 'FastAPI AI Backends', 'Rate Limits & Fallbacks'],
  },
  {
    id: 'real-engineering-projects',
    title: 'Learn by Building Real Projects',
    level: 'Project Guide',
    topic: 'Hands-On Architecture',
    summary:
      'Understand how real apps like ClipSnap AI combine mobile clients, native Android modules, cloud APIs, and FFmpeg/Media3.',
    topicsCovered: ['Client + Server Architecture', 'On-Device vs Cloud Tradeoffs', 'Shipping Production Builds'],
  },
];
