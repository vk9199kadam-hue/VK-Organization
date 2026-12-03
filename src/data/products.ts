export type ProductStatus = 'live' | 'coming-soon';

export interface ProductItem {
  slug: string;
  name: string;
  badge: string;
  accentColor: 'yellow' | 'blue' | 'purple' | 'neutral';
  shortDescription: string;
  fullDescription: string;
  status: ProductStatus;
  platform: string;
  version: string;
  iconImage?: string;
  iconType: 'clapper' | 'cloud' | 'code' | 'plus';
  /**
   * Set a genuine .apk or web app URL here when ready.
   * When null/empty, the UI cleanly shows "APK Upload Coming Soon" instead of a fake download link.
   */
  downloadUrl: string | null;
  downloadLabel?: string;
  techStack: string[];
  features: string[];
  highlights: { title: string; detail: string }[];
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'clipsnap-ai',
    name: 'ClipSnap AI',
    badge: 'Video Editing',
    accentColor: 'yellow',
    shortDescription: 'Turn long videos into short clips.',
    fullDescription:
      'ClipSnap AI is an AI-powered viral short video generator for Android. Paste any YouTube link to automatically detect the best viral moments, generate captions and Social Media Kits with Gemini AI, and export crisp 9:16 vertical Shorts directly on your device.',
    status: 'live',
    platform: 'Android (APK)',
    version: '1.0.0',
    iconImage: '/clipsnap-icon.png',
    iconType: 'clapper',
    downloadUrl: null, // Paste final GitHub Release or EAS .apk URL here when ready
    downloadLabel: 'Download Android APK',
    techStack: ['React Native (Expo)', 'Kotlin + AndroidX Media3 GPU', 'FastAPI + Gemini AI', 'On-Device yt-dlp'],
    features: [
      'AI Viral Moment Detection with Virality Score (0–100) & Hook Analysis',
      'On-device YouTube extraction & hardware-accelerated 9:16 Media3 rendering',
      'Dynamic word-by-word captions, custom hook banner, and creator watermark',
      'AI Social Media Kit with ready-to-post viral title, caption, and hashtags',
      'Offline-ready local Downloads library with instant Share & Gallery export',
    ],
    highlights: [
      { title: '1. Paste YouTube Link', detail: 'Choose 1 to 5 viral Shorts and let AI analyze the transcript.' },
      { title: '2. Preview & Customize', detail: 'Adjust layout (Blurred Fill / Fit / Crop), captions, and hook duration.' },
      { title: '3. Export in 9:16 HD', detail: 'Hardware-accelerated on-device rendering saved straight to your Gallery.' },
    ],
  },
  {
    slug: 'smart-file-backup',
    name: 'Smart File Backup',
    badge: 'Backup',
    accentColor: 'blue',
    shortDescription: 'Protect and organize your files.',
    fullDescription:
      'A practical smart file backup and management system designed around file chunking, integrity verification, distributed-worker simulation, and reliable file storage and recovery.',
    status: 'coming-soon',
    platform: 'Web / Cloud',
    version: 'In Development',
    iconType: 'cloud',
    downloadUrl: null,
    techStack: ['Python / FastAPI', 'Chunked Hashing & Verification', 'Distributed Worker Simulation'],
    features: [
      'Automated file chunking for large uploads and resilient transfers',
      'Cryptographic integrity verification to prevent silent data corruption',
      'Distributed-worker simulation for parallel backup processing',
      'Clean file recovery and organized snapshot management',
    ],
    highlights: [
      { title: 'Chunked Storage', detail: 'Splits large files into verifiable blocks.' },
      { title: 'Integrity Checks', detail: 'Validates checksums before and after recovery.' },
      { title: 'Worker Simulation', detail: 'Models resilient multi-node storage workflows.' },
    ],
  },
  {
    slug: 'developer-tools',
    name: 'Developer Tools',
    badge: 'Developer Tools',
    accentColor: 'purple',
    shortDescription: 'Practical utilities for builders.',
    fullDescription:
      'A growing suite of lightweight, browser-based developer utilities built to save time on everyday engineering tasks—from JSON formatting and API debugging to quick code helpers.',
    status: 'coming-soon',
    platform: 'Web Utilities',
    version: 'In Development',
    iconType: 'code',
    downloadUrl: null,
    techStack: ['TypeScript', 'React', 'Browser-First Utilities'],
    features: [
      'Fast, zero-signup web utilities for daily development workflows',
      'Clean UI built for beginners and experienced engineers alike',
      'Modular tools added incrementally as each utility is released',
    ],
    highlights: [
      { title: 'Zero Friction', detail: 'Open in your browser and get work done immediately.' },
      { title: 'Beginner Friendly', detail: 'Clear examples and readable outputs.' },
    ],
  },
  {
    slug: 'upcoming-tools',
    name: 'More Tools Coming Soon',
    badge: 'Soon',
    accentColor: 'neutral',
    shortDescription: 'New apps and features in one place.',
    fullDescription:
      'VK Organization is an active multi-product initiative. New Android applications, AI tools, automation utilities, and beginner-friendly engineering projects will be published directly here.',
    status: 'coming-soon',
    platform: 'Multi-Platform',
    version: 'Roadmap',
    iconType: 'plus',
    downloadUrl: null,
    techStack: ['Android', 'Web', 'AI & Automation'],
    features: [
      'Centralized directory for every future VK Organization release',
      'Direct downloads without scattered links or multiple websites',
      'Built to grow with community feedback and beginner needs',
    ],
    highlights: [
      { title: 'One Platform', detail: 'Every new VK app will appear in this directory.' },
    ],
  },
];
