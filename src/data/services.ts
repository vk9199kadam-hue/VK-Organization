export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Development',
    category: 'Web Platforms',
    description:
      'Modern, responsive web applications and SaaS platforms built with clean UI, scalable APIs, and reliable deployment.',
    deliverables: ['React / TypeScript Frontends', 'FastAPI & Node.js Backends', 'Vercel & Cloud Deployment'],
  },
  {
    id: 'mobile-apps',
    title: 'Android & Mobile App Development',
    category: 'Mobile Apps',
    description:
      'Practical cross-platform and native Android applications with smooth UX, local media processing, and cloud integration.',
    deliverables: ['React Native / Expo Apps', 'Custom Android Kotlin Modules', 'APK Packaging & Release Setup'],
  },
  {
    id: 'ai-solutions',
    title: 'AI-Powered Solutions',
    category: 'Artificial Intelligence',
    description:
      'Integrating LLMs and intelligent workflows into real products—content analysis, automation assistants, and smart tooling.',
    deliverables: ['Gemini / LLM API Integration', 'Multi-Key Load Balancing', 'Automated Content Pipelines'],
  },
  {
    id: 'automation-engineering',
    title: 'Automation & Engineering Tools',
    category: 'Engineering',
    description:
      'Custom scripts, backend services, and containerized workflows that eliminate repetitive manual tasks.',
    deliverables: ['Python Automation Services', 'Dockerized Microservices', 'REST APIs & Webhooks'],
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    category: 'Bespoke Systems',
    description:
      'End-to-end software tailored to your workflow—from architecture planning to testing and production launch.',
    deliverables: ['System Architecture Design', 'Database & Storage Setup', 'Ongoing Support & Iteration'],
  },
];
