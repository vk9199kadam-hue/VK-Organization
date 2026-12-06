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
    version: '1.0.2',
    iconImage: '/clipsnap-icon.png',
    iconType: 'clapper',
    downloadUrl: 'https://github.com/vk9199kadam-hue/ai.pro/releases/download/v1.0.2/app-release.apk',
    downloadLabel: 'Download Android APK (v1.0.2)',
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

