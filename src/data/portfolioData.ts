export type ProjectCategory = 'all' | 'hardware' | 'web' | 'study';

export type ProjectVisualKey =
  | 'sense-book'
  | 'soul-link'
  | 'appliance-visualiser'
  | 'theatre-quiz'
  | 'sos-network'
  | 'wireless-power';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tech: string[];
  categories: Exclude<ProjectCategory, 'all'>[];
  visual: ProjectVisualKey;
  imagePath?: string;
  imageAlt?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface HowIWorkItem {
  id: 'ownership' | 'ai' | 'team';
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Abdullah',
  heroKicker: 'ECE Engineer in the making · AI Builder · Intern at Cubetronix',
  tagline: 'I build things that connect hardware and AI.',
  photoPath: '/assets/aistudio/ME_cdf0fa1f.webp',
  photoAlt: 'Portrait of Abdullah',
  aboutSummary:
    'Final-year Electronics and Communication Engineering student at Aalim Muhammed Salegh College of Engineering, Chennai (2023-2027). Intern at Cubetronix.',
  education: {
    degree: 'Electronics and Communication Engineering',
    stage: 'Final-year student',
    college: 'Aalim Muhammed Salegh College of Engineering',
    location: 'Chennai',
    period: '2023–2027',
  },
  contact: {
    email: 'abd7industries@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/abdullah-a-570524291',
    linkedinLabel: 'linkedin.com/in/abdullah-a-570524291',
    githubUrl: 'https://github.com/abd7industries',
    githubLabel: 'github.com/abd7industries',
  },
} as const;

export const HOW_I_WORK: HowIWorkItem[] = [
  {
    id: 'ownership',
    title: 'I take ownership',
    description: 'From idea to working prototype.',
  },
  {
    id: 'ai',
    title: 'I build with AI',
    description: 'Gemini API and AI development tools.',
  },
  {
    id: 'team',
    title: 'I work as a team',
    description: '12 years of competitive football.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Intern',
    company: 'Cubetronix',
    period: '2026 – Present',
    responsibilities: [
      'Product datasheets',
      'Website product categories',
      'PCB component documentation',
    ],
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'web', label: 'Web & Apps' },
  { id: 'study', label: 'Study' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sense-book',
    index: '01',
    title: 'Sense Book',
    description:
      'Interactive storybook; scanning a page triggers narration, video and quizzes.',
    tech: ['Arduino', 'RFID', 'Flask', 'React', 'Gemini'],
    categories: ['hardware', 'web'],
    visual: 'sense-book',
    imagePath: '/assets/aistudio/image_3d5a9f56.webp',
    imageAlt: 'Sense Book interactive storybook illustration',
  },
  {
    id: 'soul-link',
    index: '02',
    title: 'Soul Link',
    description: 'AI companion chat app.',
    tech: ['Gemini API', 'Firestore'],
    categories: ['web'],
    visual: 'soul-link',
    imagePath: '/assets/aistudio/image_6cc2745e.webp',
    imageAlt: 'Soul Link AI companion chat app illustration',
  },
  {
    id: 'home-appliance-visualiser',
    index: '03',
    title: 'Home Appliance Visualiser',
    description: 'Preview appliances in a photo of your room.',
    tech: [],
    categories: ['web'],
    visual: 'appliance-visualiser',
    imagePath: '/assets/aistudio/image_1a1caa0e.webp',
    imageAlt: 'Home Appliance Visualiser room preview illustration',
  },
  {
    id: 'theatre-view-quiz',
    index: '04',
    title: 'Theatre-View Video Player and Quiz Game',
    description: 'Web apps.',
    tech: [],
    categories: ['web'],
    visual: 'theatre-quiz',
    imagePath: '/assets/aistudio/image_939d7471.webp',
    imageAlt: 'Theatre-View Video Player and Quiz Game illustration',
  },
  {
    id: 'women-safety-sos',
    index: '05',
    title: 'Women Safety SOS Network',
    description: 'Embedded SOS alert design.',
    tech: ['Arduino', 'HC-12'],
    categories: ['hardware'],
    visual: 'sos-network',
    imagePath: '/assets/aistudio/image_21ab53cd.webp',
    imageAlt: 'Women Safety SOS Network wearable alert illustration',
  },
  {
    id: 'wireless-power-transfer',
    index: '06',
    title: 'Wireless Power Transfer',
    description: 'Academic study.',
    tech: [],
    categories: ['study'],
    visual: 'wireless-power',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['C', 'C++', 'Python'],
  },
  {
    label: 'Hardware & Protocols',
    items: ['Arduino', 'AVR', 'RFID/NFC', 'SPI', 'UART'],
  },
  {
    label: 'Web & AI',
    items: ['Flask', 'React (AI-assisted)', 'Gemini API', 'Prompt Engineering'],
  },
];

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#how-i-work', label: 'How I Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
] as const;
